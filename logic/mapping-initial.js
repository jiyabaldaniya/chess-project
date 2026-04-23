'use strict';

import { renderUI } from "./renderHtml.js";

const mainMap = [];

class Square {
  constructor(color, id) {
    this.color = color;
    this.id = id;
  }
}

// board generate
for (let i = 8; i > 0; i--) {
  const isRowEven = i % 2 === 0;
  const rowArray = [];

  for (let j = 97; j < 105; j++) {
    const isElementEven = j % 2 === 0;
    const fileName = String.fromCharCode(j);
    const id = fileName + i;

    let color = (isRowEven === isElementEven) ? "dark" : "light";

    rowArray.push(new Square(color, id));
  }

  mainMap.push(rowArray);
}

renderUI(mainMap);
