import './globals.css'
import { ReactNode } from 'react';
import { ClientProviders } from '@/components/providers/client-providers';

export const metadata = {
  title: 'Todo Dashboard',
  description: 'A modern, high-performance Todo Dashboard UI',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        <ClientProviders>
          {children}
        </ClientProviders>
      </body>
    </html>
  )
}