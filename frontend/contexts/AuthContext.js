'use client';

import { createContext, useContext, useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { api } from '@/lib/api';

const AuthContext = createContext({});

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const router = useRouter();

    useEffect(() => {
        checkAuth();
    }, []);

    const checkAuth = () => {
        const token = api.getToken();
        if (token) {
            // Decode token to get user info (simple decode, in production use proper JWT decode)
            try {
                const payload = JSON.parse(atob(token.split('.')[1]));
                setUser({
                    username: payload.sub,
                    id: payload.id,
                });
            } catch (error) {
                console.error('Failed to decode token:', error);
                api.removeToken();
            }
        }
        setLoading(false);
    };

    const login = async (username, password) => {
        try {
            const response = await api.login(username, password);
            checkAuth();
            return response;
        } catch (error) {
            throw error;
        }
    };

    const register = async (username, password) => {
        try {
            const response = await api.register(username, password);
            return response;
        } catch (error) {
            throw error;
        }
    };

    const logout = () => {
        api.removeToken();
        setUser(null);
        router.push('/login');
    };

    return (
        <AuthContext.Provider
            value={{
                user,
                loading,
                login,
                register,
                logout,
                isAuthenticated: !!user,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
};
