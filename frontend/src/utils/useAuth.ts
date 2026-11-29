import { useState } from 'react';

export function useAuth() {
    const [userId, setUserId] = useState<number | null>(() => {
        const storedUserId = localStorage.getItem('userId');
        return storedUserId ? Number(storedUserId) : null;
    });

    const [isAuthenticated, setIsAuthenticated] = useState(
        !!localStorage.getItem('token'),
    );

    const logout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('userId');

        setIsAuthenticated(false);
        setUserId(null);
    };

    return {
        userId,
        setUserId,
        isAuthenticated,
        setIsAuthenticated,
        logout,
    };
}
