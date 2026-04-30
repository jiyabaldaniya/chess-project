document.addEventListener("DOMContentLoaded", () => {

  const squares = document.getElementsByClassName("square");
  let selectedSquare = null;

  for (const box of squares) {

    box.addEventListener("click", function () {

      // select piece
      if (!selectedSquare) {
        if (box.children.length > 0) {
          selectedSquare = box;
          box.style.outline = "2px solid yellow";
        }
        return;
      }

      // deselect same square
      if (selectedSquare === box) {
        selectedSquare.style.outline = "";
        selectedSquare = null;
        return;
      }

      // capture logic
      if (box.children.length > 0) {

        let capturedPiece = box.firstElementChild;

        if (capturedPiece.src.includes("white")) {
          // white → black side 
          document.getElementById("black-captured").appendChild(capturedPiece);
        } else {
          // black → white side 
          document.getElementById("white-captured").appendChild(capturedPiece);
        }
      }

      // move piece 
      box.appendChild(selectedSquare.firstElementChild);

      selectedSquare.style.outline = "";
      selectedSquare = null;

    });

  }

});