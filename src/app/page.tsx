"use client";

import { useState } from "react";
import { Target, TrendingUp, Users, Zap } from "lucide-react";
import { AnalysisForm } from "@/components/AnalysisForm";
import { DashboardView } from "@/components/DashboardView";
import { LoadingSpinner, ErrorAlert } from "@/components/ui/shared";
import type { AnalysisResult } from "@/lib/types";
import type { AnalyzeInput } from "@/lib/validation";

export default function HomePage() {
  const [analysis, setAnalysis] = useState<AnalysisResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleAnalyze = async (input: AnalyzeInput) => {
    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(input),
      });

      const result = await response.json();

      if (!result.success) {
        setError(result.error ?? "Analysis failed. Please try again.");
        return;
      }

      setAnalysis(result.data);
    } catch {
      setError("Network error. Please check your connection and try again.");
    } finally {
      setIsLoading(false);
    }
  };

  if (analysis) {
    return (
      <DashboardView
        data={analysis}
        onNewAnalysis={() => {
          setAnalysis(null);
          setError(null);
        }}
      />
    );
  }

  return (
    <div className="min-h-screen bg-zinc-950">
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-indigo-900/20 via-zinc-950 to-zinc-950" />
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiMyMjIiIGZpbGwtb3BhY2l0eT0iMC4xNSI+PGNpcmNsZSBjeD0iMSIgY3k9IjEiIHI9IjEiLz48L2c+PC9nPjwvc3ZnPg==')] opacity-40" />

        <div className="relative mx-auto max-w-5xl px-4 py-16 sm:px-6 sm:py-24">
          <div className="text-center">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-indigo-500/30 bg-indigo-500/10 px-4 py-1.5 text-sm text-indigo-400">
              <Zap className="h-4 w-4" />
              Nexus Competitive Intelligence
            </div>
            <h1 className="text-4xl font-bold tracking-tight text-zinc-100 sm:text-5xl lg:text-6xl">
              Know Your Market.
              <br />
              <span className="bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
                Win Your Category.
              </span>
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg text-zinc-400">
              Comprehensive competitor analysis, lead generation, and actionable
              recommendations — powered by AI. Turn data into decisions.
            </p>
          </div>

          <div className="mt-12 grid gap-4 sm:grid-cols-3">
            {[
              {
                icon: Target,
                title: "Competitor Analysis",
                desc: "5+ competitors with features, pricing & positioning",
              },
              {
                icon: Users,
                title: "Lead Generation",
                desc: "Qualified leads with decision-maker contacts",
              },
              {
                icon: TrendingUp,
                title: "Smart Recommendations",
                desc: "Actionable insights with confidence scores",
              },
            ].map((feature) => (
              <div
                key={feature.title}
                className="rounded-xl border border-zinc-800/50 bg-zinc-900/30 p-4 text-center backdrop-blur-sm"
              >
                <feature.icon className="mx-auto h-6 w-6 text-indigo-400" />
                <h3 className="mt-2 font-medium text-zinc-200">{feature.title}</h3>
                <p className="mt-1 text-sm text-zinc-500">{feature.desc}</p>
              </div>
            ))}
          </div>

          <div className="mt-12">
            {isLoading ? (
              <LoadingSpinner message="Analyzing competitive landscape, identifying leads, and generating recommendations..." />
            ) : error && !isLoading ? (
              <div className="mx-auto max-w-2xl">
                <ErrorAlert message={error} onRetry={() => setError(null)} />
                <div className="mt-6">
                  <AnalysisForm
                    onSubmit={handleAnalyze}
                    isLoading={false}
                    error={undefined}
                  />
                </div>
              </div>
            ) : (
              <AnalysisForm
                onSubmit={handleAnalyze}
                isLoading={isLoading}
                error={error ?? undefined}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
