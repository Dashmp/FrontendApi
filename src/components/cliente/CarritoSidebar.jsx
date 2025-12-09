// src/components/cliente/CarritoSidebar.jsx
import React from 'react';
import { useCarrito } from '../../context/CarritoContext';

const CarritoSidebar = ({ isOpen, onClose }) => {
    const { carrito, remover, limpiar } = useCarrito();

    if (!isOpen) return null;

    return (
        <div className="carrito-overlay" onClick={onClose}>
            <div className="carrito-sidebar" onClick={e => e.stopPropagation()}>
                <h2>Carrito ({carrito.length})</h2>
                {carrito.length === 0 ? (
                    <p>Carrito vacío</p>
                ) : (
                    <>
                        {carrito.map(item => (
                            <div key={item.carroId} className="carrito-item">
                                <span>{item.marca} {item.modelo} - ₡{item.precioVenta.toLocaleString()}</span>
                                <button onClick={() => remover(item.carroId)} className="btn-eliminar">X</button>
                            </div>
                        ))}
                        <button onClick={limpiar} className="btn-limpiar-carrito">Vaciar carrito</button>
                    </>
                )}
            </div>
        </div>
    );
};

export default CarritoSidebar;