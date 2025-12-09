// src/pages/AdminDashboard.jsx
import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { api } from '../services/api';
import Header from '../components/shared/Header';
import AutoForm from '../components/admin/AutoForm';
import Loading from '../components/shared/Loading';
import '../styles/admin.css';

const AdminDashboard = () => {
    const [activeTab, setActiveTab] = useState('autos');
    const [autos, setAutos] = useState([]);
    const [clientes, setClientes] = useState([]);
    const [empleados, setEmpleados] = useState([]);
    const [loading, setLoading] = useState(true);
    const [editando, setEditando] = useState(null);
    const navigate = useNavigate();
    const location = useLocation();

    // Sincroniza la pestaña activa con la URL (opcional)
    useEffect(() => {
        const path = location.pathname;
        if (path.includes('clientes')) setActiveTab('clientes');
        else if (path.includes('empleados')) setActiveTab('empleados');
        else setActiveTab('autos');
    }, [location]);

    useEffect(() => {
        cargarDatos();
    }, []);

    const cargarDatos = async () => {
        setLoading(true);
        try {
            const [autosData, clientesData, empleadosData] = await Promise.all([
                api.getCarros(),
                api.getClientes(),
                api.getEmpleados()
            ]);
            setAutos(autosData);
            setClientes(clientesData);
            setEmpleados(empleadosData);
        } catch (err) {
            console.error('Error al cargar datos:', err);
        } finally {
            setLoading(false);
        }
    };

    const handleSaveAuto = async (data) => {
        try {
            let savedAuto;
            if (editando) {
                await fetch(`https://localhost:7106/api/Carros/${editando.carroId}`, {
                    method: 'PUT',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(data)
                });
                savedAuto = { ...data };
            } else {
                const res = await fetch('https://localhost:7106/api/Carros', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(data)
                });
                savedAuto = await res.json();
            }
            setEditando(null);
            cargarDatos();
            return savedAuto;
        } catch (err) {
            alert('Error al guardar el auto');
            throw err;
        }
    };

    const handleDeleteAuto = async (id) => {
        if (window.confirm('¿Eliminar este auto?')) {
            try {
                await fetch(`https://localhost:7106/api/Carros/${id}`, { method: 'DELETE' });
                cargarDatos();
            } catch (err) {
                alert('No se puede eliminar: tiene ventas asociadas.');
            }
        }
    };

    const handleLogout = () => {
        localStorage.removeItem('concesionarioUser');
        navigate('/login');
    };

    if (loading) return <Loading />;

    return (
        <div className="admin-dashboard">
            <Header />
            <div className="admin-container">
                {/* Barra lateral */}
                <aside className="admin-sidebar">
                    <button
                        className={activeTab === 'autos' ? 'sidebar-btn active' : 'sidebar-btn'}
                        onClick={() => setActiveTab('autos')}
                    >
                        🚗 Autos
                    </button>
                    <button
                        className={activeTab === 'clientes' ? 'sidebar-btn active' : 'sidebar-btn'}
                        onClick={() => setActiveTab('clientes')}
                    >
                        👤 Clientes
                    </button>
                    <button
                        className={activeTab === 'empleados' ? 'sidebar-btn active' : 'sidebar-btn'}
                        onClick={() => setActiveTab('empleados')}
                    >
                        👨‍💼 Empleados
                    </button>
                    <button className="sidebar-btn logout-btn" onClick={handleLogout}>
                        🚪 Cerrar sesión
                    </button>
                </aside>

                {/* Contenido principal */}
                <main className="admin-main">
                    {activeTab === 'autos' && (
                        <div className="admin-section">
                            <div className="admin-header">
                                <h2>Gestión de Autos</h2>
                                <button onClick={() => setEditando(null)} className="btn-crear">
                                    + Añadir Auto
                                </button>
                            </div>

                            {editando !== undefined && (
                                <AutoForm
                                    initialData={editando}
                                    onSave={handleSaveAuto}
                                    onCancel={() => setEditando(null)}
                                />
                            )}

                            <div className="tabla-responsiva">
                                <table>
                                    <thead>
                                        <tr>
                                            <th>ID</th>
                                            <th>Marca</th>
                                            <th>Modelo</th>
                                            <th>Año</th>
                                            <th>Precio (₡)</th>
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
                                                <td>{auto.precioVenta.toLocaleString()}</td>
                                                <td>{auto.estaVendido ? 'Vendido' : 'Disponible'}</td>
                                                <td>
                                                    <button
                                                        onClick={() => setEditando(auto)}
                                                        className="btn-editar"
                                                    >
                                                        Editar
                                                    </button>
                                                    <button
                                                        onClick={() => handleDeleteAuto(auto.carroId)}
                                                        className="btn-eliminar"
                                                    >
                                                        Eliminar
                                                    </button>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    )}

                    {activeTab === 'clientes' && (
                        <div className="admin-section">
                            <h2>Clientes ({clientes.length})</h2>
                            <div className="tabla-responsiva">
                                <table>
                                    <thead>
                                        <tr>
                                            <th>ID</th>
                                            <th>Nombre</th>
                                            <th>Email</th>
                                            <th>Cédula</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {clientes.map(c => (
                                            <tr key={c.clienteId}>
                                                <td>{c.clienteId}</td>
                                                <td>{c.nombre} {c.apellido}</td>
                                                <td>{c.email}</td>
                                                <td>{c.cedula}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    )}

                    {activeTab === 'empleados' && (
                        <div className="admin-section">
                            <h2>Empleados ({empleados.length})</h2>
                            <div className="tabla-responsiva">
                                <table>
                                    <thead>
                                        <tr>
                                            <th>ID</th>
                                            <th>Nombre</th>
                                            <th>Email</th>
                                            <th>Puesto</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {empleados.map(e => (
                                            <tr key={e.empleadoId}>
                                                <td>{e.empleadoId}</td>
                                                <td>{e.nombre} {e.apellido}</td>
                                                <td>{e.email}</td>
                                                <td>{e.puesto}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    )}
                </main>
            </div>
        </div>
    );
};

export default AdminDashboard;