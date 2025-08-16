import React from 'react';

const GameControls = ({ onNewGame, onUndo }) => {
    return (
        <div className="game-controls">
            <button onClick={onNewGame}>New Game</button>
            <button onClick={onUndo}>Undo Move</button>
        </div>
    );
};

export default GameControls;