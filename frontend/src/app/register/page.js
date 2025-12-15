export const metadata = {
  title: "Register | Electronic Inventory System",
  description: "Create an account to start managing your electronic product inventory efficiently.",
  robots: "noindex, nofollow",
  alternates: {
    canonical: "https://ElectroTrackSystems.com/register",
  },
};

import { Suspense } from "react";
import { Register } from "@/section";
import { ErrorBoundary, LoadingSpinner } from "@/components";

export default function RegisterPage() {
  return (
    <ErrorBoundary>
      <Suspense fallback={<div className="min-h-screen flex items-center justify-center bg-gray-900"><LoadingSpinner size="lg" /></div>}>
        <Register />
      </Suspense>
    </ErrorBoundary>
  );
}
  