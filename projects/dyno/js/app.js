import {Game} from "./game.js";

const CANVAS = document.querySelector("canvas");
const GAME = new Game(CANVAS);

GAME.loadImage().then(() => GAME.start());
