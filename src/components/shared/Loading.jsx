import React, { useEffect } from 'react';
import { animate } from "animejs";
import '../../styles/loading.css';

const Loading = () => {

    useEffect(() => {

        animate({
            targets: '.loading-dot',
            opacity: [0.3, 1],
            scale: [1, 1.4],
            delay: (el, i) => i * 150,
            duration: 600,
            direction: 'alternate',
            loop: true,
            easing: 'easeInOutQuad'
        });

    }, []);

    return (
        <div className="loading-overlay">
            <div className="loading-content">
                <div className="loading-dots">
                    <span className="loading-dot">.</span>
                    <span className="loading-dot">.</span>
                    <span className="loading-dot">.</span>
                </div>
                <p>Inicializando Sistema...</p>
            </div>
        </div>
    );
};

export default Loading;
