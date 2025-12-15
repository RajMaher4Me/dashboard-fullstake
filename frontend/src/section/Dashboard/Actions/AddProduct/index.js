  "use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {TextInput,Button, inputChange} from "@/components";
import {DashboardLayout} from "@/layout/index";
import { createProduct } from "@/redux/slice/productsSlice";
import { useDispatch } from "react-redux";
import { ErrorMessage } from "@/components";

export default function AddProduct() {
  const router = useRouter();
  const dispatch = useDispatch();

  const [formData, setFormData] = useState({
    name: "",
    category: "",
    price: "",
    stock: "",
    status: "In Stock",
    description: "",
  });

  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    const { name, category, price, stock } = formData;

    if (!name || !category || !price || !stock) {
      setError("Please fill all required fields.");
      return; 
    }

    const productData = {
      name: formData.name,
      category: formData.category,
      price: Number(formData.price),
      stock: Number(formData.stock),
      status: formData.status,
      description: formData.description,
    };
    
    dispatch(createProduct(productData)).then(() => {
      router.push("/dashboard");
    }); 
  };

  return (
    <DashboardLayout>

      <main className="max-w-4xl mx-auto px-4 py-6">
        <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5 md:p-6 shadow-lg shadow-black/30">
          {error && (
            <ErrorMessage error={error} />
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <TextInput
                label="Product Name *"
                name="name"
                placeholder="Enter product name"
                value={formData.name}
                onChange={inputChange(setFormData,setError)}
              />

              <TextInput
                label="Category *"
                name="category"
                placeholder="e.g. Smartphone, Laptop"
                value={formData.category}
                onChange={inputChange(setFormData,setError)}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <TextInput
                  label="Price (₹) *"
                  name="price"
                  type="number"
                  placeholder="0"
                  value={formData.price}
                  onChange={inputChange(setFormData,setError)}
                />
              </div>

              <div>
                <TextInput
                  label="Stock *"
                  name="stock"
                  type="number"
                  placeholder="0"
                  value={formData.stock}
                  onChange={inputChange(setFormData,setError)}
                />
              </div>

              <div>
                <label className="text-gray-300 text-sm mb-1 block">
                  Status
                </label>
                <select
                  name="status"
                  value={formData.status}
                  onChange={inputChange(setFormData,setError)}
                  className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent"
                >
                  <option value="In Stock">In Stock</option>
                  <option value="Low Stock">Low Stock</option>
                  <option value="Out of Stock">Out of Stock</option>
                </select>
              </div>
            </div>

            <div>
              <label className="text-gray-300 text-sm mb-1 block">
                Description
              </label>
              <textarea
                name="description"
                rows={4}
                placeholder="Add a short description about the product..."
                value={formData.description}
                onChange={inputChange(setFormData,setError)}
                className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white text-sm placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent resize-none"
              />
            </div>

            <div className="flex flex-col md:flex-row gap-3 justify-end">
              <Button
                type="button"
                variant="outline"
                className="w-full md:w-auto"
                onClick={() => router.back()}
              >
                Cancel
              </Button>
              <Button type="submit" className="w-full md:w-auto">
                Save Product
              </Button>
            </div>
          </form>
        </div>
      </main>
    </DashboardLayout>
  );
}