"use client";
import { useState } from "react";
import CancelDoneModal from "../ConfirmDeleteModel";
import Button from "@/components/Button";
import ProductStatusBadge from "../ProductStatusBadge/ProductStatusBadge";

export default function ProductTable({ products, onEdit, onDelete }) {
    const [confirmDelete, setConfirmDelete] = useState(false);
    const [productToDelete, setProductToDelete] = useState(null);
  
  return (
    <section className="hidden md:block">
      <div className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/70">
        {confirmDelete && <CancelDoneModal
        onCancel={() => {
          setConfirmDelete(false);
          setProductToDelete(null);
        }}
        onConfirm={() => {
          onDelete(productToDelete);
          setConfirmDelete(false);
          setProductToDelete(null);
        }}
      />}
        <table className="min-w-full text-sm">
          <thead className="bg-slate-900/80">
            <tr>
              <th className="px-4 py-3 text-left font-medium text-slate-400">
                Product
              </th>
              <th className="px-4 py-3 text-left font-medium text-slate-400">
                Category
              </th>
              <th className="px-4 py-3 text-left font-medium text-slate-400">
                Price
              </th>
              <th className="px-4 py-3 text-left font-medium text-slate-400">
                Stock
              </th>
              <th className="px-4 py-3 text-left font-medium text-slate-400">
                Status
              </th>
              <th className="px-4 py-3 text-right font-medium text-slate-400">
                Actions
              </th>
            </tr>
          </thead>
          <tbody>
            {products?.length === 0 ? (
              <tr>
                <td
                  colSpan={6}
                  className="px-4 py-8 text-center text-slate-400"
                >
                  No products found.
                </td>
              </tr>
            ) : (
              products?.map((product) => (
                <tr
                  key={product._id || product.id}
                  className="border-t border-slate-800/80 hover:bg-slate-900/80 transition"
                >
                  <td className="px-4 py-3 font-medium text-slate-100">
                    {product.name}
                  </td>
                  <td className="px-4 py-3 text-slate-300">
                    {product.category}
                  </td>
                  <td className="px-4 py-3 text-slate-200">
                    ₹{product.price.toLocaleString("en-IN")}
                  </td>
                  <td className="px-4 py-3 text-slate-200">
                    {product.stock}
                  </td>
                  <td className="px-4 py-3">
                    <ProductStatusBadge status={product.status} />
                  </td>
                  <td className="px-4 py-3 text-right space-x-2">
                    <Button
                      variant="outline"
                      className="px-3 py-1.5 text-xs"
                      onClick={() => onEdit(product)}
                    >
                      Edit
                    </Button>
                    <Button
                      variant="danger"
                      className="px-3 py-1.5 text-xs"
                      onClick={() => {
                        setProductToDelete(product);
                        setConfirmDelete(true);
                      }}
                    >
                      Delete
                    </Button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}
