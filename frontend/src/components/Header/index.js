"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { removeToken, selectToken, selectUser } from "@/redux/slice/userSlice";
import { useRouter } from "next/navigation";

export default function Header() {
  const token = useSelector(selectToken);
  const user = useSelector(selectUser);
  const dispatch = useDispatch();
  const router = useRouter();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleLogout = () => {
    dispatch(removeToken());
    router.push('/login');
    setIsMobileMenuOpen(false);
  };

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [router]);

  useEffect(() => {
    const handleClickOutside = () => setIsMobileMenuOpen(false);
    if (isMobileMenuOpen) {
      document.addEventListener('click', handleClickOutside);
      return () => document.removeEventListener('click', handleClickOutside);
    }
  }, [isMobileMenuOpen]);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-slate-900/95 backdrop-blur-xl border-b border-slate-700/50 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="border-b border-slate-700 flex justify-center items-center gap-2">
                    <p className="text-sm text-slate-400">Welcome back!</p>
                    <p className="font-medium text-white">{user?.name || 'User'}</p>
                  </div>

          <nav className="hidden md:flex items-center gap-6">
            {token ? (
              <>
                <div className="flex items-center gap-4">
                  <span className="text-sm text-slate-300">Welcome, {user?.name || 'User'}</span>
                  <Link 
                    href="/dashboard" 
                    className="text-slate-300 hover:text-white transition-colors font-medium"
                  >
                    Dashboard
                  </Link>
                  
                  <button
                    onClick={handleLogout}
                    className="px-4 py-2 rounded-lg bg-red-500 hover:bg-red-600 text-white font-medium transition-all text-sm"
                  >
                    Logout
                  </button>
                </div>
              </>
            ) : (
              <>
                <Link href="/login" className="text-slate-300 hover:text-white transition-colors font-medium">
                  Login
                </Link>
                <Link
                  href="/register"
                  className="px-6 py-2 rounded-lg bg-blue-500 hover:bg-blue-600 text-white font-medium transition-all"
                >
                  Register
                </Link>
              </>
            )}
          </nav>

          <button
            onClick={(e) => {
              e.stopPropagation();
              setIsMobileMenuOpen(!isMobileMenuOpen);
            }}
            className="md:hidden p-2 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isMobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {isMobileMenuOpen && (
          <div className="md:hidden absolute top-full left-0 right-0 bg-slate-900/98 backdrop-blur-xl border-b border-slate-700/50 shadow-xl">
            <div className="px-4 py-4 space-y-3">
              {token ? (
                <>
                  <Link 
                    href="/dashboard" 
                    className="block py-3 px-4 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800 transition-colors font-medium"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    📊 Dashboard
                  </Link>
                  <Link 
                    href="/dashboard/addProduct" 
                    className="block py-3 px-4 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800 transition-colors font-medium"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    ➕ Add Product
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="w-full text-left py-3 px-4 rounded-lg text-red-400 hover:text-red-300 hover:bg-red-500/10 transition-colors font-medium"
                  >
                    🚪 Logout
                  </button>
                </>
              ) : (
                <>
                  <Link 
                    href="/login" 
                    className="block py-3 px-4 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800 transition-colors font-medium"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    🔑 Login
                  </Link>
                  <Link
                    href="/register"
                    className="block py-3 px-4 rounded-lg bg-blue-500 hover:bg-blue-600 text-white font-medium transition-all text-center"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    ✨ Register
                  </Link>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
