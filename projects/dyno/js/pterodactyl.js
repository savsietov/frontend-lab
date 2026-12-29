const Y_POSITION = [10, 65, 120];

export class Pterodactyl {
  #canvas;
  #ctx;
  #sprite;
  #x;
  #typeIndex;
  #width;
  #height;
  #y;
  #spriteX;
  #spriteY;
  #frame;
  #distance;

  constructor(canvas, sprite) {
    this.#canvas = canvas;
    this.#ctx = canvas.getContext("2d");
    this.#sprite = sprite;

    this.#width = 92;
    this.#height = 80;
    this.#x = canvas.width;
    this.#typeIndex = Math.floor(Math.random() * Y_POSITION.length);
    const bottom = Y_POSITION[this.#typeIndex];
    this.#y = this.#canvas.height - this.#height - bottom;

    this.#spriteX = 260;
    this.#spriteY = 2;
    this.#frame = 0;
    this.#distance = 0;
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
      this.#spriteX + this.#frame * this.#width, this.#spriteY, this.#width, this.#height,
      this.#x, this.#y, this.#width, this.#height
    );

    /*const hitbox = this.getHitbox();
    this.#ctx.strokeStyle = "red";
    this.#ctx.lineWidth = 2;
    this.#ctx.strokeRect(hitbox.x, hitbox.y, hitbox.width, hitbox.height);*/
  };

  update(speed) {
    this.#x -= speed + 1;
    this.#distance += speed;
    if (this.#distance > 100) {
      this.#distance = 0;
      this.#frame = (this.#frame + 1) % 2;
    }

    this.draw();
  };

  getHitbox() {
    const hitboxOffset = 20;

    return {
      x: this.#x + hitboxOffset,
      y: this.#y + hitboxOffset,
      width: this.#width - hitboxOffset * 2,
      height: this.#height - hitboxOffset * 2,
    }
  };
}
