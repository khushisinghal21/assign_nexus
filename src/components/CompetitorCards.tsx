"use client";

import { ExternalLink, ChevronDown, ChevronUp } from "lucide-react";
import { useState } from "react";
import {
  Card,
  ConfidenceBadge,
  ThreatBadge,
  InsightPanel,
} from "./ui/shared";
import type { Competitor } from "@/lib/types";

interface CompetitorCardsProps {
  competitors: Competitor[];
}

export function CompetitorCards({ competitors }: CompetitorCardsProps) {
  const [expanded, setExpanded] = useState<string | null>(null);

  return (
    <div className="space-y-4">
      {competitors.map((competitor) => (
        <Card key={competitor.id}>
          <button
            className="w-full px-6 py-4 text-left"
            onClick={() =>
              setExpanded(expanded === competitor.id ? null : competitor.id)
            }
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1">
                <div className="flex flex-wrap items-center gap-3">
                  <h3 className="text-lg font-semibold text-zinc-100">
                    {competitor.name}
                  </h3>
                  <ThreatBadge level={competitor.threatLevel} />
                  <ConfidenceBadge
                    score={competitor.confidence?.score ?? 70}
                    insightType={competitor.confidence?.insightType}
                  />
                </div>
                <p className="mt-1 text-sm text-zinc-400">
                  {competitor.description}
                </p>
                <p className="mt-2 text-xs text-zinc-500">
                  <span className="font-medium text-zinc-400">
                    Why selected:{" "}
                  </span>
                  {competitor.selectionReason}
                </p>
              </div>
              <div className="flex items-center gap-2">
                {competitor.website && (
                  <a
                    href={competitor.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="rounded-lg p-2 text-zinc-400 transition-colors hover:bg-zinc-800 hover:text-zinc-200"
                  >
                    <ExternalLink className="h-4 w-4" />
                  </a>
                )}
                {expanded === competitor.id ? (
                  <ChevronUp className="h-5 w-5 text-zinc-400" />
                ) : (
                  <ChevronDown className="h-5 w-5 text-zinc-400" />
                )}
              </div>
            </div>
          </button>

          {expanded === competitor.id && (
            <div className="border-t border-zinc-800 px-6 py-4">
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                <div>
                  <h4 className="mb-2 text-sm font-medium text-zinc-300">
                    Key Features
                  </h4>
                  <ul className="space-y-1">
                    {competitor.keyFeatures.map((f) => (
                      <li key={f} className="flex items-center gap-2 text-sm text-zinc-400">
                        <span className="text-indigo-400">•</span> {f}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="mb-2 text-sm font-medium text-zinc-300">
                    Target Audience
                  </h4>
                  <p className="text-sm text-zinc-400">{competitor.targetAudience}</p>
                  <h4 className="mb-2 mt-4 text-sm font-medium text-zinc-300">
                    Positioning
                  </h4>
                  <p className="text-sm text-zinc-400">{competitor.positioning}</p>
                </div>
                <div>
                  <h4 className="mb-2 text-sm font-medium text-zinc-300">
                    Pricing
                  </h4>
                  {competitor.pricing.available ? (
                    <div className="space-y-2">
                      <p className="text-xs text-zinc-500">{competitor.pricing.model}</p>
                      {competitor.pricing.tiers.map((tier) => (
                        <div
                          key={tier.name}
                          className="rounded-lg bg-zinc-800/50 px-3 py-2"
                        >
                          <div className="flex justify-between text-sm">
                            <span className="text-zinc-300">{tier.name}</span>
                            <span className="font-medium text-indigo-400">
                              {tier.price}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-sm text-zinc-500">Pricing not publicly available</p>
                  )}
                </div>
              </div>

              <div className="mt-6 grid gap-4 md:grid-cols-2">
                <div>
                  <h4 className="mb-2 text-sm font-medium text-emerald-400">
                    Strengths
                  </h4>
                  <ul className="space-y-1">
                    {competitor.strengths.map((s) => (
                      <li key={s} className="text-sm text-zinc-400">+ {s}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="mb-2 text-sm font-medium text-red-400">
                    Weaknesses
                  </h4>
                  <ul className="space-y-1">
                    {competitor.weaknesses.map((w) => (
                      <li key={w} className="text-sm text-zinc-400">− {w}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <InsightPanel
                evidence={competitor.confidence?.evidence ?? ""}
                sources={competitor.confidence?.sources}
              />
            </div>
          )}
        </Card>
      ))}
    </div>
  );
}
