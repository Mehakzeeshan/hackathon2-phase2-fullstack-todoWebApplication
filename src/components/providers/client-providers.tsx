// src/components/providers/client-providers.tsx
'use client';

import { ReactNode } from 'react';
import { AuthProvider } from '@/services/auth/auth-context';
import { QueryClientProvider } from '@tanstack/react-query';
import { queryClient } from '@/lib/query-client';
import { ToastComponent } from '@/components/common/toast-component';
import ErrorBoundary from '@/components/common/error-boundary';

export function ClientProviders({ children }: { children: ReactNode }) {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <ErrorBoundary>
          {children}
          <ToastComponent />
        </ErrorBoundary>
      </AuthProvider>
    </QueryClientProvider>
  );
}