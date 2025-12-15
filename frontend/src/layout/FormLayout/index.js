export default function FormLayout({ title, subtitle, children }) {
  return (
    <div className="min-h-screen pt-20 md:pt-0 flex items-center justify-center bg-linear-to-br from-gray-900 via-gray-800 to-gray-900 px-4">
      <div className="bg-white/10 backdrop-blur-lg border border-white/20 shadow-xl rounded-2xl p-8 md:p-10 w-full max-w-md">
        {title && (
          <h1 className="text-3xl font-bold text-white text-center mb-2">
            {title}wss
          </h1>
        )}
        {subtitle && (
          <p className="text-gray-300 text-center mb-6 text-sm">{subtitle}</p>
        )}
        {children}
      </div>
    </div>
  );
} 