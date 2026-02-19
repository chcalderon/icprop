import { createContext, useState, useEffect, useContext } from 'react';
import api from '../api/api';
import axios from 'axios';
import { jwtDecode } from 'jwt-decode';
import secApi from '../api/secureapi';

export const AuthContext = createContext();

const AuthProvider = ({ children }) => {
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [token, setToken] = useState(null);
    const [user, setUser] = useState(null); // Información del usuario (email, rol, etc.)

    // Cargar estado inicial desde localStorage
    useEffect(() => {
        const storedToken = localStorage.getItem('authToken');
        if (storedToken) {
            validateToken(storedToken);
        }
    }, []);
    useEffect(() => {
        if (token) {
            axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
        } else {
            delete axios.defaults.headers.common['Authorization'];
        }
    }, [token]);


    // useEffect(() => {
    //     const storedToken = localStorage.getItem('authToken');
    //     if (storedToken) {
    //         setToken(storedToken);
    //         setIsAuthenticated(true);
    //     }
    // }, []);

    // Función para validar el token
    const validateToken = async (storedToken) => {
        try {
            const response = await secApi.post(`/auth/validate-token`, {}, {});

            console.log(response)
            setIsAuthenticated(true);
            setToken(storedToken);
            setUser(response.data.user); // Guardar datos del usuario
        } catch (error) {
            console.error('Error validando el token:', error);
            logout();
        }
    };

    // Iniciar sesión
    const login = async (response) => {
        try {
            const token = response.data.token; // Obtén el token del response
            const decodedToken = jwtDecode(token); // Decodifica el token

            // Guarda el token y los datos del usuario en el estado global
            setToken(token);
            setUser({
                userId: decodedToken.userId,
                email: decodedToken.email,
                role: decodedToken.role,
            });
            setIsAuthenticated(true);
            console.log(token)
            // Guardar el token en localStorage
            localStorage.setItem('authToken', token);
        } catch (error) {
            console.error('Error al iniciar sesión:', error);
            throw new Error('Credenciales inválidas');
        }
    };

    // Cerrar sesión
    const logout = () => {
        setToken(null);
        setUser(null);
        setIsAuthenticated(false);
        localStorage.removeItem('authToken'); // Eliminar del almacenamiento
    };


    // const login = (newToken) => {
    //     setToken(newToken);
    //     setIsAuthenticated(true);
    //     localStorage.setItem('authToken', newToken); // Guardar en localStorage
    // };

    // const logout = () => {
    //     setToken(null);
    //     setIsAuthenticated(false);
    //     localStorage.removeItem('authToken'); // Eliminar del almacenamiento
    // };

    return (
        <AuthContext.Provider value={{ isAuthenticated, token, user, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
};

export default AuthProvider;

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};
