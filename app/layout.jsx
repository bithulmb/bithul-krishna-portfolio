import {Archivo, JetBrains_Mono, Public_Sans} from 'next/font/google';
import './globals.css';
import {profile} from '@/data/portfolio';
import {siteUrl} from './site-metadata';

const archivo = Archivo({subsets: ['latin'], axes: ['wdth'], variable: '--font-archivo', display: 'swap'});
const publicSans = Public_Sans({subsets: ['latin'], variable: '--font-public-sans', display: 'swap'});
const jetbrains = JetBrains_Mono({subsets: ['latin'], variable: '--font-jetbrains', display: 'swap'});

export const metadata = {
  metadataBase: siteUrl ? new URL(siteUrl) : undefined,
  title: `${profile.name} | Software Engineer`,
  applicationName: 'Bithul Krishna Portfolio',
  authors: [{name: profile.name}],
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#E8EDEA',
  colorScheme: 'light',
};

export default function RootLayout({children}) {
  return (
    <html lang="en" className={`${archivo.variable} ${publicSans.variable} ${jetbrains.variable}`}>
      <body>
        <a className="skip-link" href="#main">Skip to content</a>
        {children}
      </body>
    </html>
  );
}
