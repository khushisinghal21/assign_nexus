import type {
  AnalysisResult,
  ConfidenceInsight,
  Recommendation,
  Competitor,
  Lead,
  ComparisonAnalysis,
  FounderActions,
  ProductRecommendations,
  MarketRecommendations,
  SalesRecommendations,
  InsightType,
} from "../types";

const DEFAULT_CONFIDENCE: ConfidenceInsight = {
  score: 70,
  evidence: "AI-generated insight based on competitive analysis",
  sources: [{ label: "AI analysis", type: "inference" }],
  insightType: "inference",
};

function asInsightType(value: unknown): InsightType {
  if (value === "verified" || value === "assumption") return value;
  return "inference";
}

function normalizeConfidence(raw: unknown, fallbackEvidence?: string): ConfidenceInsight {
  if (!raw || typeof raw !== "object") {
    return {
      ...DEFAULT_CONFIDENCE,
      evidence: fallbackEvidence ?? DEFAULT_CONFIDENCE.evidence,
    };
  }

  const c = raw as Partial<ConfidenceInsight>;
  const sources = Array.isArray(c.sources)
    ? c.sources.map((s) => ({
        label: typeof s?.label === "string" ? s.label : "Source",
        url: typeof s?.url === "string" ? s.url : undefined,
        type: asInsightType(s?.type),
      }))
    : DEFAULT_CONFIDENCE.sources;

  return {
    score:
      typeof c.score === "number"
        ? Math.min(100, Math.max(0, c.score))
        : DEFAULT_CONFIDENCE.score,
    evidence:
      typeof c.evidence === "string" && c.evidence.trim()
        ? c.evidence
        : (fallbackEvidence ?? DEFAULT_CONFIDENCE.evidence),
    sources,
    insightType: asInsightType(c.insightType),
  };
}

function normalizeRecommendation(raw: unknown, index: number): Recommendation {
  const r = (raw && typeof raw === "object" ? raw : {}) as Partial<Recommendation>;
  const title = typeof r.title === "string" ? r.title : `Recommendation ${index + 1}`;
  const reasoning =
    typeof r.reasoning === "string" && r.reasoning.trim()
      ? r.reasoning
      : "Based on competitive landscape analysis";

  return {
    title,
    description:
      typeof r.description === "string" ? r.description : title,
    reasoning,
    priority: typeof r.priority === "number" ? r.priority : index + 1,
    confidence: normalizeConfidence(r.confidence, reasoning),
  };
}

function normalizeRecommendations(raw: unknown): Recommendation[] {
  if (!Array.isArray(raw)) return [];
  return raw.map((item, i) => normalizeRecommendation(item, i));
}

function normalizeCompetitor(raw: unknown, index: number): Competitor {
  const c = (raw && typeof raw === "object" ? raw : {}) as Partial<Competitor>;
  const id = typeof c.id === "string" ? c.id : `c${index + 1}`;
  const name = typeof c.name === "string" ? c.name : `Competitor ${index + 1}`;

  const tiers = Array.isArray(c.pricing?.tiers)
    ? c.pricing.tiers.map((t) => ({
        name: typeof t?.name === "string" ? t.name : "Tier",
        price: typeof t?.price === "string" ? t.price : "N/A",
        features: Array.isArray(t?.features) ? t.features.filter(Boolean) : [],
      }))
    : [];

  const threatLevel =
    c.threatLevel === "low" || c.threatLevel === "medium" || c.threatLevel === "high"
      ? c.threatLevel
      : "medium";

  return {
    id,
    name,
    website: typeof c.website === "string" ? c.website : undefined,
    description: typeof c.description === "string" ? c.description : name,
    offerings: Array.isArray(c.offerings) ? c.offerings.filter(Boolean) : [],
    keyFeatures: Array.isArray(c.keyFeatures) ? c.keyFeatures.filter(Boolean) : [],
    pricing: {
      model: typeof c.pricing?.model === "string" ? c.pricing.model : "Unknown",
      tiers,
      available: c.pricing?.available !== false && tiers.length > 0,
    },
    targetAudience: typeof c.targetAudience === "string" ? c.targetAudience : "General market",
    positioning: typeof c.positioning === "string" ? c.positioning : name,
    valueProposition:
      typeof c.valueProposition === "string" ? c.valueProposition : name,
    strengths: Array.isArray(c.strengths) ? c.strengths.filter(Boolean) : [],
    weaknesses: Array.isArray(c.weaknesses) ? c.weaknesses.filter(Boolean) : [],
    threatLevel,
    confidence: normalizeConfidence(c.confidence, `Analysis of ${name}`),
    selectionReason:
      typeof c.selectionReason === "string"
        ? c.selectionReason
        : "Identified as a relevant market competitor",
  };
}

function normalizeLead(raw: unknown, index: number): Lead {
  const l = (raw && typeof raw === "object" ? raw : {}) as Partial<Lead>;
  const companyName =
    typeof l.companyName === "string" ? l.companyName : `Lead ${index + 1}`;

  return {
    id: typeof l.id === "string" ? l.id : `l${index + 1}`,
    companyName,
    website: typeof l.website === "string" ? l.website : undefined,
    industry: typeof l.industry === "string" ? l.industry : "Unknown",
    employeeSize: typeof l.employeeSize === "string" ? l.employeeSize : "Unknown",
    location: typeof l.location === "string" ? l.location : "Unknown",
    contactPerson: typeof l.contactPerson === "string" ? l.contactPerson : undefined,
    jobTitle: typeof l.jobTitle === "string" ? l.jobTitle : undefined,
    linkedIn: typeof l.linkedIn === "string" ? l.linkedIn : undefined,
    email: typeof l.email === "string" ? l.email : undefined,
    additionalInfo:
      typeof l.additionalInfo === "string" ? l.additionalInfo : "",
    conversionScore:
      typeof l.conversionScore === "number"
        ? Math.min(100, Math.max(0, l.conversionScore))
        : 60,
    confidence: normalizeConfidence(l.confidence, `Lead scoring for ${companyName}`),
    rankingReason:
      typeof l.rankingReason === "string"
        ? l.rankingReason
        : "Matches target customer profile",
  };
}

