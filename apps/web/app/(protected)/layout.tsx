"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

import { CircularProgress, Box } from "@mui/material";

import ProtectedLayout from "@/components/layout/ProtectedLayout";
import { useAuth } from "@/components/providers/AuthProvider";

export default function ProtectedRouteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { user, isLoading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isLoading && !user) {
      router.replace("/login");
    }
  }, [isLoading, user, router]);

  if (isLoading || !user) {
    return (
      <Box className="flex min-h-screen items-center justify-center">
        <CircularProgress />
      </Box>
    );
  }

  return <ProtectedLayout>{children}</ProtectedLayout>;
}
