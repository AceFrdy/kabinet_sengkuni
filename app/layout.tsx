import './globals.css';
import type { Metadata } from 'next';
import { Inter, Cinzel, Cormorant_Garamond, Noto_Sans_Javanese } from 'next/font/google';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});
const cinzel = Cinzel({
  subsets: ['latin'],
  variable: '--font-cinzel',
  weight: ['400', '500', '600', '700', '800', '900'],
  display: 'swap',
});
const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  variable: '--font-cormorant',
  weight: ['300', '400', '500', '600', '700'],
  display: 'swap',
});
const javanese = Noto_Sans_Javanese({
  subsets: ['javanese'],
  variable: '--font-javanese',
  weight: ['400', '500', '600', '700'],
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://kabinetsengkuni.com'),
  title: 'Kabinet Sengkuni — Di Balik Setiap Keputusan',
  description:
    'Karya kritik sosial fiktif bergaya wayang Jawa modern. Menjelajahi intrik, manipulasi, dan permainan kekuasaan melalui arsip rahasia kerajaan.',
  keywords: [
    'Sengkuni',
    'kabinet',
    'politik satir',
    'kritik sosial',
    'wayang',
    'Mahabharata',
    'fiksi politik',
  ],
  alternates: {
    canonical: '/',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: '/Logo.png',
    shortcut: '/Logo.png',
    apple: '/Logo.png',
  },
  openGraph: {
    title: 'Kabinet Sengkuni',
    description: 'Di balik setiap keputusan, selalu ada tangan yang tak terlihat.',
    type: 'website',
    images: ['/Logo.png'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Kabinet Sengkuni — Di Balik Setiap Keputusan',
    description: 'Di balik setiap keputusan, selalu ada tangan yang tak terlihat.',
    images: ['/Logo.png'],
  },
};


export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="icon" href="/Logo.png" type="image/png" />
        <link rel="apple-touch-icon" href="/Logo.png" />
      </head>
      <body
        className={`${inter.variable} ${cinzel.variable} ${cormorant.variable} ${javanese.variable} font-body antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
