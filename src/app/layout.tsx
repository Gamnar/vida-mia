import type { Metadata } from 'next';
import './globals.css';
import { ServiceWorkerRegister } from '@/components/ServiceWorkerRegister';

export const metadata: Metadata = {
  title: 'Vida Mia',
  description: 'Para siempre',
  manifest: '/manifest.json',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" style={{ height: '100%', margin: 0, padding: 0, overflow: 'hidden' }}>
      <head>
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
        <meta name="apple-mobile-web-app-title" content="Vida Mia" />
        <meta name="theme-color" content="#000000" />
        <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
      </head>
      <body style={{ margin: 0, padding: 0, height: '100%', background: '#000000', color: '#f5f5f0', overflow: 'hidden', fontFamily: 'system-ui, -apple-system, sans-serif' }}>
        {children}
        <ServiceWorkerRegister />
      </body>
    </html>
  );
}
