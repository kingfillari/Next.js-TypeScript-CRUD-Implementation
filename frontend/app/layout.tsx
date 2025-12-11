import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import Header from './components/Header';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'CRUD Dashboard | Next.js + TypeScript + MongoDB',
  description: 'Full-stack CRUD application with Next.js, TypeScript, Express, and MongoDB',
  keywords: ['CRUD', 'Next.js', 'TypeScript', 'MongoDB', 'Express', 'Full-stack'],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.className} bg-gray-50`}>
        <div className="min-h-screen flex flex-col">
          <Header />
          <main className="flex-1 container mx-auto px-4 py-8 max-w-7xl">
            {children}
          </main>
          <footer className="bg-white border-t">
            <div className="container mx-auto px-4 py-6 max-w-7xl">
              <div className="flex flex-col md:flex-row justify-between items-center">
                <div className="mb-4 md:mb-0">
                  <h3 className="text-lg font-semibold text-gray-800">CRUD Dashboard</h3>
                  <p className="text-gray-600 text-sm">
                    Full-stack application built with modern technologies
                  </p>
                </div>
                <div className="text-sm text-gray-500">
                  © {new Date().getFullYear()} Next.js + TypeScript + MongoDB
                </div>
              </div>
            </div>
          </footer>
        </div>
      </body>
    </html>
  );
}