function normalizeComparison(raw: unknown): ComparisonAnalysis {
  const c = (raw && typeof raw === "object" ? raw : {}) as Partial<ComparisonAnalysis>;
  const summary =
    typeof c.summary === "string" ? c.summary : "Competitive analysis summary";

  return {
    summary,
    missingFeatures: Array.isArray(c.missingFeatures) ? c.missingFeatures.filter(Boolean) : [],
    recommendedFeatures: Array.isArray(c.recommendedFeatures)
      ? c.recommendedFeatures.filter(Boolean)
      : [],
    opportunities: Array.isArray(c.opportunities) ? c.opportunities.filter(Boolean) : [],
    differentiationPoints: Array.isArray(c.differentiationPoints)
      ? c.differentiationPoints.filter(Boolean)
      : [],
    adoptionImprovements: Array.isArray(c.adoptionImprovements)
      ? c.adoptionImprovements.filter(Boolean)
      : [],
    confidence: normalizeConfidence(c.confidence, summary),
  };
}

function normalizeFounderActions(raw: unknown): FounderActions {
  const f = (raw && typeof raw === "object" ? raw : {}) as Partial<FounderActions>;
  return {
    buildNext: normalizeRecommendations(f.buildNext),
    biggestThreats: normalizeRecommendations(f.biggestThreats),
    contactFirst: normalizeRecommendations(f.contactFirst),
    missedOpportunities: normalizeRecommendations(f.missedOpportunities),
    actionsToday: normalizeRecommendations(f.actionsToday),
  };
}

function normalizeProductRecommendations(raw: unknown): ProductRecommendations {
  const p = (raw && typeof raw === "object" ? raw : {}) as Partial<ProductRecommendations>;
  return {
    topFeaturesToBuild: normalizeRecommendations(p.topFeaturesToBuild),
    topFeatureGaps: normalizeRecommendations(p.topFeatureGaps),
    topCompetitiveAdvantages: normalizeRecommendations(p.topCompetitiveAdvantages),
  };
}

function normalizeMarketRecommendations(raw: unknown): MarketRecommendations {
  const m = (raw && typeof raw === "object" ? raw : {}) as Partial<MarketRecommendations>;
  return {
    topOpportunities: normalizeRecommendations(m.topOpportunities),
    topRisks: normalizeRecommendations(m.topRisks),
  };
}

function normalizeSalesRecommendations(raw: unknown): SalesRecommendations {
  const s = (raw && typeof raw === "object" ? raw : {}) as Partial<SalesRecommendations>;
  return {
    topCompaniesToConvert: normalizeRecommendations(s.topCompaniesToConvert),
    topDecisionMakers: normalizeRecommendations(s.topDecisionMakers),
  };
}

export function normalizeAnalysisResult(
  raw: Partial<AnalysisResult>,
  input: AnalysisResult["input"]
): AnalysisResult {
  const competitors = Array.isArray(raw.competitors)
    ? raw.competitors.map((c, i) => normalizeCompetitor(c, i))
    : [];

  return {
    id: raw.id ?? "",
    createdAt: raw.createdAt ?? new Date().toISOString(),
    input,
    productSummary:
      typeof raw.productSummary === "string"
        ? raw.productSummary
        : "Competitive analysis complete.",
    competitors,
    featureMatrix: Array.isArray(raw.featureMatrix)
      ? raw.featureMatrix.map((row) => ({
          feature: typeof row?.feature === "string" ? row.feature : "Feature",
          ourProduct:
            row?.ourProduct === true || row?.ourProduct === "partial"
              ? row.ourProduct
              : false,
          competitors:
            row?.competitors && typeof row.competitors === "object"
              ? row.competitors
              : {},
          priority:
            row?.priority === "high" || row?.priority === "low"
              ? row.priority
              : "medium",
        }))
      : [],
    comparisonAnalysis: normalizeComparison(raw.comparisonAnalysis),
    productRecommendations: normalizeProductRecommendations(raw.productRecommendations),
    marketRecommendations: normalizeMarketRecommendations(raw.marketRecommendations),
    salesRecommendations: normalizeSalesRecommendations(raw.salesRecommendations),
    founderActions: normalizeFounderActions(raw.founderActions),
    leads: Array.isArray(raw.leads)
      ? raw.leads.map((l, i) => normalizeLead(l, i))
      : [],
    positioningData: Array.isArray(raw.positioningData)
      ? raw.positioningData.map((p) => ({
          competitor: typeof p?.competitor === "string" ? p.competitor : "Unknown",
          innovation: typeof p?.innovation === "number" ? p.innovation : 50,
          marketPresence: typeof p?.marketPresence === "number" ? p.marketPresence : 50,
          pricing: typeof p?.pricing === "number" ? p.pricing : 50,
        }))
      : [],
    featureGapData: Array.isArray(raw.featureGapData)
      ? raw.featureGapData.map((g) => ({
          feature: typeof g?.feature === "string" ? g.feature : "Feature",
          gapScore: typeof g?.gapScore === "number" ? g.gapScore : 50,
          competitorCount:
            typeof g?.competitorCount === "number" ? g.competitorCount : 0,
        }))
      : [],
  };
}
