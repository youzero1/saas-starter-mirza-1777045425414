import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Computer Products Directory',
  description: 'Browse and search computer product listings. Find the best deals on computers, laptops, and more.',
  keywords: 'computers, laptops, desktops, PC, directory, listings',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}
