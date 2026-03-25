import type { Metadata } from 'next';
import { Chakra_Petch, Share_Tech_Mono } from 'next/font/google';
import './globals.css';

const chakraPetch = Chakra_Petch({
  weight: ['300', '400', '500', '600', '700'],
  subsets: ['latin'],
  variable: '--font-sans',
});

const shareTechMono = Share_Tech_Mono({
  weight: ['400'],
  subsets: ['latin'],
  variable: '--font-mono',
});

export const metadata: Metadata = {
  title: 'TVA ENCYCLOPEDIA // SACRED TIMELINE',
  description: 'Time Variance Authority Official Database',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${chakraPetch.variable} ${shareTechMono.variable}`}>
      <body className="antialiased min-h-screen bg-tva-dark text-tva-text selection:bg-tva-amber selection:text-tva-dark" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
