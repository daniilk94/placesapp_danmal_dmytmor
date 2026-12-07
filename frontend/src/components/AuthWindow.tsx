import type { AuthProps, AuthMode } from '../interfaces';
import { useState } from 'react';

import { registerUser, loginUser } from '../services/authService';

import { modalStyle, contentStyle, closeButtonStyle, inputStyle, buttonStyle } from '../styles/authWindowStyles';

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
        <div style={modalStyle}>
            <div style={contentStyle}>
                <button style={closeButtonStyle} onClick={onClose}>
                    ✕
                </button>

                <h2>{isLogin ? 'Log In' : 'Sign Up'}</h2>

                <input
                    style={inputStyle}
                    type="text"
                    placeholder="Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                />

                <input
                    style={inputStyle}
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />

                {!isLogin && (
                    <input
                        style={inputStyle}
                        type="password"
                        placeholder="Confirm password"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                    />
                )}

                <button
                    style={buttonStyle}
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
                    style={buttonStyle}
                    onClick={() => setMode(isLogin ? 'Sign Up' : 'Log In')}
                >
                    {isLogin ? 'Sign Up' : 'Log In'}
                </button>
            </div>
        </div>
    );
}

export default AuthWindow;
