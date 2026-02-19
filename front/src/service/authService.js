import { useContext } from "react";
import api from "../api/api";

const API_URL = '/auth';

export const login = async (email, password) => {
    const response = await api.post(`${API_URL}/login`, { email, password });
    if (response.data.access_token) {
        localStorage.setItem('token', response.data.access_token);
    }
    return response.data;
};

export const logout = () => {
    localStorage.removeItem('token');
};

export const getToken = () => localStorage.getItem('token');
