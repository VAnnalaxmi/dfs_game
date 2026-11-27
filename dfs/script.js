const rows = 10;
const cols = 10;

const maze = [
    [0,0,0,1,0,0,0,0,0,0],
    [1,1,0,1,0,1,1,1,1,0],
    [0,0,0,0,0,0,0,1,0,0],
    [0,1,1,1,1,1,0,1,0,1],
    [0,0,0,0,0,1,0,0,0,1],
    [0,1,1,1,0,1,1,1,0,0],
    [0,0,0,1,0,0,0,1,0,1],
    [0,1,0,0,0,1,0,0,0,1],
    [0,0,0,1,0,1,1,1,0,0],
    [0,0,0,0,0,0,0,0,0,0]
];

const start = [0, 0];
const goal = [9, 9];

function drawMaze() {

    const mazeContainer = document.getElementById("maze");

    mazeContainer.innerHTML = "";

    for (let i = 0; i < rows; i++) {

        for (let j = 0; j < cols; j++) {

            const cell = document.createElement("div");

            cell.classList.add("cell");

            if (maze[i][j] === 1) {
                cell.classList.add("wall");
            }

            if (i === start[0] && j === start[1]) {
                cell.classList.add("start");
                cell.innerHTML = "🟢";
            }

            if (i === goal[0] && j === goal[1]) {
                cell.classList.add("goal");
                cell.innerHTML = "🏆";
            }

            cell.id = `cell-${i}-${j}`;

            mazeContainer.appendChild(cell);
        }
    }
}

function getCell(row, col) {
    return document.getElementById(`cell-${row}-${col}`);
}

async function solveDFS() {

    const visited = Array.from(
        { length: rows },
        () => Array(cols).fill(false)
    );

    const path = [];

    const found = await dfs(
        start[0],
        start[1],
        visited,
        path
    );

    if (found) {
        document.getElementById("message").innerText =
            "🎉 Goal found!";
    } else {
        document.getElementById("message").innerText =
            "❌ No path found!";
    }
}

async function dfs(row, col, visited, path) {

    // Outside maze
    if (
        row < 0 ||
        row >= rows ||
        col < 0 ||
        col >= cols
    ) {
        return false;
    }

    // Wall
    if (maze[row][col] === 1) {
        return false;
    }

    // Already visited
    if (visited[row][col]) {
        return false;
    }

    visited[row][col] = true;

    path.push([row, col]);

    // Goal reached
    if (
        row === goal[0] &&
        col === goal[1]
    ) {
        return true;
    }

    // Show DFS exploration
    const cell = getCell(row, col);

    if (
        !(row === start[0] && col === start[1])
    ) {
        cell.classList.add("visited");
    }

    await sleep(100);

    // Directions:
    // Up
    // Right
    // Down
    // Left

    const directions = [
        [-1, 0],
        [0, 1],
        [1, 0],
        [0, -1]
    ];

    for (let [dr, dc] of directions) {

        const newRow = row + dr;
        const newCol = col + dc;

        if (
            await dfs(
                newRow,
                newCol,
                visited,
                path
            )
        ) {

            if (
                !(row === start[0] && col === start[1]) &&
                !(row === goal[0] && col === goal[1])
            ) {
                cell.classList.remove("visited");
                cell.classList.add("path");
            }

            return true;
        }
    }

    // Backtracking
    path.pop();

    if (
        !(row === start[0] && col === start[1])
    ) {
        cell.classList.remove("visited");
    }

    return false;
}

function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

function resetMaze() {
    drawMaze();

    document.getElementById("message").innerText =
        "Find the path from 🟢 to 🏆";
}

drawMaze();