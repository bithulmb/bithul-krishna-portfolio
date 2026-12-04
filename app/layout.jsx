import './globals.css';
import {profile} from '@/data/portfolio';
import {siteUrl} from './site-metadata';

export const metadata = {
  metadataBase: siteUrl ? new URL(siteUrl) : undefined,
  title: `${profile.name} | Software Engineer`,
  applicationName: 'Bithul Krishna Portfolio',
  authors: [{name: profile.name}],
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#0b0e12',
  colorScheme: 'dark',
};

export default function RootLayout({children}) {
  return (
    <html lang="en" className="dark">
      <body>
        <a className="skip-link" href="#main">Skip to content</a>
        {children}
      </body>
    </html>
  );
}
