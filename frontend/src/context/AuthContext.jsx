import { createContext, useContext, useEffect, useState } from 'react';
import api from '../services/api';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {

    const [token, setToken] = useState(
        () => sessionStorage.getItem('token')
    );

    const [user, setUser] = useState(null);
    const [authLoading, setAuthLoading] = useState(true);

    useEffect(() => {

        let active = true;

        const fetchUser = async () => {

            if (!token) {
                delete api.defaults.headers.common.Authorization;

                if (active) {
                    setUser(null);
                    setAuthLoading(false);
                }

                return;
            }

            api.defaults.headers.common.Authorization = `Bearer ${token}`;

            try {
                const response = await api.get('/auth/me');

                if (active) {
                    setUser(
                        response.data.user ||
                        response.data.profile ||
                        null
                    );
                }

            } catch (error) {
                sessionStorage.removeItem('token');
                delete api.defaults.headers.common.Authorization;

                if (active) {
                    setToken(null);
                    setUser(null);
                }

            } finally {
                if (active) {
                    setAuthLoading(false);
                }
            }
        };

        fetchUser();

        return () => {
            active = false;
        };

    }, [token]);

    const login = async (credentials) => {

        const response = await api.post('/auth/login', credentials);

        const authToken = response.data.token;

        if (!authToken) {
            throw new Error('Login token not found');
        }

        sessionStorage.setItem('token', authToken);

        api.defaults.headers.common.Authorization = `Bearer ${authToken}`;

        setToken(authToken);
        setUser(response.data.user || null);

        return response.data;
    };

    const logout = () => {

        sessionStorage.removeItem('token');

        delete api.defaults.headers.common.Authorization;

        setToken(null);
        setUser(null);
    };

    const value = {
        token,
        user,
        setUser,
        login,
        logout,
        authLoading,
        isAuthenticated: Boolean(token)
    };

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);
