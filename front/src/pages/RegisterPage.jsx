import React, { useState } from 'react';
import axios from 'axios';
import api from '../api/api';

function RegisterPage() {
    const [form, setForm] = useState({ name: '', email: '', password: '' });
    const [response, setResponse] = useState('');
    const [errors, setErrors] = useState({});
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const validateForm = () => {
        const newErrors = {};
        if (!form.name.trim()) newErrors.name = 'El nombre es obligatorio.';
        if (!form.email.trim()) {
            newErrors.email = 'El correo es obligatorio.';
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
            newErrors.email = 'El correo no es válido.';
        }
        if (!form.password.trim()) newErrors.password = 'La contraseña es obligatoria.';
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setErrors({});
        setResponse('');

        if (!validateForm()) return;

        setLoading(true);
        try {
            const res = await api.post('/auth/register', form);
            //setResponse(res.data.message || 'Usuario registrado exitosamente.');
            setResponse(res.data.message);
            setForm({ name: '', email: '', password: '' }); // Limpiar el formulario
        } catch (error) {
            const errorMessage = error.response?.data?.message || 'Error al registrar el usuario.';
            setResponse(errorMessage);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div>
            <h2>Registrar Usuario</h2>
            <form onSubmit={handleSubmit}>
                <div className="form-group">
                    <label>Nombre</label>
                    <input
                        type="text"
                        name="name"
                        className="form-control"
                        placeholder="Tu nombre"
                        value={form.name}
                        onChange={handleChange}
                    />
                    {errors.name && <p style={{ color: 'red' }}>{errors.name}</p>}
                </div>

                <div className="form-group">
                    <label>Correo electrónico</label>
                    <input
                        type="email"
                        name="email"
                        className="form-control"
                        placeholder="Tu correo electrónico"
                        value={form.email}
                        onChange={handleChange}
                    />
                    {errors.email && <p style={{ color: 'red' }}>{errors.email}</p>}
                </div>

                <div className="form-group">
                    <label>Contraseña</label>
                    <input
                        type="password"
                        name="password"
                        className="form-control"
                        placeholder="Tu contraseña"
                        value={form.password}
                        onChange={handleChange}
                    />
                    {errors.password && <p style={{ color: 'red' }}>{errors.password}</p>}
                </div>

                <button type="submit" className="btn btn-primary" disabled={loading}>
                    {loading ? 'Registrando...' : 'Registrar'}
                </button>
            </form>

            {response && <div className="alert alert-info mt-3">{response}</div>}
        </div>
    );
}

export default RegisterPage;
