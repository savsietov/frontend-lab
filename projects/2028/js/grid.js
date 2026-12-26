import {Cell} from "./cell.js";

const GRID_SIZE = 4;
const CELLS_COUNT = GRID_SIZE * GRID_SIZE;

export class Grid {
  #cells;
  #cellsGroupedByColumn;
  #cellsGroupedByReversedColumn;
  #cellsGroupedByRow;
  #cellsGroupedByReversedRow;

  constructor(gridElement) {
    this.#cells = [];
    for (let i = 0; i < CELLS_COUNT; i++) {
      this.#cells.push(new Cell(gridElement, i % GRID_SIZE, Math.floor(i / GRID_SIZE)));
    }

    this.#cellsGroupedByColumn = this.groupCellsByColumn();
    this.#cellsGroupedByReversedColumn = this.#cellsGroupedByColumn.map(column => [...column].reverse());
    this.#cellsGroupedByRow = this.groupCellsByRow();
    this.#cellsGroupedByReversedRow = this.#cellsGroupedByRow.map(row => [...row].reverse());
  }

  get cells() {
    return this.#cells;
  }

  get cellsGroupedByColumn() {
    return this.#cellsGroupedByColumn;
  }

  get cellsGroupedByReversedColumn() {
    return this.#cellsGroupedByReversedColumn;
  }

  get cellsGroupedByRow() {
    return this.#cellsGroupedByRow;
  }

  get cellsGroupedByReversedRow() {
    return this.#cellsGroupedByReversedRow;
  }

  getRandomEmptyCell() {
    const emptyCells = this.#cells.filter(cell => cell.isEmpty());
    return emptyCells[Math.floor(Math.random() * emptyCells.length)];
  }

  groupCellsByColumn() {
    return this.#cells.reduce((groupedCells, cell) => {
      groupedCells[cell.x] = groupedCells[cell.x] || [];
      groupedCells[cell.x][cell.y] = cell;
      return groupedCells;
    }, []);
  }

  groupCellsByRow() {
    return this.#cells.reduce((groupedCells, cell) => {
      groupedCells[cell.y] = groupedCells[cell.y] || [];
      groupedCells[cell.y][cell.x] = cell;
      return groupedCells;
    }, []);
  }
}
