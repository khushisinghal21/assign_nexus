export type InsightType = "verified" | "inference" | "assumption";

export interface SourceReference {
  label: string;
  url?: string;
  type: InsightType;
}

export interface ConfidenceInsight {
  score: number; // 0-100
  evidence: string;
  sources: SourceReference[];
  insightType: InsightType;
}

export interface ProductInput {
  description?: string;
  websiteUrl?: string;
  companyName?: string;
  concept?: string;
}

export interface Competitor {
  id: string;
  name: string;
  website?: string;
  description: string;
  offerings: string[];
  keyFeatures: string[];
  pricing: {
    model: string;
    tiers: { name: string; price: string; features: string[] }[];
    available: boolean;
  };
  targetAudience: string;
  positioning: string;
  valueProposition: string;
  strengths: string[];
  weaknesses: string[];
  threatLevel: "low" | "medium" | "high";
  confidence: ConfidenceInsight;
  selectionReason: string;
}

export interface FeatureComparisonRow {
  feature: string;
  ourProduct: boolean | "partial";
  competitors: Record<string, boolean | "partial">;
  priority: "high" | "medium" | "low";
}

export interface ComparisonAnalysis {
  summary: string;
  missingFeatures: string[];
  recommendedFeatures: string[];
  opportunities: string[];
  differentiationPoints: string[];
  adoptionImprovements: string[];
  confidence: ConfidenceInsight;
}

export interface Recommendation {
  title: string;
  description: string;
  reasoning: string;
  priority: number;
  confidence: ConfidenceInsight;
}

export interface Lead {
  id: string;
  companyName: string;
  website?: string;
  industry: string;
  employeeSize: string;
  location: string;
  contactPerson?: string;
  jobTitle?: string;
  linkedIn?: string;
  email?: string;
  additionalInfo: string;
  conversionScore: number;
  confidence: ConfidenceInsight;
  rankingReason: string;
}

export interface ProductRecommendations {
  topFeaturesToBuild: Recommendation[];
  topFeatureGaps: Recommendation[];
  topCompetitiveAdvantages: Recommendation[];
}

export interface MarketRecommendations {
  topOpportunities: Recommendation[];
  topRisks: Recommendation[];
}

export interface SalesRecommendations {
  topCompaniesToConvert: Recommendation[];
  topDecisionMakers: Recommendation[];
}

export interface FounderActions {
  buildNext: Recommendation[];
  biggestThreats: Recommendation[];
  contactFirst: Recommendation[];
  missedOpportunities: Recommendation[];
  actionsToday: Recommendation[];
}

export interface AnalysisResult {
  id: string;
  createdAt: string;
  input: ProductInput;
  productSummary: string;
  competitors: Competitor[];
  featureMatrix: FeatureComparisonRow[];
  comparisonAnalysis: ComparisonAnalysis;
  productRecommendations: ProductRecommendations;
  marketRecommendations: MarketRecommendations;
  salesRecommendations: SalesRecommendations;
  founderActions: FounderActions;
  leads: Lead[];
  positioningData: {
    competitor: string;
    innovation: number;
    marketPresence: number;
    pricing: number;
  }[];
  featureGapData: {
    feature: string;
    gapScore: number;
    competitorCount: number;
  }[];
}

export interface AnalyzeRequest {
  description?: string;
  websiteUrl?: string;
  companyName?: string;
  concept?: string;
}

export interface AnalyzeResponse {
  success: boolean;
  data?: AnalysisResult;
  error?: string;
  cached?: boolean;
}
