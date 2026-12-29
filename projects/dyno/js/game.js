import {Ground} from "./ground.js";
import {Cloud} from "./cloud.js";
import {Dino, STATES} from "./dino.js";
import {Cactus} from "./cactus.js";
import {Pterodactyl} from "./pterodactyl.js";

const ALLOWED_KEYS = new Set(["Space", "ArrowDown", "ArrowUp"]);

export class Game {
    #canvas;
    #ctx;
    #sprite;
    #ground;
    #speed;
    #intervalId;
    #speedIncreaseIntervalId;
    #clouds;
    #thresholdForNewCloud;
    #dino;
    #pressedKeys;
    #obstacles;
    #thresholdForNewObstacle;
    #isGameOver;
    #score;

    constructor(canvas) {
        this.#canvas = canvas;
        this.#ctx = this.#canvas.getContext('2d');
        this.#canvas.width = 1200;
        this.#canvas.height = 260;
        this.#pressedKeys = new Set();
        this.initializeControls();
    };

    async loadImage() {
        this.#sprite = new Image();
        this.#sprite.src = "./img/sprite.png";
        return new Promise((resolve) => {
            this.#sprite.onload = () => {
                resolve(this.#sprite);
            };
        });
    };

    start() {
        this.#speed = 10;
        this.#isGameOver = false;
        this.#score = 0;

        this.#ground = new Ground(this.#canvas, this.#sprite);
        this.#obstacles = [new Cactus(this.#canvas, this.#sprite)];
        this.#clouds = [new Cloud(this.#canvas, this.#sprite)];
        this.#dino = new Dino(this.#canvas, this.#sprite);

        this.#intervalId = setInterval(() => this.draw(), 16);
        this.#speedIncreaseIntervalId = setInterval(() => this.#speed++, 5 * 1000);
    };

