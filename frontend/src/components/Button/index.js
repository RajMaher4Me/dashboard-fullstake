export default function Button({
  children,
  variant = "primary",
  className = "",
  ...props
}) {
  const base =
    "inline-flex items-center justify-center rounded-xl px-4 py-2 text-xs md:text-sm font-semibold transition-all focus:outline-none focus:ring-2 focus:ring-offset-1 focus:ring-offset-slate-950";

  const variants = {
    primary:
      "bg-blue-500 hover:bg-blue-600 active:bg-blue-700 text-white shadow-md shadow-blue-500/30",
    outline:
      "border border-slate-700 bg-slate-900/70 hover:bg-slate-800 text-slate-100",
    danger:
      "bg-rose-500/90 hover:bg-rose-600 active:bg-rose-700 text-white",
  };

  return (
    <button
      className={`${base} ${variants[variant] ?? variants.primary} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
