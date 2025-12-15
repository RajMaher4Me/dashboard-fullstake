"use client";

import Link from "next/link";

export default function Footer() {
  return (
    <footer className="relative z-10 bg-gray-900/80 backdrop-blur-lg border-t border-white/10 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        
          <div>
            <h3 className="text-xl font-bold text-white mb-3">📦 ElectroTrackSystems</h3>
            <p className="text-sm text-gray-400">
              Manage your electronic products efficiently and securely.
            </p>
          </div>

          <div>
            <h4 className="text-lg font-semibold text-white mb-3">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/" className="hover:text-blue-400 transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/login" className="hover:text-blue-400 transition-colors">
                  Login
                </Link>
              </li>
              <li>
                <Link href="/register" className="hover:text-blue-400 transition-colors">
                  Register
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold text-white mb-3">Contact</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>📧 info@inventory.com</li>
              <li>📞 +1 (555) 123-4567</li>
              <li>📍 123 Tech Street, CA</li>
            </ul>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-white/10 text-center text-sm text-gray-400">
          <p>&copy; 2024 Electronic Inventory System. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
