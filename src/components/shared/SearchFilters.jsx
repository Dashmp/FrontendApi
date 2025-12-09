// src/components/shared/SearchFilters.jsx
import React from 'react';

const SearchFilters = ({ filtros, setFiltros }) => {
    return (
        <div className="filtros-container">
            <input
                type="text"
                placeholder="Buscar por marca..."
                value={filtros.marca}
                onChange={(e) => setFiltros(prev => ({ ...prev, marca: e.target.value }))}
                className="filtro-input"
            />
            <input
                type="number"
                min="1900"
                max="2100"
                placeholder="Año"
                value={filtros.año || ''}
                onChange={(e) => setFiltros(prev => ({ ...prev, año: e.target.value ? parseInt(e.target.value) : null }))}
                className="filtro-input"
            />
            <input
                type="number"
                min="0"
                placeholder="Precio máximo"
                value={filtros.precioMax || ''}
                onChange={(e) => setFiltros(prev => ({ ...prev, precioMax: e.target.value ? parseFloat(e.target.value) : null }))}
                className="filtro-input"
            />
            <button onClick={() => setFiltros({ marca: '', año: null, precioMax: null })} className="btn-limpiar">
                Limpiar
            </button>
        </div>
    );
};

export default SearchFilters;