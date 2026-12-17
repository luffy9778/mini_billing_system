"use client";

import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";

import { loginUser } from "../services/auth.service";
import { setAccessToken } from "@/lib/api";
import { useAuth } from "@/components/providers/AuthProvider";

export const useLogin = () => {
    const router = useRouter();
    const { setUser } = useAuth();

    return useMutation({
        mutationFn: loginUser,

        onSuccess: (data) => {
            setAccessToken(data.accessToken);
            setUser(data.user);

            router.replace("/dashboard");
        },
    });
};