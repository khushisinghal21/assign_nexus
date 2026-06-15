"use client";

import { Card, CardHeader, FeatureCell } from "./ui/shared";
import type { AnalysisResult } from "@/lib/types";

interface FeatureMatrixProps {
  data: AnalysisResult;
}

export function FeatureMatrix({ data }: FeatureMatrixProps) {
  const productName =
    data.input.companyName || data.input.concept?.slice(0, 20) || "Our Product";

  return (
    <Card>
      <CardHeader
        title="Feature Comparison Matrix"
        subtitle="Side-by-side feature availability across competitors"
      />
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-zinc-800">
              <th className="sticky left-0 bg-zinc-900 px-4 py-3 text-left font-medium text-zinc-300">
                Feature
              </th>
              <th className="px-4 py-3 text-center font-medium text-indigo-400 min-w-[100px]">
                {productName}
              </th>
              {data.competitors.map((c) => (
                <th
                  key={c.id}
                  className="px-4 py-3 text-center font-medium text-zinc-400 min-w-[100px]"
                >
                  {c.name}
                </th>
              ))}
              <th className="px-4 py-3 text-center font-medium text-zinc-500 min-w-[80px]">
                Priority
              </th>
            </tr>
          </thead>
          <tbody>
            {data.featureMatrix.map((row, i) => (
              <tr
                key={row.feature}
                className={`border-b border-zinc-800/50 ${i % 2 === 0 ? "bg-zinc-900/30" : ""}`}
              >
                <td className="sticky left-0 bg-zinc-900 px-4 py-3 font-medium text-zinc-200">
                  {row.feature}
                </td>
                <td className="px-4 py-3 text-center">
                  <FeatureCell value={row.ourProduct} />
                </td>
                {data.competitors.map((c) => (
                  <td key={c.id} className="px-4 py-3 text-center">
                    <FeatureCell value={row.competitors[c.id] ?? false} />
                  </td>
                ))}
                <td className="px-4 py-3 text-center">
                  <span
                    className={`inline-flex rounded-full px-2 py-0.5 text-xs font-medium capitalize ${
                      row.priority === "high"
                        ? "bg-red-500/15 text-red-400"
                        : row.priority === "medium"
                          ? "bg-amber-500/15 text-amber-400"
                          : "bg-zinc-500/15 text-zinc-400"
                    }`}
                  >
                    {row.priority}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="border-t border-zinc-800 px-6 py-3 text-xs text-zinc-500">
        ✓ = Available · ~ = Partial · ✗ = Not available
      </div>
    </Card>
  );
}
