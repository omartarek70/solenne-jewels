import { Italiana, Inter, JetBrains_Mono } from 'next/font/google';

export const displayFont = Italiana({ subsets: ['latin'], display: 'swap', variable: '--font-display', weight: ['400'] });
export const bodyFont = Inter({ subsets: ['latin'], display: 'swap', variable: '--font-body' });
export const monoFont = JetBrains_Mono({ subsets: ['latin'], display: 'swap', variable: '--font-mono', weight: ['400'] });
