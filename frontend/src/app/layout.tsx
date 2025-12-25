import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'NestJS + Next.js App',
  description: 'Production-ready full-stack application',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
