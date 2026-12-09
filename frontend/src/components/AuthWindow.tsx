import type { AuthProps, AuthMode } from '../interfaces';
import { useState } from 'react';

import { registerUser, loginUser } from '../services/authService';

function AuthWindow({
    onClose,
    initialMode,
    setIsAuthenticated,
    setUserId,
}: AuthProps) {
    const [mode, setMode] = useState<AuthMode>(initialMode);
    const [name, setName] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');

    const handleSignUp = async () => {
        if (password !== confirmPassword) {
            alert('Passwords do not match');
            return;
        }

        try {
            await registerUser({ name, password });

            alert('Registration successful! You can now log in.');
            setMode('Log In');
        } catch (error) {
            console.error(error);

            if (error instanceof Error) {
                alert(error.message);
            }
        }
    };

    const handleLogin = async () => {
        try {
            const data = await loginUser(name, password);

            localStorage.setItem('token', data.Token);
            localStorage.setItem('userId', String(data.ID));

            setIsAuthenticated(true);
            setUserId(data.ID);

            onClose();
        } catch (error) {
            console.error(error);

            if (error instanceof Error) {
                alert(error.message);
            }
        }
    };

    const isLogin = mode === 'Log In';

    return (
        <div
            className="
                auth-modal-overlay
                position-fixed 
                top-0 
                start-0 
                w-100 
                h-100 
                d-flex 
                justify-content-center 
                align-items-center 
                bg-dark 
                bg-opacity-50
                p-3"
        >
            <div
                className="
                auth-modal-content
                position-relative  
                d-flex 
                flex-column
                gap-3
                bg-white
                p-4
                rounded-3
                shadow
                w-100"
            >
                <button
                    type="button"
                    aria-label="Close"
                    className="btn-close position-absolute top-0 end-0 m-2"
                    onClick={onClose}
                />

                <h2>{isLogin ? 'Log In' : 'Sign Up'}</h2>

                <input
                    className="form-control"
                    type="text"
                    placeholder="Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                />

                <input
                    className="form-control"
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />

                {!isLogin && (
                    <input
                        className="form-control"
                        type="password"
                        placeholder="Confirm password"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                    />
                )}

                <button
                    className="btn btn-primary"
                    type="button"
                    onClick={isLogin ? handleLogin : handleSignUp}
                >
                    {isLogin ? 'Log In' : 'Sign Up'}
                </button>

                <p>
                    {isLogin
                        ? "Don't have an account?"
                        : 'Already have an account?'}
                </p>

                <button
                    type="button"
                    className="btn btn-outline-primary"
                    onClick={() => setMode(isLogin ? 'Sign Up' : 'Log In')}
                >
                    {isLogin ? 'Sign Up' : 'Log In'}
                </button>
            </div>
        </div>
    );
}

export default AuthWindow;
