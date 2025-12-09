// src/components/cliente/AutoCard.jsx
import React from 'react';
import * as anime from 'animejs';

const AutoCard = ({ auto, onAddToCart, isInCart }) => {
    React.useEffect(() => {
        anime({
            targets: '.auto-card',
            opacity: [0, 1],
            translateY: [20, 0],
            duration: 600,
            easing: 'easeOutQuad'
        });
    }, []);

    return (
        <div className="auto-card">
            {auto.imagenes && auto.imagenes.length > 0 ? (
                auto.imagenes.map((img, idx) => {
                    if (img.tipo === 'video') {
                        return (
                            <video
                                key={idx}
                                src={img.urlImagen}
                                controls
                                width="100%"
                                style={{ maxHeight: '200px', objectFit: 'cover' }}
                            />
                        );
                    } else {
                        return (
                            <img
                                key={idx}
                                src={img.urlImagen}
                                alt={`${auto.marca} ${auto.modelo}`}
                                style={{ width: '100%', height: '200px', objectFit: 'cover' }}
                            />
                        );
                    }
                })
            ) : (
                <img
                    src="https://via.placeholder.com/300x200?text=Sin+imagen"
                    alt={`${auto.marca} ${auto.modelo}`}
                    style={{ width: '100%', height: '200px', objectFit: 'cover' }}
                />
            )}
            <h3>{auto.marca} {auto.modelo}</h3>
            <p>Año: {auto.año}</p>
            <p className="precio">₡{auto.precioVenta.toLocaleString()}</p>
            <button
                onClick={() => onAddToCart(auto)}
                disabled={isInCart}
                className={isInCart ? "btn-agregado" : "btn-agregar"}
            >
                {isInCart ? 'En carrito' : 'Agregar al carrito'}
            </button>
        </div>
    );
};

export default AutoCard;