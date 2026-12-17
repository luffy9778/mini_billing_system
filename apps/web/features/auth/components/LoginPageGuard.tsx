"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

import CircularProgress from "@mui/material/CircularProgress";

import { useAuth } from "@/components/providers/AuthProvider";

export default function LoginPageGuard({
  children,
}: {
  children: React.ReactNode;
}) {
  const { user, isLoading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isLoading && user) {
      router.replace("/dashboard");
    }
  }, [isLoading, user, router]);

  if (isLoading || user) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <CircularProgress />
      </div>
    );
  }

  return <>{children}</>;
}
