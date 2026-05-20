// ResultsPanel — orchestrates the display of all result components

"use client";

import { ImproveResponse } from "@/types";
import ComparisonCard from "./ComparisonCard";
import ImprovementExplanation from "./ImprovementExplanation";
import AlternateVersions from "./AlternateVersions";

interface ResultsPanelProps {
  originalPrompt: string;
  result: ImproveResponse;
}

export default function ResultsPanel({
  originalPrompt,
  result,
}: ResultsPanelProps) {
  return (
    <div className="space-y-6">
      {/* Before/After comparison */}
      <ComparisonCard original={originalPrompt} improved={result.improved} />

      {/* What was improved */}
      <ImprovementExplanation explanations={result.explanation} />

      {/* Alternative versions */}
      <AlternateVersions alternatives={result.alternatives} />
    </div>
  );
}
