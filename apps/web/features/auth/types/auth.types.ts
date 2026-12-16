export interface LoginCredentials {
    email: string;
    password: string;
}

export interface User {
    id: string;
    name: string;
    email: string;
}

export interface LoginResponse {
    accessToken: string;
    user: User;
}

export interface ApiResponse<T> {
    success: boolean;
    message?: string;
    data: T;
}