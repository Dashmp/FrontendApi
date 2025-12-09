// src/context/AuthContext.jsx
import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();
export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {

    const [user, setUser] = useState(null);
    const [isAuthChecked, setIsAuthChecked] = useState(false);

    // 🔥 Corrección clave: verificar al iniciar la app
    useEffect(() => {
        const savedUser = localStorage.getItem("user");
        if (savedUser) setUser(JSON.parse(savedUser));

        setIsAuthChecked(true);  
    }, []);

    const login = async (email, password) => {
        setIsAuthChecked(false);

        try {
            const response = await fetch("https://localhost:7106/api/Auth/login", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email, contrasena: password })
            });

            if (!response.ok) {
                const text = await response.text();
                throw new Error(text.includes("Unauthorized") ? "Credenciales inválidas." : text);
            }

            const userData = await response.json();
            setUser(userData);
            localStorage.setItem("user", JSON.stringify(userData));

            return userData;

        } finally {
            setIsAuthChecked(true);
        }
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem("user");
        setIsAuthChecked(true);
    };

    return (
        <AuthContext.Provider value={{ user, login, logout, isAuthChecked }}>
            {children}
        </AuthContext.Provider>
    );
};
