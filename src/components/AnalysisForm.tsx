"use client";

import { useState } from "react";
import { Search, Globe, Building2, Lightbulb, Loader2 } from "lucide-react";
import type { AnalyzeInput } from "@/lib/validation";

interface AnalysisFormProps {
  onSubmit: (input: AnalyzeInput) => void;
  isLoading: boolean;
  error?: string;
}

export function AnalysisForm({ onSubmit, isLoading, error }: AnalysisFormProps) {
  const [description, setDescription] = useState("");
  const [websiteUrl, setWebsiteUrl] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [concept, setConcept] = useState("");
  const [activeTab, setActiveTab] = useState<"description" | "url" | "company" | "concept">(
    "description"
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({
      description: description || undefined,
      websiteUrl: websiteUrl || undefined,
      companyName: companyName || undefined,
      concept: concept || undefined,
    });
  };

  const tabs = [
    { id: "description" as const, label: "Product Description", icon: Search },
    { id: "url" as const, label: "Website URL", icon: Globe },
    { id: "company" as const, label: "Company Name", icon: Building2 },
    { id: "concept" as const, label: "Startup Concept", icon: Lightbulb },
  ];

  const examples = [
    "AI-powered project management tool for remote teams",
    "https://notion.so",
    "Stripe",
    "Marketplace connecting freelance designers with startups",
  ];

  return (
    <div className="mx-auto w-full max-w-2xl">
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="flex flex-wrap gap-2">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
                activeTab === tab.id
                  ? "bg-indigo-500/20 text-indigo-400"
                  : "text-zinc-400 hover:bg-zinc-800 hover:text-zinc-200"
              }`}
            >
              <tab.icon className="h-4 w-4" />
              {tab.label}
            </button>
          ))}
        </div>

        <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
          {activeTab === "description" && (
            <div>
              <label className="mb-2 block text-sm font-medium text-zinc-300">
                Describe your product or idea
              </label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="e.g., An AI-powered CRM that automates lead scoring and follow-ups for B2B sales teams..."
                rows={4}
                className="w-full rounded-lg border border-zinc-700 bg-zinc-800/50 px-4 py-3 text-zinc-100 placeholder-zinc-500 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
              />
            </div>
          )}

          {activeTab === "url" && (
            <div>
              <label className="mb-2 block text-sm font-medium text-zinc-300">
                Website URL
              </label>
              <input
                type="url"
                value={websiteUrl}
                onChange={(e) => setWebsiteUrl(e.target.value)}
                placeholder="https://yourproduct.com"
                className="w-full rounded-lg border border-zinc-700 bg-zinc-800/50 px-4 py-3 text-zinc-100 placeholder-zinc-500 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
              />
            </div>
          )}

          {activeTab === "company" && (
            <div>
              <label className="mb-2 block text-sm font-medium text-zinc-300">
                Company Name
              </label>
              <input
                type="text"
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
                placeholder="e.g., Acme Corp"
                className="w-full rounded-lg border border-zinc-700 bg-zinc-800/50 px-4 py-3 text-zinc-100 placeholder-zinc-500 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
              />
            </div>
          )}

          {activeTab === "concept" && (
            <div>
              <label className="mb-2 block text-sm font-medium text-zinc-300">
                Startup Concept
              </label>
              <textarea
                value={concept}
                onChange={(e) => setConcept(e.target.value)}
                placeholder="Describe your startup idea, target market, and unique value proposition..."
                rows={4}
                className="w-full rounded-lg border border-zinc-700 bg-zinc-800/50 px-4 py-3 text-zinc-100 placeholder-zinc-500 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
              />
            </div>
          )}

          <p className="mt-3 text-xs text-zinc-500">
            Tip: Try &ldquo;{examples[tabs.findIndex((t) => t.id === activeTab)]}&rdquo;
          </p>
        </div>

        {error && (
          <div className="rounded-lg border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-400">
            {error}
          </div>
        )}

        <button
          type="submit"
          disabled={isLoading}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-6 py-4 text-base font-semibold text-white transition-colors hover:bg-indigo-500 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {isLoading ? (
            <>
              <Loader2 className="h-5 w-5 animate-spin" />
              Analyzing competitive landscape...
            </>
          ) : (
            <>
              <Search className="h-5 w-5" />
              Analyze Competitors & Generate Leads
            </>
          )}
        </button>
      </form>
    </div>
  );
}
