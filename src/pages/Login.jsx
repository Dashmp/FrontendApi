import React, { useState, useEffect } from 'react'; // Necesitas useEffect para el contador
import { useAuth } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import { animate } from 'animejs'; 
import '../styles/Login.css';

const MAX_ATTEMPTS = 3;

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [errors, setErrors] = useState({});
    const [serverError, setServerError] = useState('');
    const [loginAttempts, setLoginAttempts] = useState(0); // Contador de intentos
    const [isBlocked, setIsBlocked] = useState(false); // Estado de bloqueo
    const [showPassword, setShowPassword] = useState(false); // Para mostrar/ocultar contraseña

    const { login } = useAuth();
    const navigate = useNavigate();

    // Efecto para bloquear el login
    useEffect(() => {
        if (loginAttempts >= MAX_ATTEMPTS) {
            setIsBlocked(true);
            setServerError(`Has excedido los ${MAX_ATTEMPTS} intentos. Inténtalo más tarde.`);
            // Opcional: Establecer un temporizador para desbloquear
        }
    }, [loginAttempts]);

    const validate = () => {
        const newErrors = {};

        if (!email) {
            newErrors.email = "El email es obligatorio.";
        } else if (!/^[^@]+@[^@]+\.[a-zA-Z]{2,}$/.test(email)) {
            newErrors.email = "El email no tiene un formato válido.";
        }

        if (!password) {
            newErrors.password = "La contraseña es obligatoria.";
        } else if (password.length < 6) {
            // Solo una sugerencia de longitud mínima, la validación real es en el backend.
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setServerError("");

        if (isBlocked) {
            // Animación de error si está bloqueado
            animate({ targets: ".login-card", translateX: [-8, 8, -6, 6, -3, 3, 0], duration: 500 });
            return;
        }

        if (!validate()) return;

        // Animación de pulsación del botón
        animate({ targets: ".btn-login", scale: [1, 0.98, 1], duration: 300 });

        try {
            const userData = await login(email, password);
            setLoginAttempts(0); // Resetear intentos al éxito

            navigate(userData.role === "admin" ? "/admin" : "/cliente", {
                replace: true
            });

        } catch (err) {
            // Fallo en la autenticación
            setLoginAttempts(prev => prev + 1);

            // Animación de error (shake)
            animate({ targets: ".login-card", translateX: [-8, 8, -6, 6, -3, 3, 0], duration: 500 });

            setServerError(err.message || "Credenciales incorrectas.");
        }
    };

    return (
        <div className="login-container">
            <div className="login-card">

                <h2>Iniciar Sesión</h2>

                <form onSubmit={handleSubmit}>

                    {/* Email */}
                    <div className="input-group">
                        <input
                            type="email"
                            value={email}
                            placeholder=" "
                            onChange={(e) => setEmail(e.target.value)}
                            disabled={isBlocked}
                        />
                        <label>Email</label>
                    </div>
                    {errors.email && <p className="error-message">{errors.email}</p>}

                    {/* Password con botón Ocultar/Ver */}
                    <div className="input-group password-group">
                        <input
                            type={showPassword ? "text" : "password"}
                            value={password}
                            placeholder=" "
                            onChange={(e) => setPassword(e.target.value)}
                            disabled={isBlocked}
                        />
                        <label>Contraseña</label>
                        <button
                            type="button"
                            className="btn-toggle-password"
                            onClick={() => setShowPassword(!showPassword)}
                            disabled={isBlocked}
                        >
                            {showPassword ? "🙈" : "👁️"}
                        </button>
                    </div>
                    {errors.password && <p className="error-message">{errors.password}</p>}

                    {serverError && <p className="error-message">{serverError}</p>}
                    {(loginAttempts > 0 && loginAttempts < MAX_ATTEMPTS) && (
                        <p className="warning-message">
                            Intentos restantes: {MAX_ATTEMPTS - loginAttempts}
                        </p>
                    )}


                    <button type="submit" className="btn-login" disabled={isBlocked}>
                        {isBlocked ? "BLOQUEADO" : "Entrar"}
                    </button>

                    <div className="forgot-password">
                        <Link to="/register">¿No tienes cuenta? Regístrate</Link>
                    </div>

                </form>
            </div>
        </div>
    );
};

export default Login;