import './globals.css';
import type { Metadata } from 'next';
import { Playfair_Display, Plus_Jakarta_Sans, Inter } from 'next/font/google';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ContactModal from '@/components/ContactModal';

const playfair = Playfair_Display({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-primary',
  display: 'swap'
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-subheading',
  display: 'swap'
});

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-content',
  display: 'swap'
});

export const metadata: Metadata = {
  title: 'HBZ — Contemporary Architecture, Spatial Design & Construction',
  description: 'HBZ is a contemporary architectural practice and turnkey construction studio across Calicut and Kannur, focused on spatial presence, mineral permanence, and enduring form.',
  keywords: ['HBZ Constructions', 'Architecture Studio', 'Calicut', 'Kannur', 'Turnkey House Construction', 'Spatial Design'],
  authors: [{ name: 'HBZ Constructions' }],
  openGraph: {
    title: 'HBZ — Architecture of Silence & Turnkey Construction',
    description: 'Contemporary architectural practice and residential turnkey construction across Calicut & Kannur.',
    type: 'website'
  }
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${playfair.variable} ${jakarta.variable} ${inter.variable}`}>
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
        <ContactModal />
      </body>
    </html>
  );
}
