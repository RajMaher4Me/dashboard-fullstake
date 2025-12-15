export const metadata = {
  title: "Dashboard | Inventory Management",
  description: "View and manage your product inventory. Search, filter, and track stock levels in real-time.",
  keywords: ["dashboard", "inventory", "product list", "stock managestment"],
  alternates: {
    canonical: "https://ElectroTrackSystems.com/dashboard",
  },
};

  import { Suspense } from "react";
import { Dashboard } from "@/section";
import { ErrorBoundary, LoadingSpinner } from "@/components";

export default function DashboardPage() {
  return (
    <ErrorBoundary>
      <Suspense fallback={<div className="min-h-screen flex items-center justify-center bg-gray-900"><LoadingSpinner size="lg" /></div>}>
        <Dashboard />
      </Suspense>
    </ErrorBoundary>
  );
}