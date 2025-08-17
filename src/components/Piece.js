import React from 'react';

function Piece({ color, king }) {
    return (
        <div
            style={{
                width: 36,
                height: 36,
                borderRadius: '50%',
                background: color === 'red' ? '#d22' : '#222',
                border: '2px solid #fff',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: 'bold',
                fontSize: 22,
                color: '#ffd700'
            }}
        >
            {king ? '♛' : ''}
        </div>
    );
}

export default Piece;