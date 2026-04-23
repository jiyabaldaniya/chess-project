'use strict';

const renderUI = function(squares){

    const mainContainer  =  document.querySelector('.main-container');

    const fileNames = ["a","b","c","d","e","f","g","h"];

    squares.forEach((element, rowIndex) => {
        let rank = document.createElement("div");
        rank.classList.add('files');
        mainContainer.appendChild(rank);

        element.forEach((el, colIndex) =>{
            
            const square = document.createElement('div');
            square.classList.add(`color-${el.color}`);
            square.classList.add('square');
            square.setAttribute("id", fileNames[colIndex] + (8 - rowIndex));

            // 🔥 ADD PIECES LOGIC
            let img = document.createElement('img');

            // black pawns
            if(rowIndex === 1){
                img.src = "./images/pieces/black/pawn.png";
                square.appendChild(img);
            }

            // white pawns
            if(rowIndex === 6){
                img.src = "./images/pieces/white/pawn.png";
                square.appendChild(img);
            }

            // black pieces
            if(rowIndex === 0){
                const pieces = ["rook","knight","bishop","queen","king","bishop","knight","rook"];
                img.src = `./images/pieces/black/${pieces[colIndex]}.png`;
                square.appendChild(img);
            }

            // white pieces
            if(rowIndex === 7){
                const pieces = ["rook","knight","bishop","queen","king","bishop","knight","rook"];
                img.src = `./images/pieces/white/${pieces[colIndex]}.png`;
                square.appendChild(img);
            }

            rank.appendChild(square);
        });
    });
}

export {renderUI};