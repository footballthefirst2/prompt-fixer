// ErrorState — friendly error message with a retry button

"use client";

interface ErrorStateProps {
  message: string;
  onRetry: () => void;
}

export default function ErrorState({ message, onRetry }: ErrorStateProps) {
  return (
    <div className="rounded-2xl bg-red-50 border border-red-200 p-6 text-center">
      <div className="mx-auto w-12 h-12 rounded-full bg-red-100 flex items-center justify-center mb-4">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#dc2626"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="12" cy="12" r="10" />
          <line x1="12" y1="8" x2="12" y2="12" />
          <line x1="12" y1="16" x2="12.01" y2="16" />
        </svg>
      </div>
      <p className="text-red-800 font-medium mb-2">Something went wrong</p>
      <p className="text-red-600 text-sm mb-4">{message}</p>
      <button
        onClick={onRetry}
        className="rounded-xl bg-red-600 px-4 py-2 text-sm text-white font-medium hover:bg-red-700 transition-colors"
      >
        Try again
      </button>
    </div>
  );
}
