"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { authClient } from "../lib/auth";

interface AuthGuardProps {
  children: React.ReactNode;
  redirectTo?: string;
}

export default function AuthGuard({ children, redirectTo = "/login" }: AuthGuardProps) {
  const router = useRouter();

  useEffect(() => {
    const checkAuth = async () => {
      try {
        // Check if user is authenticated
        const session = await authClient.getSession();
        
        if (!session?.session) {
          // User is not authenticated, redirect to login
          router.push(redirectTo);
        }
      } catch (error) {
        // If there's an error getting the session, redirect to login
        router.push(redirectTo);
      }
    };

    checkAuth();
  }, [router, redirectTo]);

  // For now, just render children
  // In a real implementation, you might want to show a loading state
  // while checking authentication status
  return <>{children}</>;
}