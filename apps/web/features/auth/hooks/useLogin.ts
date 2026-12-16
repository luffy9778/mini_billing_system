import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";

import { loginUser } from "../services/auth.service";
import { setAccessToken } from "@/lib/api";

export const useLogin = () => {
    const router = useRouter();

    return useMutation({
        mutationFn: loginUser,

        onSuccess: (data) => {
            setAccessToken(data.accessToken);

            router.replace("/dashboard");
        },
    });
};