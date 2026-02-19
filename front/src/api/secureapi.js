import axios from "axios";


const secApi = axios.create({
    baseURL: process.env.REACT_APP_API_URL, // URL de tu backend
});

// Interceptor para incluir el token en las solicitudes
secApi.interceptors.request.use((config) => {
    const token = localStorage.getItem('authToken'); // Obtiene el token almacenado
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
}, (error) => {
    return Promise.reject(error);
});

// Manejo global de errores
secApi.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response && error.response.status === 401) {
            alert('Tu sesión ha expirado. Por favor, inicia sesión nuevamente.');
            localStorage.removeItem('authToken'); // Limpia el token
            window.location.href = '/login'; // Redirige al login
        }
        return Promise.reject(error);
    }
);

export default secApi;