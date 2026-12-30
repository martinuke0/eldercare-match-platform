import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'ElderCare Match | Find Reliable Home Aides',
  description: 'Connect seniors and families with local home health aides in high-demand areas.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-gray-50">{children}</body>
    </html>
  );
}
