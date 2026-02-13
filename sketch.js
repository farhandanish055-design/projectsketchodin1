const resizeBtn = document.getElementById("resizeBtn");

resizeBtn.addEventListener("click", function() {
    let userInput = prompt("Enter number of squares per side (max 100):");
    userInput = Number(userInput); // convert to number

    if (userInput > 100) userInput = 100;
    if (userInput < 1 || isNaN(userInput)) return; // invalid input
    
    createGrid(userInput); // call function generate new grid
});

const container = document.getElementById("container");

function createGrid(squaresPerSide) {
    container.innerHTML = ""; // clear existing grid

    const totalPixels = 960; // total width & height
    const squareSize = totalPixels / squaresPerSide; // size per square

    container.style.width = totalPixels + "px";
    container.style.height = totalPixels + "px";
    container.style.display = "grid";
    container.style.gridTemplateColumns = `repeat(${squaresPerSide}, 1fr)`;
    container.style.gridTemplateRows = `repeat(${squaresPerSide}, 1fr)`;

    for (let i = 0; i < squaresPerSide * squaresPerSide; i++) {
        const square = document.createElement("div");
        square.classList.add("square");
        square.style.width = squareSize + "px";
        square.style.height = squareSize + "px";

        // hover effect
        square.addEventListener("mouseover", function() {
            square.style.backgroundColor = "black";
        });

        container.appendChild(square);
    }
}

// initial 16x16 grid
createGrid(16);
