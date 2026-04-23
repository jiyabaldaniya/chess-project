"use strict";

window.addEventListener("boardReady", () => {

  const filesNameArray = ["a","b","c","d","e","f","g","h"];
  const arrayOfPawn = [];

  for (const i of filesNameArray) {
    const el1 = document.getElementById(i + 2);
    const el2 = document.getElementById(i + 7);

    if (el1) arrayOfPawn.push(el1);
    if (el2) arrayOfPawn.push(el2);
  }

  for (const i of arrayOfPawn) {
    i.addEventListener("click", () => {
      console.log("Pawn clicked:", i.id);
    });
  }

});