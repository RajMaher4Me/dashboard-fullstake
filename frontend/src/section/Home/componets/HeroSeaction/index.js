"use client";

import Link from "next/link";
import { useSelector } from "react-redux";
import { selectToken } from "@/redux/slice/userSlice";

export default function HeroSeaction(){
  const token = useSelector(selectToken);
  const isLoggedIn = !!token;

  return  <> 
  <h1 className="text-5xl md:text-7xl font-bold text-white mb-4 animate-fade-in">
            Electronic Inventory
            <span className="block text-blue-400 mt-2">Management System</span>
          </h1>

          <p className="text-xl md:text-2xl text-gray-300 mb-12">
            Streamline your electronic product management with ease
          </p>

          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            {isLoggedIn ? (
              <Link
                href="/dashboard"
                className="
                  px-10 py-4 rounded-xl bg-green-500 hover:bg-green-600 
                  transition-all text-white font-semibold shadow-lg
                  hover:scale-105 transform duration-200 w-48
                "
              >
                Go to Dashboard
              </Link>
            ) : (
              <>
                <Link
                  href="/login"
                  className="
                    px-10 py-4 rounded-xl bg-blue-500 hover:bg-blue-600 
                    transition-all text-white font-semibold shadow-lg
                    hover:scale-105 transform duration-200 w-48
                  "
                >
                  Login
                </Link>
                <Link
                  href="/register"
                  className="
                    px-10 py-4 rounded-xl bg-white/10 backdrop-blur-lg border-2 border-white/30
                    hover:bg-white/20 transition-all text-white font-semibold shadow-lg
                    hover:scale-105 transform duration-200 w-48
                  "
                >
                  Register
                </Link>
              </>
            )}
          </div>
          </>
}