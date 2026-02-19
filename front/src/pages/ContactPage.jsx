import { useState } from 'react';
import api from '../api/api';
import useRecaptcha from '../hook/useRecaptcha';

const ContactPage = () => {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [response, setResponse] = useState('');
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  // Usa la clave pública desde variables de entorno
  const SITE_KEY = import.meta.env.VITE_RECAPTCHA_SITE_KEY;
  useRecaptcha(SITE_KEY);
  
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  const validateForm = () => {
    const newErrors = {};
    if (!form.name.trim()) newErrors.name = 'El nombre es obligatorio.';
    if (!form.email.trim()) {
      newErrors.email = 'El correo es obligatorio.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = 'El correo no es válido.';
    }
    if (!form.message.trim()) newErrors.message = 'El mensaje es obligatorio.';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async(e) => {
    e.preventDefault();
    if (!validateForm()) return;
    setErrors({});
    setResponse('');
    setLoading(true);

    try {
      // Obtener el token de reCAPTCHA
      const token = await window.grecaptcha.execute(SITE_KEY, { action: 'submit' });

      // Crear el payload
      const payload = { ...form, captchaToken: token };

      // Enviar los datos al backend
      const res = await api.post('api/contact', payload);
      // Manejar respuesta exitosa
      setResponse(res.data.message || 'Mensaje enviado exitosamente.');
      setForm({ name: '', email: '', message: '' }); // Reiniciar formulario
    } catch (error) {
      // Manejar errores
      const errorMessage = error.response?.data?.message || 'Error al enviar el mensaje.';
      setResponse(errorMessage);
    } finally {
      setLoading(false);
    }
  };


  return (
    <div>
      <h2>Contacto</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          
          <input
            type="text"
            name="name"
            className="form-control mb-3"
            placeholder="Tu nombre"
            value={form.name}
            onChange={handleChange}
          />
          {errors.name && <p style={{ color: 'red' }}>{errors.name}</p>}
        </div>

        <div className="form-group">
          
          <input
            type="email"
            name="email"
            className="form-control mb-3"
            placeholder="Tu correo electrónico"
            value={form.email}
            onChange={handleChange}
          />
          {errors.email && <p style={{ color: 'red' }}>{errors.email}</p>}
        </div>

        <div className="form-group">
          
          <textarea
            name="message"
            className="form-control mb-3"
            placeholder="Tu mensaje"
            value={form.message}
            onChange={handleChange}
          />
          {errors.message && <p style={{ color: 'red' }}>{errors.message}</p>}
        </div>

        <button type="submit" className="btn btn-primary" disabled={loading}>
          {loading ? 'Enviando...' : 'Enviar'}
        </button>
      </form>

      {response && <div className="alert alert-info mt-3">{response}</div>}
    </div>
  );
};

export default ContactPage;