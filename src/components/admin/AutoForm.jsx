// src/components/admin/AutoForm.jsx
import React, { useState } from 'react';

const AutoForm = ({ initialData = null, onSave, onCancel }) => {
    const [formData, setFormData] = useState({
        carroId: initialData?.carroId || 0,
        marca: initialData?.marca || '',
        modelo: initialData?.modelo || '',
        año: initialData?.año || new Date().getFullYear(),
        precioCompra: initialData?.precioCompra || 0,
        precioVenta: initialData?.precioVenta || 0,
        color: initialData?.color || '',
        estaVendido: initialData?.estaVendido || false
    });

    // Manejo de imágenes/videos
    const [medios, setMedios] = useState(
        initialData?.imagenes?.map(img => ({
            url: img.urlImagen,
            tipo: img.tipo || 'imagen',
            esPrincipal: img.esPrincipal || false
        })) || [{ url: '', tipo: 'imagen', esPrincipal: true }]
    );

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : name.includes('precio') || name === 'año' ? parseFloat(value) || 0 : value
        }));
    };

    const handleMedioChange = (index, field, value) => {
        const nuevosMedios = [...medios];
        nuevosMedios[index][field] = value;

        // Solo un medio puede ser principal
        if (field === 'esPrincipal' && value) {
            nuevosMedios.forEach((m, i) => {
                if (i !== index) m.esPrincipal = false;
            });
        }

        setMedios(nuevosMedios);
    };

    const addMedio = () => {
        setMedios([...medios, { url: '', tipo: 'imagen', esPrincipal: false }]);
    };

    const removeMedio = (index) => {
        if (medios.length > 1) {
            const nuevos = medios.filter((_, i) => i !== index);
            // Asegurar que al menos uno sea principal
            if (!nuevos.some(m => m.esPrincipal)) {
                nuevos[0].esPrincipal = true;
            }
            setMedios(nuevos);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (formData.precioVenta < formData.precioCompra) {
            alert('El precio de venta no puede ser menor que el de compra');
            return;
        }

        // Preparar datos para enviar
        const autoData = {
            carroId: formData.carroId,
            marca: formData.marca,
            modelo: formData.modelo,
            año: formData.año,
            precioCompra: formData.precioCompra,
            precioVenta: formData.precioVenta,
            color: formData.color,
            estaVendido: formData.estaVendido
        };

        // Guardar auto primero
        const savedAuto = await onSave(autoData);

        if (savedAuto && savedAuto.carroId) {
            // Si es nuevo auto (carroId era 0), usar el ID devuelto
            const carroId = initialData?.carroId || savedAuto.carroId;

            // Subir cada medio
            for (const medio of medios) {
                if (medio.url.trim()) {
                    const imgDto = {
                        carroId: carroId,
                        urlImagen: medio.url.trim(),
                        tipo: medio.tipo,
                        esPrincipal: medio.esPrincipal,
                        descripcion: `${medio.tipo} de ${formData.marca} ${formData.modelo}`
                    };

                    try {
                        await fetch('https://localhost:7106/api/ImagenCarro', {
                            method: 'POST',
                            headers: { 'Content-Type': 'application/json' },
                            body: JSON.stringify(imgDto)
                        });
                    } catch (err) {
                        console.error('Error al subir imagen/video:', err);
                        alert('Error al subir uno de los medios.');
                    }
                }
            }
        }
    };

    return (
        <form onSubmit={handleSubmit} className="formulario-auto">
            <h3>{initialData ? 'Editar Auto' : 'Nuevo Auto'}</h3>

            <input name="marca" value={formData.marca} onChange={handleChange} placeholder="Marca" required />
            <input name="modelo" value={formData.modelo} onChange={handleChange} placeholder="Modelo" required />
            <input name="año" type="number" min="1900" max="2100" value={formData.año} onChange={handleChange} required />
            <input name="precioCompra" type="number" step="0.01" value={formData.precioCompra} onChange={handleChange} placeholder="Precio Compra" required />
            <input name="precioVenta" type="number" step="0.01" value={formData.precioVenta} onChange={handleChange} placeholder="Precio Venta" required />
            <input name="color" value={formData.color} onChange={handleChange} placeholder="Color" />

            <label>
                <input name="estaVendido" type="checkbox" checked={formData.estaVendido} onChange={handleChange} />
                Vendido
            </label>

            <h4>Medios (Imágenes o Videos)</h4>
            {medios.map((medio, index) => (
                <div key={index} className="medio-item">
                    <input
                        type="url"
                        value={medio.url}
                        onChange={(e) => handleMedioChange(index, 'url', e.target.value)}
                        placeholder="URL de imagen o video (jpg, png, mp4, etc.)"
                        required
                        style={{ width: '100%', marginBottom: '0.5rem' }}
                    />
                    <div>
                        <label>
                            <input
                                type="radio"
                                name={`tipo-${index}`}
                                checked={medio.tipo === 'imagen'}
                                onChange={() => handleMedioChange(index, 'tipo', 'imagen')}
                            /> Imagen
                        </label>
                        <label style={{ marginLeft: '1rem' }}>
                            <input
                                type="radio"
                                name={`tipo-${index}`}
                                checked={medio.tipo === 'video'}
                                onChange={() => handleMedioChange(index, 'tipo', 'video')}
                            /> Video
                        </label>
                        <label style={{ marginLeft: '1rem' }}>
                            <input
                                type="checkbox"
                                checked={medio.esPrincipal}
                                onChange={(e) => handleMedioChange(index, 'esPrincipal', e.target.checked)}
                            /> Principal
                        </label>
                    </div>
                    {medios.length > 1 && (
                        <button type="button" onClick={() => removeMedio(index)} style={{ marginTop: '0.5rem' }}>
                            Eliminar
                        </button>
                    )}
                </div>
            ))}

            <button type="button" onClick={addMedio} style={{ marginTop: '1rem' }}>
                + Añadir otro medio
            </button>

            <div className="form-actions" style={{ marginTop: '1.5rem' }}>
                <button type="submit" className="btn-guardar">
                    {initialData ? 'Actualizar' : 'Crear Auto'}
                </button>
                <button type="button" onClick={onCancel} className="btn-cancelar">
                    Cancelar
                </button>
            </div>
        </form>
    );
};

export default AutoForm;