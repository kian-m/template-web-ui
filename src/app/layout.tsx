import './globals.css';
import { Inter } from 'next/font/google';

const inter = Inter({ subsets: ['latin'] });

export const metadata = {
  title: 'Kacie Jewel Hill',
  description: 'Kacie Jewel Hill',
  openGraph: { images: '/og.jpg' },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
      <link rel="icon" href="/icon.png" type="image/png" />
    </html>
  );
}
