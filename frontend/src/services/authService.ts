import type { LoginResponse, RegisterData } from '../interfaces';
import type { User } from '../../../backend/src/types';

export async function registerUser(data: RegisterData): Promise<User> {
    const response = await fetch(
        import.meta.env.VITE_SERVER_URL + '/api/users',
        {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(data),
        },
    );

    if (!response.ok) {
        throw new Error('Registration failed');
    }

    const result: User = await response.json();

    return result;
}

export async function loginUser(
    name: string,
    password: string,
): Promise<LoginResponse> {
    const response = await fetch(
        import.meta.env.VITE_SERVER_URL + '/api/login',
        {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ name, password }),
        },
    );

    if (!response.ok) {
        throw new Error('Login failed');
    }

    const data: LoginResponse = await response.json();

    return data;
}
