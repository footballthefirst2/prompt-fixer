// PromptEditor — main interactive component
// Handles user input, API calls, and displays results

"use client";

import { useState, useCallback } from "react";
import { ImproveResponse } from "@/types";
import ResultsPanel from "./ResultsPanel";
import LoadingState from "./LoadingState";
import ErrorState from "./ErrorState";

// Example prompt that users can try
const EXAMPLE_PROMPT =
  "write me a blog post about AI and make it good and interesting for people to read";

export default function PromptEditor() {
  const [inputPrompt, setInputPrompt] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<ImproveResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [submittedPrompt, setSubmittedPrompt] = useState("");

  // Call the /api/improve endpoint
  const handleSubmit = useCallback(async () => {
    const trimmed = inputPrompt.trim();
    if (!trimmed) return;

    setIsLoading(true);
    setError(null);
    setResult(null);
    setSubmittedPrompt(trimmed);

    try {
      const response = await fetch("/api/improve", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt: trimmed }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.error || "Something went wrong. Please try again.");
        return;
      }

      setResult(data as ImproveResponse);
    } catch {
      setError("Failed to connect. Please check your internet and try again.");
    } finally {
      setIsLoading(false);
    }
  }, [inputPrompt]);

  // Load the example prompt into the textarea
  const handleExample = useCallback(() => {
    setInputPrompt(EXAMPLE_PROMPT);
  }, []);

  // Retry the last submission
  const handleRetry = useCallback(() => {
    if (submittedPrompt) {
      setInputPrompt(submittedPrompt);
      handleSubmit();
    }
  }, [submittedPrompt, handleSubmit]);

  return (
    <section id="editor" className="scroll-mt-8">
      <div className="space-y-6">
        {/* Input area */}
        <div className="rounded-2xl bg-surface border border-border p-6">
          <div className="flex items-center justify-between mb-3">
            <label
              htmlFor="prompt-input"
              className="text-sm font-semibold text-text-secondary uppercase tracking-wide"
            >
              Your prompt
            </label>
            <button
              onClick={handleExample}
              className="text-sm text-primary hover:text-primary-hover font-medium transition-colors"
            >
              Try an example
            </button>
          </div>

          <textarea
            id="prompt-input"
            value={inputPrompt}
            onChange={(e) => setInputPrompt(e.target.value)}
            placeholder="Paste your rough prompt here... (e.g., 'write me a blog post about AI')"
            className="w-full min-h-[160px] rounded-xl border border-border bg-background p-4 text-sm text-text-primary placeholder:text-text-secondary/60 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary resize-y transition-colors"
            maxLength={2000}
          />

          <div className="flex items-center justify-between mt-3">
            <span className="text-xs text-text-secondary">
              {inputPrompt.length}/2000 characters
            </span>
            <button
              onClick={handleSubmit}
              disabled={!inputPrompt.trim() || isLoading}
              className="rounded-xl bg-primary px-6 py-2.5 text-sm text-white font-medium hover:bg-primary-hover disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              {isLoading ? "Improving..." : "Improve my prompt"}
            </button>
          </div>
        </div>

        {/* Loading state */}
        {isLoading && <LoadingState />}

        {/* Error state */}
        {error && !isLoading && (
          <ErrorState message={error} onRetry={handleRetry} />
        )}

        {/* Results */}
        {result && !isLoading && (
          <ResultsPanel originalPrompt={submittedPrompt} result={result} />
        )}
      </div>
    </section>
  );
}
