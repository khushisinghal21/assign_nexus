"use client";

import {
  Rocket,
  Shield,
  Users,
  Lightbulb,
  CheckCircle2,
  AlertTriangle,
} from "lucide-react";
import { Card, RecommendationCard, ConfidenceBadge } from "./ui/shared";
import type { AnalysisResult } from "@/lib/types";

interface FounderDashboardProps {
  data: AnalysisResult;
}

export function FounderDashboard({ data }: FounderDashboardProps) {
  const productName =
    data.input.companyName || data.input.concept?.slice(0, 30) || "Your Product";

  const actionCards = [
    {
      icon: Rocket,
      title: "What should I build next?",
      items: data.founderActions.buildNext,
      color: "indigo",
    },
    {
      icon: Shield,
      title: "Biggest competitive threats",
      items: data.founderActions.biggestThreats,
      color: "red",
    },
    {
      icon: Users,
      title: "Leads to contact first",
      items: data.founderActions.contactFirst,
      color: "emerald",
    },
    {
      icon: Lightbulb,
      title: "Opportunities you're missing",
      items: data.founderActions.missedOpportunities,
      color: "amber",
    },
  ];

  const colorMap: Record<string, string> = {
    indigo: "border-indigo-500/30 bg-indigo-500/5",
    red: "border-red-500/30 bg-red-500/5",
    emerald: "border-emerald-500/30 bg-emerald-500/5",
    amber: "border-amber-500/30 bg-amber-500/5",
  };

  const iconColorMap: Record<string, string> = {
    indigo: "text-indigo-400",
    red: "text-red-400",
    emerald: "text-emerald-400",
    amber: "text-amber-400",
  };

  return (
    <div className="space-y-8">
      <div className="rounded-xl border border-indigo-500/30 bg-gradient-to-br from-indigo-500/10 to-purple-500/10 p-6 md:p-8">
        <h2 className="text-2xl font-bold text-zinc-100">
          Founder Command Center
        </h2>
        <p className="mt-2 text-zinc-400">
          Decision-focused insights for <span className="text-indigo-400">{productName}</span>
        </p>
        <p className="mt-4 text-sm text-zinc-300">{data.productSummary}</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          label="Competitors Analyzed"
          value={data.competitors.length}
          sub={`${data.competitors.filter((c) => c.threatLevel === "high").length} high threat`}
        />
        <StatCard
          label="Feature Gaps"
          value={data.comparisonAnalysis?.missingFeatures?.length ?? 0}
          sub="Priority improvements"
        />
        <StatCard
          label="Qualified Leads"
          value={data.leads.length}
          sub={`${data.leads.filter((l) => l.conversionScore >= 75).length} hot leads`}
        />
        <StatCard
          label="Actions Today"
          value={data.founderActions.actionsToday.length}
          sub="Ready to execute"
        />
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {actionCards.map((card) => (
          <Card key={card.title} className={`border ${colorMap[card.color]}`}>
            <div className="p-5">
              <div className="mb-4 flex items-center gap-3">
                <card.icon className={`h-5 w-5 ${iconColorMap[card.color]}`} />
                <h3 className="font-semibold text-zinc-100">{card.title}</h3>
              </div>
              <div className="space-y-3">
                {card.items.map((item) => (
                  <RecommendationCard
                    key={item.title}
                    title={item.title}
                    description={item.description}
                    reasoning={item.reasoning}
                    priority={item.priority}
                    confidence={item.confidence?.score ?? 70}
                    insightType={item.confidence?.insightType}
                  />
                ))}
              </div>
            </div>
          </Card>
        ))}
      </div>

      <Card>
        <div className="p-6">
          <div className="mb-4 flex items-center gap-3">
            <CheckCircle2 className="h-5 w-5 text-indigo-400" />
            <h3 className="text-lg font-semibold text-zinc-100">
              Actions to Take Today
            </h3>
          </div>
          <div className="space-y-3">
            {data.founderActions.actionsToday.map((action) => (
              <div
                key={action.title}
                className="flex items-start gap-4 rounded-lg border border-zinc-800 bg-zinc-900/50 p-4"
              >
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-indigo-500/20 text-sm font-bold text-indigo-400">
                  {action.priority}
                </span>
                <div className="flex-1">
                  <h4 className="font-medium text-zinc-100">{action.title}</h4>
                  <p className="mt-1 text-sm text-zinc-400">{action.description}</p>
                  <p className="mt-1 text-xs text-zinc-500">{action.reasoning}</p>
                </div>
                <ConfidenceBadge score={action.confidence?.score ?? 70} />
              </div>
            ))}
          </div>
        </div>
      </Card>

      <div className="rounded-xl border border-amber-500/20 bg-amber-500/5 p-4">
        <div className="flex items-start gap-3">
          <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-400" />
          <div className="text-sm text-zinc-400">
            <p className="font-medium text-amber-400">About confidence scores</p>
            <p className="mt-1">
              <span className="text-emerald-400">Verified</span> = from public sources ·{" "}
              <span className="text-blue-400">Inference</span> = AI-derived from analysis ·{" "}
              <span className="text-orange-400">Assumption</span> = educated guess requiring validation
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function StatCard({
  label,
  value,
  sub,
}: {
  label: string;
  value: number;
  sub: string;
}) {
  return (
    <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-4">
      <p className="text-sm text-zinc-400">{label}</p>
      <p className="mt-1 text-3xl font-bold text-zinc-100">{value}</p>
      <p className="mt-1 text-xs text-zinc-500">{sub}</p>
    </div>
  );
}
