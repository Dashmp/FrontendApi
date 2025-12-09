// src/pages/AdminHome.jsx
import React, { useState, useEffect } from 'react';
import { api } from '../services/api';
import AutoForm from '../components/admin/AutoForm'; // ← Corregido: "AutoForm", no "AutoFrom"
import Header from '../components/shared/Header';

const AdminHome = () => {
    const [autos, setAutos] = useState([]);
    const [loading, setLoading] = useState(true);
    const [editando, setEditando] = useState(null);

    useEffect(() => {
        cargarAutos();
    }, []);

    const cargarAutos = async () => {
        setLoading(true);
        try {
            const data = await api.getCarros();
            setAutos(data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm('¿Eliminar este auto?')) {
            try {
                await api.deleteCarro(id);
                cargarAutos();
            } catch (err) {
                alert('No se puede eliminar: tiene ventas asociadas.');
            }
        }
    };

    // ✅ Ahora devuelve el auto guardado (especialmente importante para nuevos autos)
    const handleSave = async (data) => {
        try {
            let savedAuto;
            if (editando) {
                // Actualizar
                await api.updateCarro(editando.carroId, data);
                savedAuto = { ...data };
            } else {
                // Crear → la API devuelve el auto con carroId
                const response = await fetch('https://localhost:7106/api/Carros', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(data)
                });
                if (!response.ok) {
                    const error = await response.json().catch(() => ({}));
                    throw new Error(error?.title || 'Error al crear el auto');
                }
                savedAuto = await response.json();
            }

            setEditando(null);
            cargarAutos();
            return savedAuto; // ← clave para que AutoForm suba las imágenes
        } catch (err) {
            console.error(err);
            alert(err.message || 'Error al guardar el auto');
            throw err; // permite que AutoForm sepa que falló
        }
    };

    if (loading) return <div className="loading">Cargando...</div>;

    return (
        <div className="admin-home">
            <Header />
            <div className="contenedor-principal">
                <button onClick={() => setEditando(null)} className="btn-crear">
                    + Añadir Auto
                </button>

                {editando !== undefined && (
                    <AutoForm
                        initialData={editando}
                        onSave={handleSave}
                        onCancel={() => setEditando(null)}
                    />
                )}

                <div className="tabla-autos">
                    <table>
                        <thead>
                            <tr>
                                <th>ID</th>
                                <th>Marca</th>
                                <th>Modelo</th>
                                <th>Año</th>
                                <th>Precio Venta</th>
                                <th>Estado</th>
                                <th>Acciones</th>
                            </tr>
                        </thead>
                        <tbody>
                            {autos.map(auto => (
                                <tr key={auto.carroId}>
                                    <td>{auto.carroId}</td>
                                    <td>{auto.marca}</td>
                                    <td>{auto.modelo}</td>
                                    <td>{auto.año}</td>
                                    <td>₡{auto.precioVenta.toLocaleString()}</td>
                                    <td>{auto.estaVendido ? 'Vendido' : 'Disponible'}</td>
                                    <td>
                                        <button onClick={() => setEditando(auto)} className="btn-editar">
                                            Editar
                                        </button>
                                        <button onClick={() => handleDelete(auto.carroId)} className="btn-eliminar">
                                            Eliminar
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default AdminHome;