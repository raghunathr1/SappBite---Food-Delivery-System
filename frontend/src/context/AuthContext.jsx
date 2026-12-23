import { createContext, useContext, useEffect, useState } from 'react';
import api from '../services/api';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {

    const [token, setToken] = useState(
        () => sessionStorage.getItem('token')
    );

    const [user, setUser] = useState(null);

    useEffect(() => {
        if (token) {
            api.defaults.headers.common.Authorization = `Bearer ${token}`;
        } else {
            delete api.defaults.headers.common.Authorization;
        }
    }, [token]);

    const login = async (credentials) => {
        const response = await api.post('/auth/login', credentials);

        const authToken = response.data.token;

        if (!authToken) {
            throw new Error('Login token not found in response');
        }

        sessionStorage.setItem('token', authToken);
        setToken(authToken);

        if (response.data.user) {
            setUser(response.data.user);
        }

        return response.data;
    };

    const logout = () => {
        sessionStorage.removeItem('token');
        setToken(null);
        setUser(null);
    };

    const value = {
        token,
        user,
        setUser,
        login,
        logout,
        isAuthenticated: Boolean(token)
    };

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);
