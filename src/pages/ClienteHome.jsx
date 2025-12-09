// src/pages/ClienteHome.jsx
import React, { useState, useEffect } from 'react';
import { useCarrito } from '../context/CarritoContext';
import { api } from '../services/api';
import AutoCard from '../components/cliente/AutoCard';
import SearchFilters from '../components/shared/SearchFilters';
import CarritoSidebar from '../components/cliente/CarritoSidebar';
import Header from '../components/shared/Header';

const ClienteHome = () => {
    const [autos, setAutos] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filtros, setFiltros] = useState({ marca: '', año: null, precioMax: null });
    const [carritoOpen, setCarritoOpen] = useState(false);
    const { carrito, agregar } = useCarrito();

    useEffect(() => {
        const cargarAutos = async () => {
            try {
                const data = await api.getCarros();
                const disponibles = data.filter(auto => !auto.estaVendido);
                setAutos(disponibles);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        cargarAutos();
    }, []);

    const autosFiltrados = autos.filter(auto => {
        const matchMarca = !filtros.marca || auto.marca.toLowerCase().includes(filtros.marca.toLowerCase());
        const matchAño = !filtros.año || auto.año === filtros.año;
        const matchPrecio = !filtros.precioMax || auto.precioVenta <= filtros.precioMax;
        return matchMarca && matchAño && matchPrecio;
    });

    const handleAddToCart = (auto) => {
        agregar(auto);
    };

    if (loading) return <div className="loading">Cargando autos...</div>;

    return (
        <div className="cliente-home">
            <Header onCarritoClick={() => setCarritoOpen(true)} />
            <div className="contenedor-principal">
                <SearchFilters filtros={filtros} setFiltros={setFiltros} />
                <div className="grid-autos">
                    {autosFiltrados.map(auto => (
                        <AutoCard
                            key={auto.carroId}
                            auto={auto}
                            onAddToCart={handleAddToCart}
                            isInCart={carrito.some(item => item.carroId === auto.carroId)}
                        />
                    ))}
                </div>
            </div>
            <CarritoSidebar isOpen={carritoOpen} onClose={() => setCarritoOpen(false)} />
        </div>
    );
};

export default ClienteHome;