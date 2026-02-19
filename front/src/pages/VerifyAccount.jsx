import React, { useEffect, useState } from 'react';
import api from '../api/api';
import { useParams } from 'react-router-dom';

const VerifyAccount = () => {
    const [message, setMessage] = useState('');
    const { token } = useParams();
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        let isMounted = true; // Bandera para evitar múltiples llamadas

        const verifyAccount = async () => {
            try {
                const response = await api.get(`/users/verify?token=${token}`);
                if (isMounted) { // Solo actualiza el estado si el componente está montado
                    console.log(response);
                    setMessage(response.data.message);
                }
            } catch (error) {
                if (isMounted) {
                    setMessage('Error verificando la cuenta.');
                }
            } finally {
                setLoading(false);
            }
        };
        verifyAccount();

        return () => {
            isMounted = false; // Marca como desmontado
        };
    }, [token]);
    if (loading) return <div>Verificando su cuenta, espere por favor...</div>;
    return <div>{message}</div>;
};

export default VerifyAccount;