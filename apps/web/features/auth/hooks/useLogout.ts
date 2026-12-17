
"use client";

import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";

import { logoutUser } from "../services/auth.service";
import { useAuth } from "@/components/providers/AuthProvider";

export const useLogout = () => {
    const router = useRouter();
    const { clearAuth } = useAuth();

    return useMutation({
        mutationFn: logoutUser,

        onSettled: () => {
            clearAuth();
            router.replace("/login");
        },
    });
};
