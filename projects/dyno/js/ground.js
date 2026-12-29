export class Ground {
  #canvas;
  #sprite;
  #ctx;
  #width;
  #height;
  #x;
  #y;
  #spriteStartX;
  #spriteEndX;
  #spriteX;
  #spriteY;

  constructor(canvas, sprite) {
    this.#canvas = canvas;
    this.#sprite = sprite;
    this.#ctx = this.#canvas.getContext("2d");
    this.#width = this.#canvas.width;
    this.#height = 26;
    this.#x = 0;
    this.#y = this.#canvas.height - this.#height;
    this.#spriteStartX = 3;
    this.#spriteEndX = 2004;
    this.#spriteX = this.#spriteStartX;
    this.#spriteY = 104;
  }

  draw() {
    // if (this.#spriteX >= this.#spriteEndX) {
    //  this.#spriteX = this.#spriteStartX;
    // }
    //
    // this.#ctx.drawImage(
    //   this.#sprite,
    //   this.#spriteX, this.#spriteY, this.#width, this.#height,
    //   this.#x, this.#y, this.#width, this.#height
    // );
    //
    // const widthToSpriteEnd = this.#spriteEndX - this.#spriteX;
    // if (widthToSpriteEnd < this.#width) {
    //   const emptyPartWidth = this.#width - widthToSpriteEnd;
    //   const secondImageX = this.#x + widthToSpriteEnd;
    //   this.#ctx.drawImage(
    //     this.#sprite,
    //     this.#spriteStartX, this.#spriteY, emptyPartWidth, this.#height,
    //     secondImageX, this.#y, emptyPartWidth, this.#height);
    // }
    if (this.#spriteX >= this.#spriteEndX) {
      const spriteWidth = this.#spriteEndX - this.#spriteStartX;
      this.#spriteX = this.#spriteStartX + (this.#spriteX - this.#spriteStartX) % spriteWidth;
    }

    const widthToSpriteEnd = this.#spriteEndX - this.#spriteX;
    const firstImageWidth = Math.min(this.#width, widthToSpriteEnd);

    this.#ctx.drawImage(
      this.#sprite,
      this.#spriteX, this.#spriteY, firstImageWidth, this.#height,
      this.#x, this.#y, firstImageWidth, this.#height
    );

    if (firstImageWidth < this.#width) {
      const emptyPartWidth = this.#width - firstImageWidth;
      this.#ctx.drawImage(
        this.#sprite,
        this.#spriteStartX, this.#spriteY, emptyPartWidth, this.#height,
        this.#x + firstImageWidth, this.#y, emptyPartWidth, this.#height
      );
    }
  }

  update(speed) {
    this.#spriteX += speed;
    this.draw();
  }
}
