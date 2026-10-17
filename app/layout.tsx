import type { Metadata, Viewport } from 'next';
import { Fraunces, Hanken_Grotesk } from 'next/font/google';
import './globals.css';

const displayFont = Fraunces({
  subsets: ['latin'],
  axes: ['SOFT', 'opsz'],
  variable: '--font-fraunces',
  display: 'swap',
});

const textFont = Hanken_Grotesk({
  subsets: ['latin'],
  variable: '--font-hanken',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Canopy Residences — terraced homes on Ropewalk Quay',
  description:
    'Canopy Residences is a fictional concept development: forty-two terraced homes under one timber canopy. A demo site with invented places and a form that sends nothing.',
  applicationName: 'Canopy Residences',
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  themeColor: '#e7e0d5',
};

/** Sets the motion preference before first paint so the intro never flashes. */
const motionPreferenceScript = `document.documentElement.dataset.motion=matchMedia('(prefers-reduced-motion: reduce)').matches?'reduced':'full';`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang='en'
      className={`${displayFont.variable} ${textFont.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: motionPreferenceScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
