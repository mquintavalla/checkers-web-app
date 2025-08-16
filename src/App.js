import React from 'react';
import Board from './components/Board';
import GameControls from './components/GameControls';
import './styles/App.css';

function App() {
    return (
        <div className="App">
            <h1>Checkers Game</h1>
            <Board />
            <GameControls />
        </div>
    );
}

export default App;