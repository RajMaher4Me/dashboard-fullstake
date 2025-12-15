"use client";

export default function CancelDoneModal({ onConfirm, onCancel }) {

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
      <div className="bg-gray-900 rounded-xl shadow-xl p-6 w-full max-w-sm animate-fadeIn">
        <h2 className="text-xl font-semibold text-white text-center">
          Are you sure you want to delete it?
        </h2>

        <div className="flex justify-center gap-4 mt-6">
          <button
            onClick={onConfirm}
            className="px-5 py-2 rounded-lg bg-red-600 hover:bg-red-700 text-white font-medium transition-all"
          >
            Yes
          </button>

          <button
            onClick={onCancel}
            className="px-5 py-2 rounded-lg bg-gray-700 hover:bg-gray-600 text-white font-medium transition-all"
          >
            No
          </button>
        </div>
      </div>
    </div>
  );
}
