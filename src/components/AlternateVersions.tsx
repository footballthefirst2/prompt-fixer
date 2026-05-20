// AlternateVersions — displays 3 alternative prompt styles in cards

"use client";

import { useState } from "react";
import CopyButton from "./CopyButton";

interface AlternateVersionsProps {
  alternatives: {
    concise: string;
    detailed: string;
    professional: string;
  };
}

const tabs = [
  { key: "concise" as const, label: "Concise", description: "Short and punchy" },
  { key: "detailed" as const, label: "Detailed", description: "Thorough and comprehensive" },
  { key: "professional" as const, label: "Professional", description: "Formal and business-ready" },
];

export default function AlternateVersions({
  alternatives,
}: AlternateVersionsProps) {
  const [activeTab, setActiveTab] = useState<"concise" | "detailed" | "professional">("concise");

  return (
    <div className="rounded-2xl bg-surface border border-border p-6">
      <h3 className="text-sm font-semibold text-text-secondary uppercase tracking-wide mb-4">
        Alternative versions
      </h3>

      {/* Tab buttons */}
      <div className="flex gap-2 mb-4">
        {tabs.map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={`rounded-lg px-3 py-1.5 text-sm font-medium transition-colors ${
              activeTab === tab.key
                ? "bg-primary text-white"
                : "bg-background text-text-secondary hover:text-text-primary"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Active tab content */}
      <div className="relative">
        <p className="text-xs text-text-secondary mb-2">
          {tabs.find((t) => t.key === activeTab)?.description}
        </p>
        <div className="rounded-xl bg-background p-4">
          <p className="text-sm text-text-primary whitespace-pre-wrap leading-relaxed">
            {alternatives[activeTab]}
          </p>
        </div>
        <div className="mt-3 flex justify-end">
          <CopyButton text={alternatives[activeTab]} label="version" />
        </div>
      </div>
    </div>
  );
}
