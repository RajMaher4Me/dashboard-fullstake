export const metadata = {
  title: "Login | Electronic Inventory System",
  description: "Sign in to access your inventory management dashboard and manage your electronic products.",
  robots: "noindex, nofollow",
  alternates: {
    canonical: "https://ElectroTrackSystems.com/login",
  },
};

import { Suspense } from "react";
import { Login } from "@/section";
import { ErrorBoundary, LoadingSpinner } from "@/components";

export default function LoginPage() {
  return (
    <ErrorBoundary>
      <Suspense fallback={<div className="min-h-screen flex items-center justify-center bg-gray-900"><LoadingSpinner size="lg" /></div>}>
        <Login />
      </Suspense>
    </ErrorBoundary>
  );
}
