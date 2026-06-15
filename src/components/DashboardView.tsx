"use client";

import { useState } from "react";
import {
  LayoutDashboard,
  Swords,
  Users,
  Lightbulb,
  BarChart3,
} from "lucide-react";
import { FounderDashboard } from "./FounderDashboard";
import { CompetitorCards } from "./CompetitorCards";
import { FeatureMatrix } from "./FeatureMatrix";
import { LeadsTable } from "./LeadsTable";
import {
  RecommendationsSection,
  ComparisonSection,
} from "./RecommendationsSection";
import {
  PositioningChart,
  FeatureGapChart,
  PricingChart,
  MarketLandscape,
} from "./charts";
import { ExportButtons } from "./ExportButtons";
import type { AnalysisResult } from "@/lib/types";

interface DashboardViewProps {
  data: AnalysisResult;
  onNewAnalysis: () => void;
}

type Tab = "overview" | "competitors" | "comparison" | "leads" | "recommendations";

export function DashboardView({ data, onNewAnalysis }: DashboardViewProps) {
  const [activeTab, setActiveTab] = useState<Tab>("overview");

  const productName =
    data.input.companyName ||
    data.input.concept?.slice(0, 40) ||
    data.input.description?.slice(0, 40) ||
    "Analysis";

  const tabs: { id: Tab; label: string; icon: typeof LayoutDashboard }[] = [
    { id: "overview", label: "Founder Dashboard", icon: LayoutDashboard },
    { id: "competitors", label: "Competitors", icon: Swords },
    { id: "comparison", label: "Comparison & Charts", icon: BarChart3 },
    { id: "leads", label: "Leads", icon: Users },
    { id: "recommendations", label: "Recommendations", icon: Lightbulb },
  ];

  return (
    <div className="min-h-screen bg-zinc-950">
      <header className="sticky top-0 z-50 border-b border-zinc-800 bg-zinc-950/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6">
          <div>
            <h1 className="text-lg font-bold text-zinc-100 sm:text-xl">
              {productName}
            </h1>
            <p className="text-xs text-zinc-500">
              Analysis · {new Date(data.createdAt).toLocaleString()}
              {data.input.websiteUrl && (
                <span> · {data.input.websiteUrl}</span>
              )}
            </p>
          </div>
          <div className="flex items-center gap-3">
            <ExportButtons data={data} />
            <button
              onClick={onNewAnalysis}
              className="rounded-lg bg-zinc-800 px-4 py-2 text-sm font-medium text-zinc-300 transition-colors hover:bg-zinc-700 hover:text-zinc-100"
            >
              New Analysis
            </button>
          </div>
        </div>

        <nav className="mx-auto max-w-7xl overflow-x-auto px-4 sm:px-6">
          <div className="flex gap-1 border-t border-zinc-800/50 pt-1">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 whitespace-nowrap border-b-2 px-4 py-3 text-sm font-medium transition-colors ${
                  activeTab === tab.id
                    ? "border-indigo-500 text-indigo-400"
                    : "border-transparent text-zinc-400 hover:text-zinc-200"
                }`}
              >
                <tab.icon className="h-4 w-4" />
                <span className="hidden sm:inline">{tab.label}</span>
              </button>
            ))}
          </div>
        </nav>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
        {activeTab === "overview" && <FounderDashboard data={data} />}
        {activeTab === "competitors" && (
          <div className="space-y-6">
            <h2 className="text-xl font-semibold text-zinc-100">
              Competitor Analysis ({data.competitors.length})
            </h2>
            <CompetitorCards competitors={data.competitors} />
          </div>
        )}
        {activeTab === "comparison" && (
          <div className="space-y-8">
            <ComparisonSection data={data} />
            <FeatureMatrix data={data} />
            <div className="grid gap-6 lg:grid-cols-2">
              <PositioningChart data={data.positioningData} />
              <FeatureGapChart data={data.featureGapData} />
            </div>
            <div className="grid gap-6 lg:grid-cols-2">
              <PricingChart competitors={data.competitors} />
              <MarketLandscape competitors={data.competitors} />
            </div>
          </div>
        )}
        {activeTab === "leads" && <LeadsTable leads={data.leads} />}
        {activeTab === "recommendations" && (
          <RecommendationsSection data={data} />
        )}
      </main>
    </div>
  );
}
