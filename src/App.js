import React, { useState } from 'react';
import Board from './components/Board';
import GameControls from './components/GameControls';
import './styles/App.css';

const BOARD_SIZE = 8;

// Inizializza la scacchiera
function getInitialBoard() {
    const board = Array(BOARD_SIZE).fill(null).map(() => Array(BOARD_SIZE).fill(null));
    for (let row = 0; row < BOARD_SIZE; row++) {
        for (let col = 0; col < BOARD_SIZE; col++) {
            if ((row + col) % 2 === 1 && row < 3) board[row][col] = { color: 'black', king: false };
            if ((row + col) % 2 === 1 && row > 4) board[row][col] = { color: 'red', king: false };
        }
    }
    return board;
}

// Direzioni di movimento
const directions = {
    red: [[-1, -1], [-1, 1]],
    black: [[1, -1], [1, 1]],
    king: [[-1, -1], [-1, 1], [1, -1], [1, 1]]
};

function App() {
    const [board, setBoard] = useState(getInitialBoard());
    const [selected, setSelected] = useState(null); // {row, col}
    const [turn, setTurn] = useState('red');
    const [history, setHistory] = useState([]);
    const [mustJump, setMustJump] = useState(null); // Se c'è una presa obbligatoria

    // Trova tutte le mosse di presa disponibili per il giocatore corrente
    function getAllJumps(board, color) {
        let jumps = [];
        for (let row = 0; row < BOARD_SIZE; row++) {
            for (let col = 0; col < BOARD_SIZE; col++) {
                const piece = board[row][col];
                if (piece && piece.color === color) {
                    const pieceJumps = getJumpsForPiece(board, row, col);
                    if (pieceJumps.length > 0) {
                        jumps.push({ from: { row, col }, jumps: pieceJumps });
                    }
                }
            }
        }
        return jumps;
    }

    // Trova tutte le prese possibili per una singola pedina
    function getJumpsForPiece(board, row, col) {
        const piece = board[row][col];
        if (!piece) return [];
        const dirs = piece.king ? directions.king : directions[piece.color];
        let jumps = [];
        for (let [dr, dc] of dirs) {
            const [midR, midC] = [row + dr, col + dc];
            const [destR, destC] = [row + 2 * dr, col + 2 * dc];
            if (
                midR >= 0 && midR < BOARD_SIZE && midC >= 0 && midC < BOARD_SIZE &&
                destR >= 0 && destR < BOARD_SIZE && destC >= 0 && destC < BOARD_SIZE
            ) {
                const midPiece = board[midR][midC];
                if (
                    midPiece &&
                    midPiece.color !== piece.color &&
                    !board[destR][destC]
                ) {
                    jumps.push({ to: { row: destR, col: destC }, captured: { row: midR, col: midC } });
                }
            }
        }
        return jumps;
    }

    // Trova tutte le mosse semplici disponibili per una pedina
    function getMovesForPiece(board, row, col) {
        const piece = board[row][col];
        if (!piece) return [];
        const dirs = piece.king ? directions.king : directions[piece.color];
        let moves = [];
        for (let [dr, dc] of dirs) {
            const [destR, destC] = [row + dr, col + dc];
            if (
                destR >= 0 && destR < BOARD_SIZE && destC >= 0 && destC < BOARD_SIZE &&
                !board[destR][destC]
            ) {
                moves.push({ row: destR, col: destC });
            }
        }
        return moves;
    }

    // Gestione click su una casella
    const handleSquareClick = (row, col) => {
        const piece = board[row][col];
        const jumps = getAllJumps(board, turn);

        // Se c'è una presa obbligatoria, puoi selezionare solo la pedina che può prendere
        if (mustJump) {
            if (selected) {
                // Prova a muovere
                const jump = getJumpsForPiece(board, selected.row, selected.col)
                    .find(j => j.to.row === row && j.to.col === col);
                if (jump) {
                    doJump(selected, jump);
                } else {
                    setSelected(null);
                }
            } else if (piece && piece.color === turn && getJumpsForPiece(board, row, col).length > 0) {
                setSelected({ row, col });
            }
            return;
        }

        // Se c'è almeno una presa, obbliga la presa
        if (jumps.length > 0) {
            setMustJump(jumps);
            if (piece && piece.color === turn && getJumpsForPiece(board, row, col).length > 0) {
                setSelected({ row, col });
            } else if (selected) {
                const jump = getJumpsForPiece(board, selected.row, selected.col)
                    .find(j => j.to.row === row && j.to.col === col);
                if (jump) {
                    doJump(selected, jump);
                } else {
                    setSelected(null);
                }
            }
            return;
        }

        // Nessuna presa obbligatoria: muovi normalmente
        if (selected) {
            const moves = getMovesForPiece(board, selected.row, selected.col);
            if (moves.some(m => m.row === row && m.col === col)) {
                doMove(selected, { row, col });
            } else {
                setSelected(null);
            }
        } else if (piece && piece.color === turn) {
            setSelected({ row, col });
        }
    };

    // Esegui una mossa semplice
    function doMove(from, to) {
        const newBoard = board.map(r => r.map(c => c && { ...c }));
        newBoard[to.row][to.col] = newBoard[from.row][from.col];
        newBoard[from.row][from.col] = null;
        // Promozione a dama
        if (newBoard[to.row][to.col].color === 'red' && to.row === 0) newBoard[to.row][to.col].king = true;
        if (newBoard[to.row][to.col].color === 'black' && to.row === BOARD_SIZE - 1) newBoard[to.row][to.col].king = true;
        setHistory([...history, board]);
        setBoard(newBoard);
        setSelected(null);
        setTurn(turn === 'red' ? 'black' : 'red');
        setMustJump(null);
    }

    // Esegui una presa
    function doJump(from, jump) {
        const newBoard = board.map(r => r.map(c => c && { ...c }));
        newBoard[jump.to.row][jump.to.col] = newBoard[from.row][from.col];
        newBoard[from.row][from.col] = null;
        newBoard[jump.captured.row][jump.captured.col] = null;
        // Promozione a dama
        if (newBoard[jump.to.row][jump.to.col].color === 'red' && jump.to.row === 0) newBoard[jump.to.row][jump.to.col].king = true;
        if (newBoard[jump.to.row][jump.to.col].color === 'black' && jump.to.row === BOARD_SIZE - 1) newBoard[jump.to.row][jump.to.col].king = true;
        setHistory([...history, board]);
        setBoard(newBoard);

        // Controlla se la stessa pedina può fare un'altra presa
        const moreJumps = getJumpsForPiece(newBoard, jump.to.row, jump.to.col);
        if (moreJumps.length > 0) {
            setSelected({ row: jump.to.row, col: jump.to.col });
            setMustJump([{ from: { row: jump.to.row, col: jump.to.col }, jumps: moreJumps }]);
        } else {
            setSelected(null);
            setTurn(turn === 'red' ? 'black' : 'red');
            setMustJump(null);
        }
    }

    // Nuova partita
    const handleNewGame = () => {
        setBoard(getInitialBoard());
        setSelected(null);
        setTurn('red');
        setHistory([]);
        setMustJump(null);
    };

    // Undo
    const handleUndo = () => {
        if (history.length > 0) {
            setBoard(history[history.length - 1]);
            setHistory(history.slice(0, -1));
            setSelected(null);
            setTurn(turn === 'red' ? 'black' : 'red');
            setMustJump(null);
        }
    };

    return (
        <div className="App">
            <h1>Checkers Game</h1>
            <p>Turno: {turn === 'red' ? 'Rosso' : 'Nero'}</p>
            <Board
                board={board}
                selected={selected}
                onSquareClick={handleSquareClick}
            />
            <GameControls onNewGame={handleNewGame} onUndo={handleUndo} />
        </div>
    );
}

export default App;