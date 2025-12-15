import { Button } from "@/components";

export default function DashboardHeader({ handleAddProduct }) {
  return (
    <header className="border-b border-slate-800 bg-slate-950/80 backdrop-blur top-0 z-20 mt-10">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between gap-4">
          <div>
            <h1 className="text-xl md:text-2xl font-semibold tracking-tight">
              Product Dashboard
            </h1>
            <p className="text-xs md:text-sm text-slate-400">
              Manage your product inventory in one place.
            </p>
          </div>

          <Button onClick={handleAddProduct}>
            + Add Product
          </Button>
        </div>
      </header>
  );    
}
