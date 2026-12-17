
import axios, {
    type InternalAxiosRequestConfig,
} from "axios";

import type {
    ApiResponse,
    LoginResponse,
} from "@/features/auth/types/auth.types";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

if (!API_URL) {
    throw new Error("NEXT_PUBLIC_API_URL is not configured");
}

export const api = axios.create({
    baseURL: API_URL,
    withCredentials: true,
    headers: {
        "Content-Type": "application/json",
    },
});

let accessToken: string | null = null;

export const setAccessToken = (token: string | null) => {
    accessToken = token;
};

// Prevent multiple simultaneous refresh requests.
let refreshPromise: Promise<LoginResponse> | null = null;

export const refreshSession = async (): Promise<LoginResponse> => {
    if (!refreshPromise) {
        refreshPromise = axios
            .post<ApiResponse<LoginResponse>>(
                `${API_URL}/auth/refresh`,
                {},
                {
                    withCredentials: true,
                }
            )
            .then((response) => {
                const data = response.data.data;

                setAccessToken(data.accessToken);

                return data;
            })
            .finally(() => {
                refreshPromise = null;
            });
    }

    return refreshPromise;
};

api.interceptors.request.use((config) => {
    if (accessToken) {
        config.headers.Authorization = `Bearer ${accessToken}`;
    }

    return config;
});

api.interceptors.response.use(
    (response) => response,

    async (error) => {
        const originalRequest = error.config as
            | (InternalAxiosRequestConfig & { _retry?: boolean })
            | undefined;

        if (
            error.response?.status !== 401 ||
            !originalRequest ||
            originalRequest._retry ||
            originalRequest.url?.includes("/auth/")
        ) {
            return Promise.reject(error);
        }

        originalRequest._retry = true;

        try {
            const data = await refreshSession();

            originalRequest.headers.Authorization =
                `Bearer ${data.accessToken}`;

            // Retry the original API request.
            return api(originalRequest);
        } catch (refreshError) {
            setAccessToken(null);

            window.dispatchEvent(
                new Event("auth:unauthorized")
            );

            return Promise.reject(refreshError);
        }
    }
);
