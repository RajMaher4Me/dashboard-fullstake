export default function StatsRow({ products }) {
  const total = products?.length;
  const inStock = products?.filter((p) => p?.stock > 0)?.length;
  const outOfStock = products?.filter((p) => p?.stock === 0)?.length;

  return (
    <section className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      <div className="rounded-2xl border border-slate-800 bg-slate-900/60 px-4 py-3">
        <p className="text-xs text-slate-400">Total Products</p>
        <p className="mt-1 text-2xl font-semibold">{total}</p>
      </div>

      <div className="rounded-2xl border border-slate-800 bg-slate-900/60 px-4 py-3">
        <p className="text-xs text-slate-400">In Stock</p>
        <p className="mt-1 text-2xl font-semibold">{inStock}</p>
      </div>

      <div className="rounded-2xl border border-slate-800 bg-slate-900/60 px-4 py-3">
        <p className="text-xs text-slate-400">Out of Stock</p>
        <p className="mt-1 text-2xl font-semibold">{outOfStock}</p>
      </div>
    </section>
  );
}
