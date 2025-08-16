export const initializeBoard = () => {
    const board = Array(8).fill(null).map(() => Array(8).fill(null));
    for (let row = 0; row < 3; row++) {
        for (let col = (row % 2 === 0 ? 1 : 0); col < 8; col += 2) {
            board[row][col] = 'B'; // Black pieces
        }
    }
    for (let row = 5; row < 8; row++) {
        for (let col = (row % 2 === 0 ? 1 : 0); col < 8; col += 2) {
            board[row][col] = 'R'; // Red pieces
        }
    }
    return board;
};

export const isValidMove = (board, from, to, player) => {
    const piece = board[from.row][from.col];
    if (!piece || piece !== player) return false;

    const direction = player === 'R' ? 1 : -1;
    const rowDiff = to.row - from.row;
    const colDiff = Math.abs(to.col - from.col);

    if (rowDiff === direction && colDiff === 1 && !board[to.row][to.col]) {
        return true; // Normal move
    }

    if (rowDiff === direction * 2 && colDiff === 2) {
        const middleRow = (from.row + to.row) / 2;
        const middleCol = (from.col + to.col) / 2;
        const middlePiece = board[middleRow][middleCol];
        if (middlePiece && middlePiece !== player) {
            return true; // Capture move
        }
    }

    return false;
};

export const makeMove = (board, from, to) => {
    const piece = board[from.row][from.col];
    board[to.row][to.col] = piece;
    board[from.row][from.col] = null;

    // Check for capture
    if (Math.abs(to.row - from.row) === 2) {
        const middleRow = (from.row + to.row) / 2;
        const middleCol = (from.col + to.col) / 2;
        board[middleRow][middleCol] = null; // Remove captured piece
    }

    return board;
};

export const checkWinCondition = (board) => {
    const redPieces = board.flat().filter(piece => piece === 'R').length;
    const blackPieces = board.flat().filter(piece => piece === 'B').length;

    if (redPieces === 0) return 'Black wins!';
    if (blackPieces === 0) return 'Red wins!';
    return null; // No winner yet
};