// src/components/shared/Header.jsx
import React from 'react';

const Header = ({ onCarritoClick }) => {
    return (
        <header className="app-header">
            <h1>Concesionario</h1>
            {onCarritoClick && (
                <button onClick={onCarritoClick} className="btn-carrito">
                    🛒 Carrito
                </button>
            )}
        </header>
    );
};

export default Header; // ← ¡Esta línea es clave!