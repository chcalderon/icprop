import React, { useContext } from 'react';
import { Navigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const PrivateRoute = ({ children, requiredRole }) => {
    const { user } = useAuth();

    // Si no está logueado, redirige a /login
    if (!user) {
        return <Navigate to="/login" replace />;
    }

    // Si el rol no coincide, redirige a /
    if (requiredRole && user.role !== requiredRole) {
        return <Navigate to="/" replace />;
    }

    // Renderizar la ruta protegida
    return children;
};

export default PrivateRoute;
