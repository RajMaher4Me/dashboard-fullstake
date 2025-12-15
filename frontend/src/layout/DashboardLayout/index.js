import { StatsRow } from "@/section/Dashboard"; 
import { useSelector } from "react-redux";
import { useRouter } from "next/navigation";
import { DashboardHeader } from "@/section/Dashboard";

export default function DashboardLayout({ children }) {
  const products = useSelector((state) => state.products.items); 
  const router = useRouter();
  const handleAddProduct = () => {
  router.push(`/dashboard/addProduct`);
  };
  return (
    <div className="min-h-screen bg-slate-950 text-slate-50">
      <main className="max-w-6xl mx-auto px-4 py-6 space-y-6">
        <DashboardHeader handleAddProduct={handleAddProduct} />
        <StatsRow products={products} />
        {children}
      </main>
    </div>
  );    
}
