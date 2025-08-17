import React from 'react';
import Piece from './Piece';

const BOARD_SIZE = 8;

function Board({ board, selected, onSquareClick }) {
    return (
        <div className="board" style={{
            display: 'inline-block',
            border: '2px solid #333',
            margin: '20px auto'
        }}>
            {board.map((rowArr, row) => (
                <div key={row} className="board-row" style={{ display: 'flex' }}>
                    {rowArr.map((piece, col) => {
                        const isDark = (row + col) % 2 === 1;
                        const isSelected = selected && selected.row === row && selected.col === col;
                        return (
                            <div
                                key={col}
                                onClick={() => isDark && onSquareClick(row, col)}
                                style={{
                                    width: 50,
                                    height: 50,
                                    background: isDark ? '#444' : '#eee',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    border: isSelected ? '3px solid yellow' : '1px solid #222',
                                    cursor: isDark ? 'pointer' : 'default'
                                }}
                            >
                                {piece && <Piece color={piece.color} king={piece.king} />}
                            </div>
                        );
                    })}
                </div>
            ))}
        </div>
    );
}

export default Board;