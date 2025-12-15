export default function ProductStatusBadge({ status }) {
  const base =
    "inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium border";

  const styles =
    status === "In Stock"
      ? "bg-emerald-500/15 text-emerald-300 border-emerald-500/40"
      : status === "Low Stock"
      ? "bg-amber-500/15 text-amber-300 border-amber-500/40"
      : "bg-rose-500/15 text-rose-300 border-rose-500/40";

  return <span className={`${base} ${styles}`}>{status}</span>;
}