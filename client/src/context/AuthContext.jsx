import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Check for persisted session
        const storedUser = localStorage.getItem('sms_user');
        if (storedUser) {
            setUser(JSON.parse(storedUser));
        }
        setLoading(false);
    }, []);

    const login = (email, password) => {
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                const users = JSON.parse(localStorage.getItem('sms_users_db') || '[]');
                const foundUser = users.find(u => u.email === email && u.password === password);

                if (foundUser) {
                    const { password, ...safeUser } = foundUser; // Exclude password from session
                    setUser(safeUser);
                    localStorage.setItem('sms_user', JSON.stringify(safeUser));
                    resolve(safeUser);
                } else {
                    reject(new Error("Invalid email or password"));
                }
            }, 800); // Simulate network delay
        });
    };

    const register = (name, email, password) => {
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                const users = JSON.parse(localStorage.getItem('sms_users_db') || '[]');

                if (users.some(u => u.email === email)) {
                    reject(new Error("Email already registered"));
                    return;
                }

                const newUser = { id: Date.now(), name, email, password };
                users.push(newUser);
                localStorage.setItem('sms_users_db', JSON.stringify(users));

                // Auto login
                const { password: _, ...safeUser } = newUser;
                setUser(safeUser);
                localStorage.setItem('sms_user', JSON.stringify(safeUser));
                resolve(safeUser);
            }, 1000);
        });
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem('sms_user');
    };

    return (
        <AuthContext.Provider value={{ user, login, register, logout, loading }}>
            {children}
        </AuthContext.Provider>
    );
};
