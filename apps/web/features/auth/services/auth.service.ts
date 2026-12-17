import { api } from "@/lib/api";

import type {
    LoginCredentials,
    LoginResponse,
    ApiResponse,
} from "../types/auth.types";

export const loginUser = async (
    credentials: LoginCredentials
): Promise<LoginResponse> => {
    const response = await api.post<ApiResponse<LoginResponse>>(
        "/auth/login",
        credentials
    );

    return response.data.data;
};

export const logoutUser = async (): Promise<void> => {
    await api.post("/auth/logout");
};
