import type { Metadata } from 'next';
import { Instrument_Sans, Red_Hat_Text } from 'next/font/google';
import './globals.css';

const instrumentSans = Instrument_Sans({ subsets: ['latin'], weight: ['600', '700'], variable: '--font-instrument-sans', display: 'swap' });
const redHatText = Red_Hat_Text({ subsets: ['latin'], weight: ['400', '500', '600'], variable: '--font-red-hat-text', display: 'swap' });

export const metadata: Metadata = { title: 'Skill Republic — Book City International', description: 'Discover opportunities to learn a skill or hire a skilled professional.' };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body className={`${instrumentSans.variable} ${redHatText.variable}`}>{children}</body></html>;
}
