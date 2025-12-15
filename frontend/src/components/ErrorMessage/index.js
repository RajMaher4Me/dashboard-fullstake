export default function ErrorMessage({error}) {
  return      <div className="mb-4 text-sm text-red-300 bg-red-900/40 border border-red-500/40 rounded-lg px-3 py-2">
              {error}
            </div>
}