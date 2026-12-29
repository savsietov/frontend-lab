const TYPES = [
  {spriteX: 446, spriteY: 2, width: 34, height: 70},
  {spriteX: 652, spriteY: 2, width: 50, height: 100},
  {spriteX: 480, spriteY: 2, width: 68, height: 70},
  {spriteX: 702, spriteY: 2, width: 100, height: 100},
  {spriteX: 548, spriteY: 2, width: 102, height: 70},
  {spriteX: 802, spriteY: 2, width: 150, height: 100}
];

export class Cactus {
  #canvas;
  #sprite;
  #ctx;
  #typeIndex;
  #type;
  #width;
  #height;
  #spriteX;
  #spriteY;
  #x;
  #y;

  constructor(canvas, sprite, hardLevel = false) {
    this.#canvas = canvas;
    this.#sprite = sprite;
    this.#ctx = canvas.getContext("2d");
    this.#typeIndex = Math.floor(Math.random() * (hardLevel ? TYPES.length : 3));
    this.#type = TYPES[this.#typeIndex];
    this.#width = this.#type.width;
    this.#height = this.#type.height;
    this.#spriteX = this.#type.spriteX;
    this.#spriteY = this.#type.spriteY;
    this.#x = this.#canvas.width;
    this.#y = this.#canvas.height - this.#height - 2;
  };

  get x() {
    return this.#x;
  };

  get width() {
    return this.#width;
  };

  draw() {
    this.#ctx.drawImage(
      this.#sprite,
      this.#spriteX, this.#spriteY, this.#width, this.#height,
      this.#x, this.#y, this.#width, this.#height);

    /*const hitbox = this.getHitbox();
    this.#ctx.strokeStyle = "red";
    this.#ctx.lineWidth = 2;
    this.#ctx.strokeRect(hitbox.x, hitbox.y, hitbox.width, hitbox.height);*/
  };

  update(speed) {
    this.#x -= speed;
    this.draw();
  };

  getHitbox() {
    const hitboxXOffset = 5;
    const hitboxYOffset = 10;

    return {
      x: this.#x + hitboxXOffset,
      y: this.#y + hitboxYOffset,
      width: this.#width - hitboxXOffset * 2,
      height: this.#width - hitboxYOffset * 2,
    }
  };
}
