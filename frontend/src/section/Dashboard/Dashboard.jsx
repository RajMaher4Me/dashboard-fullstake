"use client";

import { useState, useEffect } from "react";
import {DashboardLayout} from "@/layout/index.js";
import { ProductCardsMobile, ProductTable } from "./components";
import { useRouter } from "next/navigation";
import { useSelector,useDispatch} from "react-redux";
import { deleteProduct, fetchProducts } from "@/redux/slice/productsSlice";

export default function Dashbooard() {
  const products = useSelector((state) => state.products.items);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [categoryFilter, setCategoryFilter] = useState("All Categories");
  const [showCategoryDropdown, setShowCategoryDropdown] = useState(false);
  const [showStatusDropdown, setShowStatusDropdown] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  const categories = [...new Set(products.map(p => p.category))];

  useEffect(() => {
    const handleClickOutside = () => {
      setShowCategoryDropdown(false);
      setShowStatusDropdown(false);
    };
    if (showCategoryDropdown || showStatusDropdown) {
      document.addEventListener('click', handleClickOutside);
      return () => document.removeEventListener('click', handleClickOutside);
    }
  }, [showCategoryDropdown, showStatusDropdown]);
const router = useRouter();
const dispatch = useDispatch();

  const handleEditProduct = (product) => {
    const productId = product._id || product.id;
    router.push(`/dashboard/editProduct/${productId}`);
  };

  const onDelate = (product) => {
    const productId = product._id || product.id;
    dispatch(deleteProduct(productId));  
  };

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  const productsLoading = useSelector((state) => state.products.loading);
  const productsError = useSelector((state) => state.products.error);

  const filteredProducts = products.filter((p) => {
    const matchesSearch = p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.category.toLowerCase().includes(search.toLowerCase());
    
    const matchesCategory = categoryFilter === "All Categories" || p.category === categoryFilter;
    
    let matchesStatus = true;
    if (filter === "In Stock") matchesStatus = p.status === "In Stock";
    if (filter === "Low Stock") matchesStatus = p.status === "Low Stock";
    if (filter === "Out of Stock") matchesStatus = p.status === "Out of Stock";
    
    return matchesSearch && matchesCategory && matchesStatus;
  });

  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const paginatedProducts = filteredProducts.slice(startIndex, endIndex);

  useEffect(() => {
    setCurrentPage(1);
  }, [search, filter, categoryFilter]);

  return (
    <DashboardLayout>
        <section className="py-5 flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between">
          <div className="flex-1">
            <div className="relative">
              <input
                type="text"
                placeholder="Search by name or category..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full rounded-xl bg-slate-900/70 border border-slate-800 px-4 py-2.5 text-sm placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
              <span className="absolute right-3 top-2.5 text-xs text-slate-500">
                {filteredProducts.length} items
              </span>
            </div>
          </div>

          <div className="flex gap-2">
            <div className="relative">
              <button
                onClick={() => setShowCategoryDropdown(!showCategoryDropdown)}
                className="rounded-xl border border-slate-700 bg-slate-900/70 px-3 py-2 text-xs md:text-sm text-slate-200 hover:bg-slate-800 transition flex items-center gap-1"
              >
                {categoryFilter}
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              
              {showCategoryDropdown && (
                <div className="absolute top-full left-0 mt-1 bg-slate-900 border border-slate-700 rounded-xl shadow-lg z-10 min-w-[150px]">
                  <button
                    onClick={() => {
                      setCategoryFilter("All Categories");
                      setShowCategoryDropdown(false);
                    }}
                    className="w-full text-left px-3 py-2 text-xs md:text-sm text-slate-200 hover:bg-slate-800 first:rounded-t-xl"
                  >
                    All Categories
                  </button>
                  {categories?.map((category) => (
                    <button
                      key={category}
                      onClick={() => {
                        setCategoryFilter(category);
                        setShowCategoryDropdown(false);
                      }}
                      className="w-full text-left px-3 py-2 text-xs md:text-sm text-slate-200 hover:bg-slate-800 last:rounded-b-xl"
                    >
                      {category}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="md:hidden relative">
              <button
                onClick={() => setShowStatusDropdown(!showStatusDropdown)}
                className="rounded-xl border border-slate-700 bg-slate-900/70 px-3 py-2 text-xs text-slate-200 hover:bg-slate-800 transition flex items-center gap-1"
              >
                {filter}
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              
              {showStatusDropdown && (
                <div className="absolute top-full left-0 mt-1 bg-slate-900 border border-slate-700 rounded-xl shadow-lg z-10 min-w-[120px]">
                  <button
                    onClick={() => {
                      setFilter("All");
                      setShowStatusDropdown(false);
                    }}
                    className="w-full text-left px-3 py-2 text-xs text-slate-200 hover:bg-slate-800 first:rounded-t-xl"
                  >
                    All
                  </button>
                  <button
                    onClick={() => {
                      setFilter("In Stock");
                      setShowStatusDropdown(false);
                    }}
                    className="w-full text-left px-3 py-2 text-xs text-slate-200 hover:bg-slate-800"
                  >
                    In Stock
                  </button>
                  <button
                    onClick={() => {
                      setFilter("Low Stock");
                      setShowStatusDropdown(false);
                    }}
                    className="w-full text-left px-3 py-2 text-xs text-slate-200 hover:bg-slate-800"
                  >
                    Low Stock
                  </button>
                  <button
                    onClick={() => {
                      setFilter("Out of Stock");
                      setShowStatusDropdown(false);
                    }}
                    className="w-full text-left px-3 py-2 text-xs text-slate-200 hover:bg-slate-800 last:rounded-b-xl"
                  >
                    Out of Stock
                  </button>
                </div>
              )}
            </div>

            <div className="hidden md:flex gap-2">
              <button 
                onClick={() => setFilter("All")}
                className={`rounded-xl border px-3 py-2 text-sm transition ${
                  filter === "All" 
                    ? "border-blue-500 bg-blue-500/20 text-blue-400" 
                    : "border-slate-700 bg-slate-900/70 text-slate-200 hover:bg-slate-800"
                }`}
              >
                All
              </button>
              <button 
                onClick={() => setFilter("In Stock")}
                className={`rounded-xl border px-3 py-2 text-sm transition ${
                  filter === "In Stock" 
                    ? "border-green-500 bg-green-500/20 text-green-400" 
                    : "border-slate-700 bg-slate-900/70 text-slate-200 hover:bg-slate-800"
                }`}
              >
                In Stock
              </button>
              <button 
                onClick={() => setFilter("Low Stock")}
                className={`rounded-xl border px-3 py-2 text-sm transition ${
                  filter === "Low Stock" 
                    ? "border-yellow-500 bg-yellow-500/20 text-yellow-400" 
                    : "border-slate-700 bg-slate-900/70 text-slate-200 hover:bg-slate-800"
                }`}
              >
                Low Stock
              </button>
              <button 
                onClick={() => setFilter("Out of Stock")}
                className={`rounded-xl border px-3 py-2 text-sm transition ${
                  filter === "Out of Stock" 
                    ? "border-red-500 bg-red-500/20 text-red-400" 
                    : "border-slate-700 bg-slate-900/70 text-slate-200 hover:bg-slate-800"
                }`}
              >
                Out of Stock
              </button>
            </div>
          </div>
        </section>

        <ProductTable
          products={paginatedProducts}
          onEdit={handleEditProduct}
          onDelete={onDelate}
        />

        <ProductCardsMobile
          products={paginatedProducts}
          onEdit={handleEditProduct}
          onDelete={onDelate}
        />

        {totalPages > 1 && (
          <div className="flex items-center justify-between mt-6 px-4">
            <div className="hidden md:block text-sm text-slate-400">
              Showing {startIndex + 1}-{Math.min(endIndex, filteredProducts.length)} of {filteredProducts.length} products
            </div>
            
            <div className="flex items-center gap-2 mx-auto md:mx-0">
              <button
                onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                disabled={currentPage === 1}
                className="px-3 py-2 rounded-lg bg-slate-800 text-slate-300 hover:bg-slate-700 disabled:opacity-50 disabled:cursor-not-allowed transition"
              >
                Previous
              </button>
              
              <div className="hidden md:flex gap-1">
                {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
                  <button
                    key={page}
                    onClick={() => setCurrentPage(page)}
                    className={`px-3 py-2 rounded-lg transition ${
                      currentPage === page
                        ? "bg-blue-500 text-white"
                        : "bg-slate-800 text-slate-300 hover:bg-slate-700"
                    }`}
                  >
                    {page}
                  </button>
                ))}
              </div>
              
              <button
                onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                disabled={currentPage === totalPages}
                className="px-3 py-2 rounded-lg bg-slate-800 text-slate-300 hover:bg-slate-700 disabled:opacity-50 disabled:cursor-not-allowed transition"
              >
                Next
              </button>
            </div>
          </div>
        )}
     
    </DashboardLayout>
  );
}
