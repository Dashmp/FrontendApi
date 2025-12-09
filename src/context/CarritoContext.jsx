// src/context/CarritoContext.jsx
import React, { createContext, useContext, useState, useEffect } from 'react';

const CarritoContext = createContext();

export const useCarrito = () => useContext(CarritoContext);

export const CarritoProvider = ({ children }) => {
    const [carrito, setCarrito] = useState(() => {
        const saved = localStorage.getItem('concesionarioCarrito');
        return saved ? JSON.parse(saved) : [];
    });

    useEffect(() => {
        localStorage.setItem('concesionarioCarrito', JSON.stringify(carrito));
    }, [carrito]);

    const agregar = (auto) => {
        setCarrito(prev => {
            const existe = prev.find(item => item.carroId === auto.carroId);
            if (existe) return prev;
            return [...prev, { ...auto }];
        });
    };

    const remover = (carroId) => {
        setCarrito(prev => prev.filter(item => item.carroId !== carroId));
    };

    const limpiar = () => {
        setCarrito([]);
    };

    return (
        <CarritoContext.Provider value={{ carrito, agregar, remover, limpiar }}>
            {children}
        </CarritoContext.Provider>
    );
};