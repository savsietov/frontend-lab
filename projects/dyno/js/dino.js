export const STATES = {
  JUMPING: {
    spriteX: 1678,
    spriteY: 3,
    width: 88,
    height: 94,
    frameCount: 1
  },
  RUNNING: {
    spriteX: 1854,
    spriteY: 2,
    width: 88,
    height: 94,
    frameCount: 2
  },
  DUCKING: {
    spriteX: 2208,
    spriteY: 36,
    width: 118,
    height: 60,
    frameCount: 2
  },
  CRASHED: {
    spriteX: 2118,
    spriteY: 2,
    width: 88,
    height: 94,
    frameCount: 1
  }
};

export class Dino {
  #canvas;
  #sprite;
  #ctx;
  #bottom;
  #x;
  #y;
  #width;
  #height;
  #defaultY;
  #spriteX;
  #spriteY;
  #frame;
  #distance;
  #currentState;
  #jumpPower;
  #gravity;
  #velocityY;

  constructor(canvas, sprite) {
    this.#canvas = canvas;
    this.#sprite = sprite;
    this.#ctx = this.#canvas.getContext("2d");
    this.#bottom = 2;
    this.#x = 47;
    this.setState(STATES.RUNNING);
    this.#jumpPower = 24;
    this.#gravity = 1.6;
    this.#velocityY = 0;
  };

  get currentState() {
    return this.#currentState;
  }

  setState(newState) {
    if (newState === this.#currentState) {
      return;
    }

    const crashedInJump = this.#currentState === STATES.JUMPING && newState === STATES.CRASHED;

    this.#width = newState.width;
    this.#height = newState.height;
    this.#defaultY = this.#canvas.height - this.#height - this.#bottom;
    this.#y = crashedInJump ? this.#y : this.#defaultY;
    this.#spriteX = newState.spriteX;
    this.#spriteY = newState.spriteY;
    this.#frame = 0;
    this.#distance = 0;
    this.#currentState = newState;
  };

  draw() {
    this.#ctx.drawImage(
      this.#sprite,
      this.#spriteX + this.#frame * this.#width, this.#spriteY, this.#width, this.#height,
      this.#x, this.#y, this.#width, this.#height
    );

    /*const hitbox = this.getHitbox();
    this.#ctx.strokeStyle = "red";
    this.#ctx.lineWidth = 2;
    this.#ctx.strokeRect(hitbox.x, hitbox.y, hitbox.width, hitbox.height);*/
  };

  update(speed) {
    this.#distance += speed;
    if (this.#distance > 100) {
      this.#distance = 0;
      this.#frame = (this.#frame + 1) % this.#currentState.frameCount;
    }

    if (this.#currentState === STATES.JUMPING) {
      this.#velocityY += this.#gravity;
      this.#y += this.#velocityY;

      if (this.#y > this.#defaultY) {
        this.#y = this.#defaultY;
        this.#velocityY = 0;
        this.setState(STATES.RUNNING);
      }
    }
    this.draw();
  };

  jump() {
    if (this.#currentState === STATES.JUMPING) {
      return;
    }
    this.#currentState = STATES.JUMPING;
    this.#velocityY = -this.#jumpPower;
  };

  getHitbox() {
    const hitboxXOffset = this.currentState === STATES.DUCKING ? 20 : 25;
    const hitboxYOffset = 15;

    return {
      x: this.#x + hitboxXOffset,
      y: this.#y + hitboxYOffset,
      width: this.#width - hitboxXOffset * 2,
      height: this.#height - hitboxYOffset * 2
    };
  };

}
