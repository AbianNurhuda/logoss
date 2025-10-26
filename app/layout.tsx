'use client';
import { useEffect } from 'react';
import 'bootstrap/dist/css/bootstrap.css';
import './globals.css';

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  useEffect(() => {
    // Load Bootstrap JavaScript setelah component mount
    require('bootstrap/dist/js/bootstrap.bundle.min.js');
  }, []);

  return (
    <html lang="en">
      <head>
        <title>Logos Coffee</title>
        <meta name="description" content="Best Coffee Shop in Town" />
      </head>
      <body>{children}</body>
    </html>
  );
}