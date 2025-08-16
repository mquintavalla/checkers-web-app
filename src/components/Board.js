import React from 'react';
import Piece from './Piece';

class Board extends React.Component {
    renderSquare(i) {
        const isDarkSquare = (Math.floor(i / 8) + i) % 2 === 1;
        return (
            <div key={i} className={`square ${isDarkSquare ? 'dark' : 'light'}`}>
                {this.renderPiece(i)}
            </div>
        );
    }

    renderPiece(i) {
        const piece = this.props.pieces[i];
        if (piece) {
            return <Piece color={piece.color} />;
        }
        return null;
    }

    render() {
        const squares = [];
        for (let i = 0; i < 64; i++) {
            squares.push(this.renderSquare(i));
        }

        return (
            <div className="board">
                {squares}
            </div>
        );
    }
}

export default Board;