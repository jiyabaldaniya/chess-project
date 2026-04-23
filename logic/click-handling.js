document.addEventListener("DOMContentLoaded", () => {

  const squares = document.getElementsByClassName("square");
  let selectedSquare = null;

  for (const box of squares) {

    box.addEventListener("click", function () {

      if (!selectedSquare) {
        if (box.children.length > 0) {
          selectedSquare = box;
          box.style.outline = "2px solid yellow";
        }
        return;
      }

      if (selectedSquare === box) {
        selectedSquare.style.outline = "";
        selectedSquare = null;
        return;
      }

      if (box.children.length === 0) {
        box.appendChild(selectedSquare.firstElementChild);
        selectedSquare.style.outline = "";
        selectedSquare = null;
      }
    });

  }

});