// ImprovementExplanation — bulleted list of what was improved

interface ImprovementExplanationProps {
  explanations: string[];
}

export default function ImprovementExplanation({
  explanations,
}: ImprovementExplanationProps) {
  return (
    <div className="rounded-2xl bg-surface border border-border p-6">
      <h3 className="text-sm font-semibold text-text-secondary uppercase tracking-wide mb-3">
        What was improved
      </h3>
      <ul className="space-y-2">
        {explanations.map((item, index) => (
          <li key={index} className="flex items-start gap-2 text-sm text-text-primary">
            <span className="mt-1 flex-shrink-0 w-1.5 h-1.5 rounded-full bg-primary" />
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
