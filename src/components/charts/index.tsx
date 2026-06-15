"use client";

import {
  ScatterChart,
  Scatter,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
  BarChart,
  Bar,
  Legend,
} from "recharts";
import { Card, CardHeader } from "../ui/shared";
import type { AnalysisResult } from "@/lib/types";

const COLORS = [
  "#6366f1",
  "#8b5cf6",
  "#ec4899",
  "#f59e0b",
  "#10b981",
  "#3b82f6",
  "#ef4444",
];

interface PositioningChartProps {
  data: AnalysisResult["positioningData"];
}

export function PositioningChart({ data }: PositioningChartProps) {
  return (
    <Card>
      <CardHeader
        title="Competitor Positioning Map"
        subtitle="Innovation vs Market Presence (bubble size = pricing competitiveness)"
      />
      <div className="p-6">
        <ResponsiveContainer width="100%" height={350}>
          <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#27272a" />
            <XAxis
              type="number"
              dataKey="innovation"
              name="Innovation"
              domain={[0, 100]}
              stroke="#71717a"
              label={{ value: "Innovation →", position: "bottom", fill: "#71717a" }}
            />
            <YAxis
              type="number"
              dataKey="marketPresence"
              name="Market Presence"
              domain={[0, 100]}
              stroke="#71717a"
              label={{
                value: "Market Presence →",
                angle: -90,
                position: "insideLeft",
                fill: "#71717a",
              }}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: "#18181b",
                border: "1px solid #3f3f46",
                borderRadius: "8px",
              }}
              formatter={(value, name) => [value, name]}
              labelFormatter={(_, payload) =>
                payload?.[0]?.payload?.competitor ?? ""
              }
            />
            <Scatter data={data} fill="#6366f1">
              {data.map((_, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={COLORS[index % COLORS.length]}
                />
              ))}
            </Scatter>
          </ScatterChart>
        </ResponsiveContainer>
        <div className="mt-4 flex flex-wrap justify-center gap-3">
          {data.map((d, i) => (
            <div key={d.competitor} className="flex items-center gap-2 text-sm">
              <div
                className="h-3 w-3 rounded-full"
                style={{ backgroundColor: COLORS[i % COLORS.length] }}
              />
              <span className="text-zinc-400">{d.competitor}</span>
            </div>
          ))}
        </div>
      </div>
    </Card>
  );
}

interface FeatureGapChartProps {
  data: AnalysisResult["featureGapData"];
}

export function FeatureGapChart({ data }: FeatureGapChartProps) {
  return (
    <Card>
      <CardHeader
        title="Feature Gap Analysis"
        subtitle="Priority gaps where competitors lead"
      />
      <div className="p-6">
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={data} layout="vertical" margin={{ left: 20 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#27272a" horizontal={false} />
            <XAxis type="number" domain={[0, 100]} stroke="#71717a" />
            <YAxis
              type="category"
              dataKey="feature"
              width={140}
              stroke="#71717a"
              tick={{ fontSize: 12 }}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: "#18181b",
                border: "1px solid #3f3f46",
                borderRadius: "8px",
              }}
            />
            <Bar dataKey="gapScore" name="Gap Score" radius={[0, 4, 4, 0]}>
              {data.map((entry, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={
                    entry.gapScore >= 85
                      ? "#ef4444"
                      : entry.gapScore >= 70
                        ? "#f59e0b"
                        : "#6366f1"
                  }
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
}

interface PricingChartProps {
  competitors: AnalysisResult["competitors"];
}

export function PricingChart({ competitors }: PricingChartProps) {
  const pricingData = competitors
    .filter((c) => c.pricing.available)
    .map((c) => {
      const proTier = c.pricing.tiers.find(
        (t) =>
          t.name.toLowerCase().includes("pro") ||
          t.name.toLowerCase().includes("business") ||
          t.name.toLowerCase().includes("growth")
      );
      const priceStr = proTier?.price ?? c.pricing.tiers[1]?.price ?? "N/A";
      const numericPrice = parseFloat(priceStr.replace(/[^0-9.]/g, "")) || 0;
      return {
        name: c.name.length > 12 ? c.name.slice(0, 12) + "…" : c.name,
        price: numericPrice,
        label: priceStr,
        model: c.pricing.model,
      };
    })
    .filter((d) => d.price > 0);

  if (pricingData.length === 0) {
    return (
      <Card>
        <CardHeader title="Pricing Comparison" subtitle="Pricing data unavailable" />
        <div className="p-6 text-center text-zinc-500">
          No comparable pricing data available for chart visualization
        </div>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader
        title="Pricing Comparison"
        subtitle="Mid-tier plan pricing (where available)"
      />
      <div className="p-6">
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={pricingData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#27272a" />
            <XAxis dataKey="name" stroke="#71717a" tick={{ fontSize: 11 }} />
            <YAxis
              stroke="#71717a"
              label={{
                value: "Price ($/mo)",
                angle: -90,
                position: "insideLeft",
                fill: "#71717a",
              }}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: "#18181b",
                border: "1px solid #3f3f46",
                borderRadius: "8px",
              }}
              formatter={(value, _, props) => [
                props.payload.label,
                "Price",
              ]}
            />
            <Bar dataKey="price" name="Monthly Price" fill="#6366f1" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
}

interface MarketLandscapeProps {
  competitors: AnalysisResult["competitors"];
}

export function MarketLandscape({ competitors }: MarketLandscapeProps) {
  const data = competitors.map((c) => ({
    name: c.name.length > 15 ? c.name.slice(0, 15) + "…" : c.name,
    features: c.keyFeatures.length,
    offerings: c.offerings.length,
    threat:
      c.threatLevel === "high" ? 3 : c.threatLevel === "medium" ? 2 : 1,
  }));

  return (
    <Card>
      <CardHeader
        title="Market Landscape Overview"
        subtitle="Competitive breadth comparison"
      />
      <div className="p-6">
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="#27272a" />
            <XAxis dataKey="name" stroke="#71717a" tick={{ fontSize: 11 }} />
            <YAxis stroke="#71717a" />
            <Tooltip
              contentStyle={{
                backgroundColor: "#18181b",
                border: "1px solid #3f3f46",
                borderRadius: "8px",
              }}
            />
            <Legend />
            <Bar dataKey="features" name="Key Features" fill="#6366f1" radius={[4, 4, 0, 0]} />
            <Bar dataKey="offerings" name="Product Offerings" fill="#8b5cf6" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
}
