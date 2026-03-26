import type { AppProps } from 'next/app';
import Navbar from '@/components/Navbar';
import '@/styles/globals.css';

export default function App({ Component, pageProps }: AppProps) {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-gray-50">
        <Component {...pageProps} />
      </main>
      <footer className="bg-gray-800 text-white py-8 mt-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="font-bold text-lg mb-3">PataNyumba</h3>
              <p className="text-gray-300 text-sm">
                The easiest way to find and rent houses
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-3">For Buyers</h4>
              <ul className="text-gray-300 text-sm space-y-1">
                <li>Browse Properties</li>
                <li>Message Landlords</li>
                <li>Schedule Viewings</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-3">For Landlords</h4>
              <ul className="text-gray-300 text-sm space-y-1">
                <li>Post Properties</li>
                <li>Manage Listings</li>
                <li>Chat with Buyers</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-3">Contact</h4>
              <p className="text-gray-300 text-sm">
                support@patanyumba.com<br />
                +254 (0) 700-000-000
              </p>
            </div>
          </div>
          <div className="border-t border-gray-700 pt-8 flex justify-between">
            <p className="text-gray-400 text-sm">
              © 2026 PataNyumba. All rights reserved.
            </p>
            <div className="flex gap-4 text-gray-400 text-sm">
              <a href="#" className="hover:text-white">Privacy</a>
              <a href="#" className="hover:text-white">Terms</a>
              <a href="#" className="hover:text-white">Contact</a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
