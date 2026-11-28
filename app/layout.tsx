import type { Metadata, Viewport } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'QuickShare — Send files. Skip the fuss.',
  description:
    'Share a file with a link or QR code. No account required.',
  keywords: [
    'file sharing',
    'quick share',
    'send large files',
    'qr code transfer',
    'private file transfer',
    'browser file compressor',
  ],
  openGraph: {
    title: 'QuickShare — Send files. Skip the fuss.',
    description:
      'Share a file with a link or QR code. No account required.',
    url: 'https://quickshare.app',
    siteName: 'QuickShare',
    locale: 'en_US',
    type: 'website',
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}
