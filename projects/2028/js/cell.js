export class Cell {
  #x;
  #y;
  #linkedTile;
  #linkedTileForMerge;

  constructor(gridElement, x, y) {
    const cell = document.createElement("div");
    cell.classList.add("cell");
    gridElement.appendChild(cell);
    this.#x = x;
    this.#y = y;
  }

  get x() {
    return this.#x;
  }

  get y() {
    return this.#y;
  }

  get linkedTile() {
    return this.#linkedTile;
  }

  unlinkTile() {
    this.#linkedTile = null;
  }

  linkTile(tile) {
    tile.setXY(this.#x, this.#y);
    this.#linkedTile = tile;
  }

  linkTileForMerge(tile) {
    tile.setXY(this.#x, this.#y);
    this.#linkedTileForMerge = tile;
  }

  unlinkTileForMerge() {
    this.#linkedTileForMerge = null;
  }

  mergeTiles() {
    this.#linkedTile.setValue(this.#linkedTile.value + this.#linkedTileForMerge.value);
    this.#linkedTileForMerge.removeFromDom();
    this.unlinkTileForMerge();
  }

  isEmpty() {
    return !this.#linkedTile;
  }

  canAccept(newTile) {
    return this.isEmpty() || (!this.hasTileForMerge() && newTile.value === this.#linkedTile.value);
  }

  hasTileForMerge() {
    return !!this.#linkedTileForMerge;
  }
}
