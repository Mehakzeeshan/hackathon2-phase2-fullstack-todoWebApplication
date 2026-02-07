// src/components/common/toast-component.tsx
'use client';
import { useEffect, useRef } from 'react';
import { useToast } from '@/hooks/useToast';
import { Toast, ToastClose, ToastDescription, ToastProvider, ToastTitle, ToastViewport } from '@/components/ui/toast';

export function ToastComponent() {
  const { toasts, removeToast } = useToast();
  const displayedToasts = useRef<Set<string>>(new Set());

  useEffect(() => {
    toasts.forEach((toast) => {
      if (!displayedToasts.current.has(toast.id)) {
        displayedToasts.current.add(toast.id);
        
        // Auto-remove toast after duration
        if (toast.duration && toast.duration > 0) {
          const timer = setTimeout(() => {
            removeToast(toast.id);
            displayedToasts.current.delete(toast.id);
          }, toast.duration);
          
          return () => clearTimeout(timer);
        }
      }
    });
    
    // Clean up toasts that have been removed
    const activeIds = new Set(toasts.map(t => t.id));
    const toRemove = Array.from(displayedToasts.current).filter(id => !activeIds.has(id));
    toRemove.forEach(id => displayedToasts.current.delete(id));
  }, [toasts, removeToast]);

  return (
    <ToastProvider>
      {toasts.map((toast) => (
        <Toast key={toast.id} className={`${toast.type === 'error' ? 'border-destructive' : ''}`}>
          <div className="grid gap-1">
            <ToastTitle>{toast.message}</ToastTitle>
          </div>
          <ToastClose onClick={() => removeToast(toast.id)} />
        </Toast>
      ))}
      <ToastViewport />
    </ToastProvider>
  );
}