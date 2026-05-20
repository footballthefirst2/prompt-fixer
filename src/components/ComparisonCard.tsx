// ComparisonCard — shows original vs improved prompt side by side

import CopyButton from "./CopyButton";

interface ComparisonCardProps {
  original: string;
  improved: string;
}

export default function ComparisonCard({
  original,
  improved,
}: ComparisonCardProps) {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      {/* Original prompt */}
      <div className="rounded-2xl bg-surface border border-border p-6">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-sm font-semibold text-text-secondary uppercase tracking-wide">
            Original
          </h3>
        </div>
        <p className="text-text-primary whitespace-pre-wrap text-sm leading-relaxed">
          {original}
        </p>
      </div>

      {/* Improved prompt */}
      <div className="rounded-2xl bg-accent-light border border-purple-200 p-6">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-sm font-semibold text-accent uppercase tracking-wide">
            Improved
          </h3>
          <CopyButton text={improved} label="prompt" />
        </div>
        <p className="text-text-primary whitespace-pre-wrap text-sm leading-relaxed">
          {improved}
        </p>
      </div>
    </div>
  );
}