    stop() {
        clearInterval(this.#intervalId);
        clearInterval(this.#speedIncreaseIntervalId);
        this.#thresholdForNewCloud = 0;
        this.#thresholdForNewObstacle = 0;
    };

    draw() {
        this.#ctx.clearRect(0, 0, this.#canvas.width, this.#canvas.height);
        this.#ground.update(this.#speed);
        this.updateClouds();
        this.checkForNewCloud();
        this.updateObstacles();
        this.checkForNewObstacle();
        this.processKeys();
        this.#dino.update(this.#speed);
        this.drawScore();

        if (this.checkCollision()) {
            this.stop();
            this.redraw();
            setTimeout(() => this.#isGameOver = true, 500);
            return;
        }

        this.#score += 0.16;
    };

    updateClouds() {
        this.#clouds.forEach(cloud => cloud.update(this.#speed / 4));
        this.#clouds = this.#clouds.filter(cloud => cloud.x + cloud.width > 0);
    };

    checkForNewCloud() {
        if (!this.#thresholdForNewCloud) {
            this.setCloudThreshold();
            return
        }

        this.#thresholdForNewCloud -= this.#speed / 4;
        if (this.#thresholdForNewCloud < 0) {
            this.#clouds.push(new Cloud(this.#canvas, this.#sprite));
            this.setCloudThreshold();
        }
    };

    setCloudThreshold() {
        this.#thresholdForNewCloud = Math.random() * this.#canvas.width * 0.2 + this.#canvas.width * 0.3;
    };

    initializeControls() {
        document.addEventListener("keydown", this.handleKeyDown);
        document.addEventListener("keyup", this.handleKeyUp);
    };

    handleKeyDown = (event) => {

        if (!ALLOWED_KEYS.has(event.code)) {
            return;
        }

        if (this.#isGameOver) {
            this.start();
            return;
        }

        event.preventDefault();
        this.#pressedKeys.add(event.code);
    };

    handleKeyUp = (event) => {
        if (!ALLOWED_KEYS.has(event.code)) {
            return;
        }

        this.#pressedKeys.delete(event.code);
    };

    processKeys() {
        if (this.#dino.currentState === STATES.RUNNING) {
            this.processKeysForRunning();
            return;
        }

        if (this.#dino.currentState === STATES.DUCKING) {
            this.processKeysForDucking();
            return;
        }
    };

    processKeysForRunning() {
        if (this.#pressedKeys.has("Space") || this.#pressedKeys.has("ArrowUp")) {
            this.#dino.jump();
            return;
        }

        if (this.#pressedKeys.has("ArrowDown")) {
            this.#dino.setState(STATES.DUCKING);
            return;
        }
    };

    processKeysForDucking() {
        if (!this.#pressedKeys.has("ArrowDown")) {
            this.#dino.setState(STATES.RUNNING);
        }
    };

    updateObstacles() {
        this.#obstacles.forEach(obstacle => obstacle.update(this.#speed));
        this.#obstacles = this.#obstacles.filter(obstacle => obstacle.width + obstacle.x > 0);
    };

    checkForNewObstacle() {
        if (!this.#thresholdForNewObstacle) {
            this.setObstacleThreshold();
            return;
        }

        this.#thresholdForNewObstacle -= 1;
        if (this.#thresholdForNewObstacle <= 0) {
            this.setObstacleThreshold();
            const obstacle = this.createObstacle();
            this.#obstacles.push(obstacle);
        }
    };

    setObstacleThreshold() {
        const framesInSecond = 60;
        this.#thresholdForNewObstacle = framesInSecond + Math.random() * framesInSecond * 0.5;
    };

    createObstacle() {
        if (this.#speed <= 12) {
            return new Cactus(this.#canvas, this.#sprite, false);
        }
        return Math.random() < 0.2 ? new Pterodactyl(this.#canvas, this.#sprite) : new Cactus(this.#canvas, this.#sprite, true);
    };

    checkCollision() {
        const dinoHitbox = this.#dino.getHitbox();
        const nearestObstacle = this.getNearestObstacle();

        if (!nearestObstacle) {
            return false;
        }

        const obstacleHitbox = nearestObstacle.getHitbox();

        return dinoHitbox.x < obstacleHitbox.x + obstacleHitbox.width && dinoHitbox.x + dinoHitbox.width > obstacleHitbox.x && dinoHitbox.y < obstacleHitbox.y + obstacleHitbox.height && dinoHitbox.y + dinoHitbox.height > obstacleHitbox.y;
    };

    getNearestObstacle() {
        if (this.#obstacles.length === 0) {
            return null;
        }

        const firstObstacle = this.#obstacles[0];
        if (this.#obstacles.length === 1) {
            return firstObstacle;
        }

        const secondObstacle = this.#obstacles[1];
        return this.#dino.x > (firstObstacle.x + firstObstacle.width) ? secondObstacle : firstObstacle;
    };

    drawScore() {
        const spriteStartX = 1292;
        const spriteY = 2;
        const digitWidth = 20;
        const digitHeight = 21;
        const scoreStr = Math.floor(this.#score).toString();
        const padding = 10;
        const totalWidth = scoreStr.length * digitWidth;
        let x = this.#canvas.width - totalWidth - padding;
        const y = padding;

        for (let i = 0; i < scoreStr.length; i++) {
            let digit = parseInt(scoreStr[i]);
            let spriteX = spriteStartX + digit * digitWidth;
            this.#ctx.drawImage(this.#sprite, spriteX, spriteY, digitWidth, digitHeight, x, y, digitWidth, digitHeight);
            x += digitWidth;
        }
    };

    drawGameOver() {
        const spriteX = 1292;
        const spriteY = 30;
        const gameOverWidth = 384;
        const gameOverHeight = 21;
        let x = (this.#canvas.width - gameOverWidth) / 2;
        let y = (this.#canvas.height - gameOverHeight) / 2;

        this.#ctx.drawImage(this.#sprite, spriteX, spriteY, gameOverWidth, gameOverHeight, x, y, gameOverWidth, gameOverHeight);
    };

    redraw() {
        this.#ctx.clearRect(0, 0, this.#canvas.width, this.#canvas.height);
        this.#ground.draw();
        this.#clouds.forEach(cloud => cloud.draw());
        this.#obstacles.forEach(obstacle => obstacle.draw());
        this.#dino.setState(STATES.CRASHED);
        this.#dino.draw();
        this.drawScore();
        this.drawGameOver();
    };
}
