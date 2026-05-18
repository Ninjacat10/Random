const readline = require('readline').createInterface({
    input: process.stdin,
    output: process.stdout
});

let currentPlayer = "X";

let board = ["1", "2", "3", "4", "5", "6", "7", "8", "9"];

function printBoard() {
    console.log(board[0] + "|" + board[1] + "|" + board[2]);
    console.log("-----------------");
    console.log(board[3] + "|" + board[4] + "|" + board[5]);
    console.log("-----------------");
    console.log(board[6] + "|" + board[7] + "|" + board[8]);
}

function switchPlayer() {
    if (currentPlayer === "X") {
        currentPlayer = "O";
    } else {
        currentPlayer = "X";
    }
} 

// FIX 1: Changed text strings to the exact 0-8 array index numbers
const winningLines = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8], // Rows
    [0, 3, 6], [1, 4, 7], [2, 5, 8], // Columns
    [0, 4, 8], [2, 4, 6]             // Diagonals
]; 

function checkWin() {
    for (let i = 0; i < winningLines.length; i++) {
        let combo = winningLines[i];

        let a = combo[0];
        let b = combo[1];
        let c = combo[2];

        if (board[a] === board[b] && board[b] === board[c]) {
            return true;
        }
    }
    return false;
}

function checkTie() {
    for (let i = 0; i < board.length; i++) {
        if (board[i] !== "X" && board[i] !== "O") {
            return false; 
        }
    }
    return true; 
}

function makeMove() {
    readline.question("Player " + currentPlayer + ", enter a square (1-9): ", (answer) => {
        let index = Number(answer) - 1;

        if (board[index] !== "X" && board[index] !== "O" && index >= 0 && index <= 8) {
            
            // 1. Claim the square
            board[index] = currentPlayer;
            
            // 2. Show the updated board
            printBoard();
            
            // FIX 2: The Game Loop Connections
            if (checkWin()) {
                console.log("Player " + currentPlayer + " wins! Game Over!");
                readline.close(); // Stop the game because someone won
            } else if (checkTie()) {
                console.log("It's a tie game!");
                readline.close(); // Stop the game because there are no moves left
            } else {
                // If no one won and it's not a tie, keep the game going!
                switchPlayer();   // Swap the turn
                makeMove();       // Ask the next player for their move
            }

        } else {
            console.log("Invalid move! Try again.");
            makeMove(); 
        }
    });
}

// Start the game for the first time
printBoard();
makeMove();
