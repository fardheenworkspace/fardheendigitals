import type { Metadata } from 'next';
import {
  Cormorant_Garamond,
  DM_Sans,
  Playfair_Display,
  Lato,
  Libre_Baskerville,
  Nunito,
} from 'next/font/google';
import './globals.css';

const cormorant = Cormorant_Garamond({
  variable: '--font-cormorant',
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
});

const dmSans = DM_Sans({
  variable: '--font-dm-sans',
  subsets: ['latin'],
});

const playfair = Playfair_Display({
  variable: '--font-playfair',
  subsets: ['latin'],
});

const lato = Lato({
  variable: '--font-lato',
  subsets: ['latin'],
  weight: ['400', '700'],
});

const libreBaskerville = Libre_Baskerville({
  variable: '--font-libre',
  subsets: ['latin'],
  weight: ['400', '700'],
});

const nunito = Nunito({
  variable: '--font-nunito',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: 'fardheendigitals — Digital Invitation Platform',
  description: 'Create beautiful digital invitations for weddings, birthdays, engagements, and more.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${dmSans.variable} ${playfair.variable} ${lato.variable} ${libreBaskerville.variable} ${nunito.variable}`}
    >
      <body className="antialiased">{children}</body>
    </html>
  );
}
