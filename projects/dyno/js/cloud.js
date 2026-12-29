export class Cloud {
  #canvas;
  #sprite;
  #context;
  #width;
  #height;
  #x;
  #y;
  #spriteX;
  #spriteY;

  constructor(canvas, sprite) {
    this.#canvas = canvas;
    this.#sprite = sprite;
    this.#context = canvas.getContext("2d");
    this.#width = 92;
    this.#height = 27;
    this.#x = this.#canvas.width;
    this.#y = Math.random() * this.#canvas.height * 0.5 + this.#canvas.height * 0.1;
    this.#spriteX = 166;
    this.#spriteY = 2;
  }

  get x() {
    return this.#x;
  }

  get width() {
    return this.#width;
  }

  draw() {
    this.#context.drawImage(
      this.#sprite,
      this.#spriteX, this.#spriteY, this.#width, this.#height,
      this.#x, this.#y, this.#width, this.#height
    );
  }

  update(speed) {
    this.#x -= speed;
    this.draw();
  }
}
