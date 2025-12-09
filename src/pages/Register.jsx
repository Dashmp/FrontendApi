import { useState } from "react";
import axios from "axios";
// Usamos la importación por defecto para mantener el uso de animate() y animate.stagger()
import anime, { animate } from "animejs";
import "../styles/Register.css";

// Función para validar cédula ecuatoriana
const validarCedulaEcuatoriana = (cedula) => {
    if (!/^\d{10}$/.test(cedula)) return false;

    const [p1, p2, p3, p4, p5, p6, p7, p8, p9, verifier] = cedula.split('').map(Number);

    // Provincia debe ser <= 24
    if (p1 * 10 + p2 > 24) return false;

    const coefs = [2, 1, 2, 1, 2, 1, 2, 1, 2];
    let sum = 0;

    for (let i = 0; i < 9; i++) {
        let val = (cedula[i] * coefs[i]);
        if (val >= 10) val -= 9;
        sum += val;
    }

    const calculatedVerifier = (Math.ceil(sum / 10) * 10) - sum;

    return calculatedVerifier === verifier;
};

export default function Register() {
    const [formData, setFormData] = useState({
        nombre: "",
        apellido: "",
        cedula: "", // Nuevo campo
        correo: "",
        password: "",
    });
    const [errors, setErrors] = useState({});
    const [successMessage, setSuccessMessage] = useState("");
    const [showPassword, setShowPassword] = useState(false); // Para mostrar/ocultar contraseña

    // Función de navegación (simulada)
    const navigate = (path) => console.log(`Navegando a: ${path}`);

    const validate = () => {
        const newErrors = {};
        let isValid = true;

        if (!formData.nombre.trim()) { newErrors.nombre = "El nombre es obligatorio."; isValid = false; }
        if (!formData.apellido.trim()) { newErrors.apellido = "El apellido es obligatorio."; isValid = false; }

        // Validación de cédula
        if (!formData.cedula.trim()) {
            newErrors.cedula = "La cédula es obligatoria."; isValid = false;
        } else if (!validarCedulaEcuatoriana(formData.cedula)) {
            newErrors.cedula = "Cédula no válida (Ecuador)."; isValid = false;
        }

        if (!/^[^@]+@[^@]+\.[a-zA-Z]{2,}$/.test(formData.correo)) {
            newErrors.correo = "Email no tiene un formato válido."; isValid = false;
        }
        if (formData.password.length < 6) {
            newErrors.password = "Contraseña debe tener al menos 6 caracteres."; isValid = false;
        }

        setErrors(newErrors);
        return isValid;
    };

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
        setErrors(prev => ({ ...prev, [e.target.name]: "" }));
        setSuccessMessage("");
    };

    const handleRegister = async (e) => {
        e.preventDefault();
        setSuccessMessage("");

        if (!validate()) {
            // Animación de error (shake) si la validación falla
            animate({
                targets: ".register-card",
                translateX: [-8, 8, -6, 6, -3, 3, 0],
                duration: 500,
                easing: "easeInOutSine",
            });
            return;
        }

        try {
            const response = await axios.post("http://localhost:8080/api/auth/register", formData);
            console.log("Registrado:", response.data);
            setSuccessMessage("¡Registro exitoso! Redirigiendo a Login...");

            // Animación de éxito
            animate({
                targets: ".register-card",
                scale: [1, 1.05, 1],
                duration: 600,
                easing: "easeOutElastic(1, .6)",
            });

            // Redirigir después de 2 segundos
            setTimeout(() => navigate('/login'), 2000);

        } catch (error) {
            console.error("Error en el registro", error.response?.data?.message || error.message);
            setErrors({ server: error.response?.data?.message || "Error al conectar con el servidor." });

            // Animación de error (shake)
            animate({
                targets: ".register-card",
                translateX: [-8, 8, -6, 6, -3, 3, 0],
                duration: 500,
                easing: "easeInOutSine",
            });
        }
    };

    return (
        <div className="register-container">
            <form className="register-card" onSubmit={handleRegister}>
                <h2>Crear cuenta</h2>

                {successMessage && <p className="success-message">{successMessage}</p>}
                {errors.server && <p className="error-message">{errors.server}</p>}

                {/* Nombre */}
                <div className="input-group">
                    <input type="text" name="nombre" placeholder=" " value={formData.nombre} onChange={handleChange} required />
                    <label>Nombre</label>
                </div>
                {errors.nombre && <p className="error-message">{errors.nombre}</p>}


                {/* Apellido */}
                <div className="input-group">
                    <input type="text" name="apellido" placeholder=" " value={formData.apellido} onChange={handleChange} required />
                    <label>Apellido</label>
                </div>
                {errors.apellido && <p className="error-message">{errors.apellido}</p>}

                {/* Cédula - Nuevo campo */}
                <div className="input-group">
                    <input type="text" name="cedula" placeholder=" " value={formData.cedula} onChange={handleChange} maxLength={10} required />
                    <label>Cédula (Ecuador)</label>
                </div>
                {errors.cedula && <p className="error-message">{errors.cedula}</p>}

                {/* Correo */}
                <div className="input-group">
                    <input type="email" name="correo" placeholder=" " value={formData.correo} onChange={handleChange} required />
                    <label>Correo electrónico</label>
                </div>
                {errors.correo && <p className="error-message">{errors.correo}</p>}


                {/* Contraseña con botón Ocultar/Ver */}
                <div className="input-group password-group">
                    <input
                        type={showPassword ? "text" : "password"}
                        name="password"
                        placeholder=" "
                        value={formData.password}
                        onChange={handleChange}
                        required
                    />
                    <label>Contraseña</label>
                    <button
                        type="button"
                        className="btn-toggle-password"
                        onClick={() => setShowPassword(!showPassword)}
                    >
                        {showPassword ? "🙈" : "👁️"}
                    </button>
                </div>
                {errors.password && <p className="error-message">{errors.password}</p>}


                <button type="submit" className="btn-register">
                    Registrarse
                </button>

                {/* Botón para volver al Login */}
                <button
                    type="button"
                    className="btn-link-login"
                    onClick={() => navigate('/login')}
                >
                    ¿Ya tienes cuenta? Inicia sesión
                </button>
            </form>
        </div>
    );
}