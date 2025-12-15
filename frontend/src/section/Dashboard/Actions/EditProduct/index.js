"use client";

import {use, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {TextInput,Button , ErrorMessage , inputChange} from "@/components";
import {DashboardLayout} from "@/layout";
import { useSelector , useDispatch} from "react-redux";
import { updateProduct } from "@/redux/slice/productsSlice";

export default function EditProduct({ params }) {
  
  const initialProducts = useSelector((state) => state.products.items);
  const dispatch = useDispatch();
  const router = useRouter();
  const { id } =   use(params);

  const [formData, setFormData] = useState({
    name: "",
    category: "",
    price: "",
    stock: "",
    status: "In Stock",
    description: "",
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    const product = initialProducts.find(
      (p) => (p._id || p.id).toString() === id.toString()
    );

    if (!product) {
      setNotFound(true);
      setLoading(false);
      return;
    }

    setFormData({
      name: product.name,
      category: product.category,
      price: product.price,
      stock: product.stock,
      status: product.status,
      description: product.description || "",
    });

    setLoading(false);
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const { name, category, price, stock } = formData;

    if (!name || !category || !price || stock === "") {
      setError("Please fill all required fields.");
      return;
    }

    let updatedStatus = formData.status;
    const stockNum = Number(stock);
    if (stockNum === 0) {
      updatedStatus = "Out of Stock";
    } else if (stockNum <= 5) {
      updatedStatus = "Low Stock";
    } else {
      updatedStatus = "In Stock";
    }

    const productData = {
      id,
      ...formData,
      price: Number(formData.price),
      stock: stockNum,
      status: updatedStatus
    };
    
    dispatch(updateProduct(productData)).then(() => {
      router.push("/dashboard");
    }); 
  };

  if (loading) {
    return (
      <DashboardLayout>
        <div className="min-h-screen flex items-center justify-center bg-slate-950 text-slate-100">
          <p className="text-sm text-slate-400">Loading product...</p>
        </div>
      </DashboardLayout>
    );
  }

  if (notFound) {
    return (
      <DashboardLayout>
        <div className="min-h-screen flex items-center justify-center bg-slate-950 text-slate-100">
          <div className="text-center space-y-2">
            <p className="text-lg font-semibold">Product not found</p>
            <Button onClick={() => router.push("/dashboard")}>
              Go back to Dashboard
            </Button>
          </div>
        </div>
      </DashboardLayout>
    );
  }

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
                placeholder="Update product description..."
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
                Save Changes
              </Button>
            </div>
          </form>
        </div>
      </main>
    </DashboardLayout>
  );
}