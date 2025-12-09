const API_BASE = 'https://localhost:7106/api';

export const api = {
    // Carros
    getCarros: () => fetch(`${API_BASE}/Carros`).then(res => res.json()),
    createCarro: (data) => fetch(`${API_BASE}/Carros`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
    }).then(res => res.json()),
    updateCarro: (id, data) => fetch(`${API_BASE}/Carros/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
    }).then(res => res.ok ? res : Promise.reject(res)),
    deleteCarro: (id) => fetch(`${API_BASE}/Carros/${id}`, { method: 'DELETE' }),

    // Clientes
    getClientes: () => fetch(`${API_BASE}/Clientes`).then(res => res.json()),

    // Empleados (admins)
    getEmpleados: () => fetch(`${API_BASE}/Empleados`).then(res => res.json())
};