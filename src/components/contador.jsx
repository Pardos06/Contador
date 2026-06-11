import React, { useState } from 'react';

function Contador () {
    const [count, setCount] = useState(0);
    const incrementar = () => {
        if (count < 20) {
            setCount(count + 1);
        }
        
    };
    const decrementar = () => {
        if (count > 0) {
            setCount(count - 1);
        }
    };

    const resetear = () => setCount(0);

    const containerStyle = {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '10px'
    };
    const cardStyle = {
        border: '1px solid #ccc',
        borderRadius: '8px',
        padding: '20px',
        textAlign: 'center',
        width: '200px'
    };

    return(
        <div style={containerStyle}>
            <div style={cardStyle}>
                <h3>Contador</h3>
                <button onClick={incrementar}>Incrementar</button>
                <button onClick={decrementar}>Decrementar</button>
                <button onClick={resetear}>Resetear contador</button>
                <p>Valor: {count}</p>
            </div>
        </div>
    )
}


export default Contador;