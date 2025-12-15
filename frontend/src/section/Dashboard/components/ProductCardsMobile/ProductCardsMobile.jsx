"use client";
import {Button} from "@/components/index";
import ProductStatusBadge from "../ProductStatusBadge/ProductStatusBadge";
import { useState } from "react";
import CancelDoneModal from "../ConfirmDeleteModel";

export default function ProductCardsMobile({ products, onEdit, onDelete }) {
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [productToDelete, setProductToDelete] = useState(null);
  
  return (
    <section className="grid gap-4 md:hidden">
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
      {products?.length === 0 ? (
        <p className="text-center text-slate-400 text-sm">
          No products found.
        </p>
      ) : (
        products?.map((product) => (
          <div
            key={product._id || product.id}
            className="rounded-2xl border border-slate-800 bg-slate-900/70 p-4 space-y-2"
          >
            <div className="flex justify-between items-start gap-2">
              <div>
                <p className="font-semibold text-slate-50">{product.name}</p>
                <p className="text-xs text-slate-400">{product.category}</p>
              </div>
              <ProductStatusBadge status={product.status} />
            </div>

            <div className="flex justify-between items-center text-xs text-slate-300">
              <span>Price</span>
              <span className="font-medium">
                ₹{product.price.toLocaleString("en-IN")}
              </span>
            </div>

            <div className="flex justify-between items-center text-xs text-slate-300">
              <span>Stock</span>
              <span className="font-medium">{product.stock}</span>
            </div>
            

            <div className="flex justify-end gap-2 pt-2">
              <Button
                variant="outline"
                className="px-3 py-1.5 text-[11px]"
                onClick={() => onEdit(product)}
              >
                Edit
              </Button>
              <Button
                variant="danger"
                className="px-3 py-1.5 text-[11px]"
                onClick={() => {
                  setProductToDelete(product);
                  setConfirmDelete(true);
                }}
              >
                Delete
              </Button>
            </div>
          </div>
        ))
      )}
    </section>
  );
}
