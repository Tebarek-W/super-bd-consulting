// app/layout.tsx
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';

const inter = Inter({ 
  subsets: ['latin'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Super-BD Consulting Engineering - Geotechnical & Materials Testing Laboratory',
  description: 'Leading geotechnical and material testing laboratory in Ethiopia providing precise, reliable testing services for construction, infrastructure, and engineering sectors.',
  keywords: 'geotechnical engineering, material testing, soil investigation, concrete testing, Ethiopia, Hawassa',
  authors: [{ name: 'Super-BD Consulting Engineering' }],
  creator: 'Super-BD Consulting Engineering',
  metadataBase: new URL('https://super-bd-engineering.com'),
  openGraph: {
    type: 'website',
    locale: 'en_ET',
    url: 'https://super-bd-engineering.com',
    title: 'Super-BD Consulting Engineering',
    description: 'Leading geotechnical and material testing laboratory in Ethiopia',
    siteName: 'Super-BD Consulting Engineering',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.className} antialiased`}>
        <div className="min-h-screen flex flex-col">
          <Navbar />
          <main className="flex-grow">
            {children}
          </main>
          <Footer />
        </div>
      </body>
    </html>
  );
}