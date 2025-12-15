export const metadata = {
  title: "Electronic Inventory Management System",
  description: "Manage and track electronic products with ease using our advanced inventory management system.",
  keywords: ["inventory", "electronics", "product management", "dashboard", "inventory system"],
};

import { Suspense } from "react";
import { Home } from "@/section";
import { ErrorBoundary, LoadingSpinner } from "@/components";

export default function HomePage() {
  return (
    <ErrorBoundary>
      <Suspense fallback={<div className="min-h-screen flex items-center justify-center bg-gray-900"><LoadingSpinner size="lg" /></div>}>
        <Home />
      </Suspense>
    </ErrorBoundary>
  );
}