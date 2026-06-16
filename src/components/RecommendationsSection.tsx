"use client";

import { RecommendationCard, Card, CardHeader, InsightPanel } from "./ui/shared";
import type { AnalysisResult } from "@/lib/types";

interface RecommendationsSectionProps {
  data: AnalysisResult;
}

export function RecommendationsSection({ data }: RecommendationsSectionProps) {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="mb-4 text-xl font-semibold text-zinc-100">
          Product Recommendations
        </h2>
        <div className="grid gap-6 lg:grid-cols-3">
          <Card>
            <CardHeader title="Top 5 Features to Build" />
            <div className="space-y-3 p-4">
              {data.productRecommendations.topFeaturesToBuild.map((r) => (
                <RecommendationCard
                  key={r.title}
                  title={r.title}
                  description={r.description}
                  reasoning={r.reasoning}
                  priority={r.priority}
                  confidence={r.confidence?.score ?? 70}
                  insightType={r.confidence?.insightType}
                />
              ))}
            </div>
          </Card>
          <Card>
            <CardHeader title="Top 5 Feature Gaps" />
            <div className="space-y-3 p-4">
              {data.productRecommendations.topFeatureGaps.map((r) => (
                <RecommendationCard
                  key={r.title}
                  title={r.title}
                  description={r.description}
                  reasoning={r.reasoning}
                  priority={r.priority}
                  confidence={r.confidence?.score ?? 70}
                  insightType={r.confidence?.insightType}
                />
              ))}
            </div>
          </Card>
          <Card>
            <CardHeader title="Top 5 Competitive Advantages" />
            <div className="space-y-3 p-4">
              {data.productRecommendations.topCompetitiveAdvantages.map((r) => (
                <RecommendationCard
                  key={r.title}
                  title={r.title}
                  description={r.description}
                  reasoning={r.reasoning}
                  priority={r.priority}
                  confidence={r.confidence?.score ?? 70}
                  insightType={r.confidence?.insightType}
                />
              ))}
            </div>
          </Card>
        </div>
      </div>

      <div>
        <h2 className="mb-4 text-xl font-semibold text-zinc-100">
          Market Recommendations
        </h2>
        <div className="grid gap-6 lg:grid-cols-2">
          <Card>
            <CardHeader title="Top 5 Opportunities" />
            <div className="space-y-3 p-4">
              {data.marketRecommendations.topOpportunities.map((r) => (
                <RecommendationCard
                  key={r.title}
                  title={r.title}
                  description={r.description}
                  reasoning={r.reasoning}
                  priority={r.priority}
                  confidence={r.confidence?.score ?? 70}
                  insightType={r.confidence?.insightType}
                />
              ))}
            </div>
          </Card>
          <Card>
            <CardHeader title="Top 5 Market Risks" />
            <div className="space-y-3 p-4">
              {data.marketRecommendations.topRisks.map((r) => (
                <RecommendationCard
                  key={r.title}
                  title={r.title}
                  description={r.description}
                  reasoning={r.reasoning}
                  priority={r.priority}
                  confidence={r.confidence?.score ?? 70}
                  insightType={r.confidence?.insightType}
                />
              ))}
            </div>
          </Card>
        </div>
      </div>

      <div>
        <h2 className="mb-4 text-xl font-semibold text-zinc-100">
          Sales Recommendations
        </h2>
        <div className="grid gap-6 lg:grid-cols-2">
          <Card>
            <CardHeader title="Top 5 Companies to Convert" />
            <div className="space-y-3 p-4">
              {data.salesRecommendations.topCompaniesToConvert.map((r) => (
                <RecommendationCard
                  key={r.title}
                  title={r.title}
                  description={r.description}
                  reasoning={r.reasoning}
                  priority={r.priority}
                  confidence={r.confidence?.score ?? 70}
                  insightType={r.confidence?.insightType}
                />
              ))}
            </div>
          </Card>
          <Card>
            <CardHeader title="Top 5 Decision-Makers" />
            <div className="space-y-3 p-4">
              {data.salesRecommendations.topDecisionMakers.map((r) => (
                <RecommendationCard
                  key={r.title}
                  title={r.title}
                  description={r.description}
                  reasoning={r.reasoning}
                  priority={r.priority}
                  confidence={r.confidence?.score ?? 70}
                  insightType={r.confidence?.insightType}
                />
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}

interface ComparisonSectionProps {
  data: AnalysisResult;
}

export function ComparisonSection({ data }: ComparisonSectionProps) {
  const { comparisonAnalysis: ca } = data;

  return (
    <Card>
      <CardHeader
        title="Competitive Comparison Analysis"
        subtitle="How your product compares and where to improve"
      />
      <div className="space-y-6 p-6">
        <p className="text-zinc-300">{ca.summary}</p>

        <div className="grid gap-6 md:grid-cols-2">
          <div>
            <h4 className="mb-3 font-medium text-red-400">Missing Features</h4>
            <ul className="space-y-2">
              {ca.missingFeatures.map((f) => (
                <li key={f} className="flex items-center gap-2 text-sm text-zinc-400">
                  <span className="text-red-400">✗</span> {f}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="mb-3 font-medium text-emerald-400">
              Recommended Features
            </h4>
            <ul className="space-y-2">
              {ca.recommendedFeatures.map((f) => (
                <li key={f} className="flex items-center gap-2 text-sm text-zinc-400">
                  <span className="text-emerald-400">+</span> {f}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="mb-3 font-medium text-indigo-400">Market Opportunities</h4>
            <ul className="space-y-2">
              {ca.opportunities.map((o) => (
                <li key={o} className="flex items-center gap-2 text-sm text-zinc-400">
                  <span className="text-indigo-400">→</span> {o}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="mb-3 font-medium text-purple-400">
              Differentiation Points
            </h4>
            <ul className="space-y-2">
              {ca.differentiationPoints.map((d) => (
                <li key={d} className="flex items-center gap-2 text-sm text-zinc-400">
                  <span className="text-purple-400">★</span> {d}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div>
          <h4 className="mb-3 font-medium text-amber-400">
            Adoption Improvements
          </h4>
          <ul className="space-y-2">
            {ca.adoptionImprovements.map((a) => (
              <li key={a} className="flex items-center gap-2 text-sm text-zinc-400">
                <span className="text-amber-400">↑</span> {a}
              </li>
            ))}
          </ul>
        </div>

        <InsightPanel
          evidence={ca.confidence?.evidence ?? "Based on competitive analysis"}
          sources={ca.confidence?.sources}
        />
      </div>
    </Card>
  );
}
