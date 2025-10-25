const newGridButton = document.getElementById('newGridButton');
const gridContainer = document.getElementById('grid-container');




function createNewGrid() {
    let squaresPerSide = prompt("Enter the number of squares per side (1-100):");
    squaresPerSide = parseInt(squaresPerSide);

    if (isNaN(squaresPerSide) || squaresPerSide < 1 || squaresPerSide > 100) {
        alert("Please enter a valid number between 1 and 100.");
        return
    };

    gridContainer.innerHTML = '';

    const totalGridWidth = 960;
    const squareSize = totalGridWidth / squaresPerSide;
    gridContainer.style.display = 'grid';
    gridContainer.style.gridTemplateRows = `repeat(${squaresPerSide}, 1fr)`;
    gridContainer.style.width = `${totalGridWidth}px`;
    gridContainer.style.gridTemplateColumns = `repeat(${squaresPerSide}, 1fr)`;

for (let i = 0; i < squaresPerSide * squaresPerSide; i++) {
    const gridSquare = document.createElement('grid-square'); 


    gridSquare.classList.add('grid-square')
    gridSquare.style.border = '1px solid #0c0c0cff';
    gridSquare.style.backgroundClip = '#eee';
    gridSquare.style.aspectRatio = '1/1';
    
    
gridContainer.appendChild(gridSquare);
}
};


newGridButton.addEventListener('click', () => {
    createNewGrid();
});