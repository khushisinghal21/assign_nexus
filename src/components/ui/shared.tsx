"use client";

import type { InsightType } from "@/lib/types";

interface ConfidenceBadgeProps {
  score: number;
  insightType?: InsightType;
  size?: "sm" | "md";
}

export function ConfidenceBadge({
  score,
  insightType,
  size = "sm",
}: ConfidenceBadgeProps) {
  const color =
    score >= 80
      ? "bg-emerald-500/15 text-emerald-400 border-emerald-500/30"
      : score >= 60
        ? "bg-amber-500/15 text-amber-400 border-amber-500/30"
        : "bg-red-500/15 text-red-400 border-red-500/30";

  const typeLabel =
    insightType === "verified"
      ? "Verified"
      : insightType === "assumption"
        ? "Assumption"
        : "Inference";

  const typeColor =
    insightType === "verified"
      ? "text-emerald-400"
      : insightType === "assumption"
        ? "text-orange-400"
        : "text-blue-400";

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border font-medium ${color} ${
        size === "sm" ? "px-2 py-0.5 text-xs" : "px-3 py-1 text-sm"
      }`}
    >
      <span>{score}%</span>
      {insightType && (
        <span className={`${typeColor} opacity-80`}>· {typeLabel}</span>
      )}
    </span>
  );
}

interface ThreatBadgeProps {
  level: "low" | "medium" | "high";
}

export function ThreatBadge({ level }: ThreatBadgeProps) {
  const styles = {
    low: "bg-emerald-500/15 text-emerald-400 border-emerald-500/30",
    medium: "bg-amber-500/15 text-amber-400 border-amber-500/30",
    high: "bg-red-500/15 text-red-400 border-red-500/30",
  };

  return (
    <span
      className={`inline-flex rounded-full border px-2.5 py-0.5 text-xs font-medium capitalize ${styles[level]}`}
    >
      {level} threat
    </span>
  );
}

interface FeatureCellProps {
  value: boolean | "partial";
}

export function FeatureCell({ value }: FeatureCellProps) {
  if (value === true)
    return <span className="text-emerald-400 font-bold text-lg">✓</span>;
  if (value === "partial")
    return <span className="text-amber-400 font-bold text-lg">~</span>;
  return <span className="text-zinc-600 font-bold text-lg">✗</span>;
}

interface CardProps {
  children: React.ReactNode;
  className?: string;
}

export function Card({ children, className = "" }: CardProps) {
  return (
    <div
      className={`rounded-xl border border-zinc-800 bg-zinc-900/50 backdrop-blur-sm ${className}`}
    >
      {children}
    </div>
  );
}

interface CardHeaderProps {
  title: string;
  subtitle?: string;
  action?: React.ReactNode;
}

export function CardHeader({ title, subtitle, action }: CardHeaderProps) {
  return (
    <div className="flex items-start justify-between border-b border-zinc-800 px-6 py-4">
      <div>
        <h3 className="text-lg font-semibold text-zinc-100">{title}</h3>
        {subtitle && <p className="mt-0.5 text-sm text-zinc-400">{subtitle}</p>}
      </div>
      {action}
    </div>
  );
}

interface InsightPanelProps {
  evidence: string;
  sources?: { label: string; url?: string; type: InsightType }[];
}

export function InsightPanel({ evidence, sources }: InsightPanelProps) {
  return (
    <div className="mt-3 rounded-lg bg-zinc-800/50 p-3 text-sm">
      <p className="text-zinc-300">
        <span className="font-medium text-zinc-400">Evidence: </span>
        {evidence}
      </p>
      {sources && sources.length > 0 && (
        <div className="mt-2 flex flex-wrap gap-2">
          {sources.map((s, i) => (
            <span
              key={i}
              className={`inline-flex items-center gap-1 rounded px-2 py-0.5 text-xs ${
                s.type === "verified"
                  ? "bg-emerald-500/10 text-emerald-400"
                  : s.type === "assumption"
                    ? "bg-orange-500/10 text-orange-400"
                    : "bg-blue-500/10 text-blue-400"
              }`}
            >
              {s.url ? (
                <a
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline"
                >
                  {s.label}
                </a>
              ) : (
                s.label
              )}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}

interface RecommendationCardProps {
  title: string;
  description: string;
  reasoning: string;
  priority: number;
  confidence: number;
  insightType?: InsightType;
}

export function RecommendationCard({
  title,
  description,
  reasoning,
  priority,
  confidence,
  insightType,
}: RecommendationCardProps) {
  return (
    <div className="rounded-lg border border-zinc-800 bg-zinc-900/80 p-4 transition-colors hover:border-zinc-700">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-start gap-3">
          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-indigo-500/20 text-sm font-bold text-indigo-400">
            {priority}
          </span>
          <div>
            <h4 className="font-medium text-zinc-100">{title}</h4>
            <p className="mt-1 text-sm text-zinc-400">{description}</p>
            <p className="mt-2 text-xs text-zinc-500">
              <span className="font-medium text-zinc-400">Why: </span>
              {reasoning}
            </p>
          </div>
        </div>
        <ConfidenceBadge score={confidence} insightType={insightType} />
      </div>
    </div>
  );
}

interface LoadingSpinnerProps {
  message?: string;
}

export function LoadingSpinner({ message = "Analyzing..." }: LoadingSpinnerProps) {
  return (
    <div className="flex flex-col items-center justify-center gap-4 py-20">
      <div className="relative h-12 w-12">
        <div className="absolute inset-0 rounded-full border-2 border-zinc-700" />
        <div className="absolute inset-0 animate-spin rounded-full border-2 border-transparent border-t-indigo-500" />
      </div>
      <p className="text-zinc-400">{message}</p>
    </div>
  );
}

interface ErrorAlertProps {
  message: string;
  onRetry?: () => void;
}

export function ErrorAlert({ message, onRetry }: ErrorAlertProps) {
  return (
    <div className="rounded-xl border border-red-500/30 bg-red-500/10 p-6 text-center">
      <p className="text-red-400">{message}</p>
      {onRetry && (
        <button
          onClick={onRetry}
          className="mt-4 rounded-lg bg-red-500/20 px-4 py-2 text-sm font-medium text-red-300 transition-colors hover:bg-red-500/30"
        >
          Try Again
        </button>
      )}
    </div>
  );
}
