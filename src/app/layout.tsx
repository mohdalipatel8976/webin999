import type { Metadata, Viewport } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import Link from 'next/link';
import Script from 'next/script';
import { GoogleAnalytics } from '@next/third-parties/google';
import Header from '@/components/Header';
const inter = Inter({ subsets: ['latin'], display: 'swap' });

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  title: {
    default: 'IN999 - Register Now & Get ₹500 Sign Up Bonus',
    template: '%s | IN999 Game Official Website'
  },
  description: 'IN999 Game Official Website by 91 Club. Login or Register Now & Get Sign Up Bonus Up To Rs.500. Download IN 999 Lottery Club App Now.',
  keywords: ['in999', 'in999 login', 'in999 register', 'in999 download', 'in999 app', 'in999 game', 'in999 bonus', 'in999 sign up bonus', '91 club', 'in999 lottery', 'in999 club', 'make money online', 'color prediction game', '91club', 'TC lottery'],
  metadataBase: new URL('https://webin999.app'),
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/favicon.svg', type: 'image/svg+xml' },
      { url: '/favicon-96x96.png', sizes: '96x96', type: 'image/png' },
    ],
    apple: '/apple-touch-icon.png',
  },
  openGraph: {
    title: 'IN999 - Register Now & Get ₹500 Sign Up Bonus',
    description: 'IN999 Game Official Website by 91 Club. Login or Register Now & Get Sign Up Bonus Up To Rs.500. Download IN 999 Lottery Club App Now.',
    images: ['/og-in999-2026.webp'],
    type: 'website',
    locale: 'en_US',
    siteName: 'IN999',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'IN999 - Register Now & Get ₹500 Sign Up Bonus',
    description: 'IN999 Game Official Website by 91 Club. Login or Register Now & Get Sign Up Bonus Up To Rs.500. Download IN 999 Lottery Club App Now.',
  },
  // verification: {
  //   google: 'REPLACE_WITH_REAL_GSC_CODE',
  // },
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
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="overflow-x-hidden">
      <body className={`${inter.className} min-h-screen flex flex-col antialiased bg-white text-gray-900 overflow-x-hidden`}>
        
        {/* Google Analytics - Track overall traffic and conversions safely */}
        <GoogleAnalytics gaId="G-43TB16XJQ2" />

        {/* Microsoft Clarity - Track user clicks, heatmaps, and session recordings */}
        <Script id="microsoft-clarity" strategy="lazyOnload">
          {`
            (function(c,l,a,r,i,t,y){
                c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
                t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
                y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
            })(window, document, "clarity", "script", "vvprhuk51z");
          `}
        </Script>

        {/* Telegram Top Bar */}
        <div className="bg-blue-700 text-white py-2 text-center text-sm font-medium">
          <a href="https://t.me/+0iFBQ9ADJPgyMjU1" target="_blank" rel="noopener noreferrer" className="hover:underline flex items-center justify-center gap-2">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.627 0-12 5.373-12 12s5.373 12 12 12 12-5.373 12-12-5.373-12-12-12zm5.894 8.221l-1.97 9.28c-.145.658-.537.818-1.084.508l-3-2.21-1.446 1.394c-.14.18-.357.295-.6.295-.002 0-.003 0-.005 0l.213-3.054 5.56-5.022c.24-.213-.054-.334-.373-.121l-6.869 4.326-2.962-.924c-.64-.203-.658-.64.135-.954l11.566-4.458c.538-.196 1.006.128.832.94z" /></svg>
            Join Our Official Telegram Channel for Updates and Signals
          </a>
        </div>
        <Header />

        <main className="flex-grow w-full max-w-4xl mx-auto px-4 py-8">
          {children}
        </main>

        <footer className="border-t border-gray-300 py-12 mt-16 bg-gray-50">
          <div className="container mx-auto px-4 max-w-4xl text-sm text-gray-700">
            {/* Main Footer Links */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 mb-10">
              <div>
                <h3 className="font-semibold text-gray-800 mb-3 text-sm uppercase tracking-wide">In999</h3>
                <ul className="space-y-2">
                  <li><Link href="/" className="hover:text-gray-900 transition-colors">In999 Official</Link></li>
                  <li><Link href="/in999-login" className="hover:text-gray-900 transition-colors">In999 Login</Link></li>
                  <li><Link href="/in999-download" className="hover:text-gray-900 transition-colors">In999 Download</Link></li>
                  <li><Link href="/in999-invite-code-withdrawal-support" className="hover:text-gray-900 transition-colors">In999 Register</Link></li>
                  <li><Link href="/in999-bonus" className="hover:text-gray-900 transition-colors">In999 Bonus &amp; Rewards</Link></li>
                  <li><Link href="/in999-review" className="hover:text-gray-900 transition-colors">In999 Review</Link></li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold text-gray-800 mb-3 text-sm uppercase tracking-wide">In999 Games</h3>
                <ul className="space-y-2">
                  <li><Link href="/color-prediction-games-india" className="hover:text-gray-900 transition-colors">In999 Color Prediction</Link></li>
                  <li><Link href="/win-go-k3-5d-lottery-guide" className="hover:text-gray-900 transition-colors">In999 Win Go &amp; K3</Link></li>
                  <li><Link href="/trx-hash-game-guide" className="hover:text-gray-900 transition-colors">In999 TRX Hash</Link></li>
                  <li><Link href="/best-alternatives-91club-tiranga-daman" className="hover:text-gray-900 transition-colors">91 Club &amp; Alternatives</Link></li>
                  <li><Link href="/top-10-tc-lottery-91-club-alternatives" className="hover:text-gray-900 transition-colors">Top 10 TC Lottery Alternatives</Link></li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold text-gray-800 mb-3 text-sm uppercase tracking-wide">Info & Legal</h3>
                <ul className="space-y-2">
                  <li><Link href="/about" className="hover:text-gray-900 transition-colors">About In999 Guide</Link></li>
                  <li><Link href="/what-is-in999" className="hover:text-gray-900 transition-colors">What is In999?</Link></li>
                  <li><Link href="/in999-customer-support" className="hover:text-gray-900 transition-colors">In999 Customer Support</Link></li>
                  <li><Link href="/help" className="hover:text-gray-900 transition-colors">In999 Help Center</Link></li>
                  <li><Link href="/privacy-policy" className="hover:text-gray-900 transition-colors">Privacy Policy</Link></li>
                  <li><Link href="/terms-and-conditions" className="hover:text-gray-900 transition-colors">Terms & Conditions</Link></li>
                  <li><Link href="/disclaimer" className="hover:text-gray-900 transition-colors">Disclaimer</Link></li>
                  <li><Link href="/blog" className="hover:text-gray-900 transition-colors">Latest Blogs</Link></li>
                  <li><a href="https://t.me/+0iFBQ9ADJPgyMjU1" target="_blank" rel="noopener noreferrer" className="hover:text-gray-900 transition-colors">In999 Telegram</a></li>
                  <li><Link href="/contact-us" className="hover:text-gray-900 transition-colors">Contact Us</Link></li>
                </ul>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex justify-center space-x-6 mb-6 pt-6 border-t border-gray-300">
              <a href="https://www.instagram.com/riyanshi_7027" target="_blank" rel="noopener noreferrer" className="text-gray-700 hover:text-pink-600 transition-colors" aria-label="Instagram">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" /></svg>
              </a>
              <a href="https://x.com/iRidhiDogra" target="_blank" rel="noopener noreferrer" className="text-gray-700 hover:text-blue-700 transition-colors" aria-label="X (Twitter)">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z" /></svg>
              </a>
              <a href="https://www.facebook.com/riddhikumarRK" target="_blank" rel="noopener noreferrer" className="text-gray-700 hover:text-blue-700 transition-colors" aria-label="Facebook">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.469h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.469h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" /></svg>
              </a>
              <a href="https://t.me/+0iFBQ9ADJPgyMjU1" target="_blank" rel="noopener noreferrer" className="text-gray-700 hover:text-blue-700 transition-colors" aria-label="Telegram">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.627 0-12 5.373-12 12s5.373 12 12 12 12-5.373 12-12-5.373-12-12-12zm5.894 8.221l-1.97 9.28c-.145.658-.537.818-1.084.508l-3-2.21-1.446 1.394c-.14.18-.357.295-.6.295-.002 0-.003 0-.005 0l.213-3.054 5.56-5.022c.24-.213-.054-.334-.373-.121l-6.869 4.326-2.962-.924c-.64-.203-.658-.64.135-.954l11.566-4.458c.538-.196 1.006.128.832.94z" /></svg>
              </a>
            </div>

            <div className="text-center">
              <p className="mb-2 text-gray-600">© {new Date().getFullYear()} In999. Official In999 Guide for players worldwide.</p>
              <p className="text-sm text-gray-700">In999 | In999 Login | In999 Download | In999 Register | In999 Bonus | Global Platform</p>
            </div>
          </div>
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify({
                '@context': 'https://schema.org',
                '@type': 'Organization',
                name: 'In999',
                alternateName: ['In999 App', 'In999 Global', 'In999 Official'],
                url: 'https://webin999.app',
                description: 'In999 official guide - In999 download, In999 login, In999 register for worldwide users'
              })
            }}
          />
        </footer>
      </body>
    </html>
  );
}
