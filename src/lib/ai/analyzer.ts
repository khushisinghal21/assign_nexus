import Groq from "groq-sdk";
import { v4 as uuidv4 } from "uuid";
import type { AnalysisResult } from "../types";
import type { AnalyzeInput } from "../validation";
import { generateDemoAnalysis } from "./demo-data";
import { normalizeAnalysisResult } from "./normalize";

const ANALYSIS_SCHEMA = `Return a JSON object with this exact structure:
{
  "productSummary": "string",
  "competitors": [{
    "id": "c1", "name": "string", "website": "string", "description": "string",
    "offerings": ["string"], "keyFeatures": ["string"],
    "pricing": { "model": "string", "tiers": [{"name":"string","price":"string","features":["string"]}], "available": true },
    "targetAudience": "string", "positioning": "string", "valueProposition": "string",
    "strengths": ["string"], "weaknesses": ["string"], "threatLevel": "low|medium|high",
    "confidence": { "score": 0-100, "evidence": "string", "sources": [{"label":"string","url":"string","type":"verified|inference|assumption"}], "insightType": "verified|inference|assumption" },
    "selectionReason": "string"
  }],
  "featureMatrix": [{
    "feature": "string", "ourProduct": true|false|"partial",
    "competitors": { "c1": true|false|"partial", "c2": ..., "c3": ..., "c4": ..., "c5": ... },
    "priority": "high|medium|low"
  }],
  "comparisonAnalysis": {
    "summary": "string", "missingFeatures": ["string"], "recommendedFeatures": ["string"],
    "opportunities": ["string"], "differentiationPoints": ["string"], "adoptionImprovements": ["string"],
    "confidence": { "score": 0-100, "evidence": "string", "sources": [...], "insightType": "inference" }
  },
  "productRecommendations": {
    "topFeaturesToBuild": [{"title":"string","description":"string","reasoning":"string","priority":1,"confidence":{...}}],
    "topFeatureGaps": [...], "topCompetitiveAdvantages": [...]
  },
  "marketRecommendations": { "topOpportunities": [...], "topRisks": [...] },
  "salesRecommendations": { "topCompaniesToConvert": [...], "topDecisionMakers": [...] },
  "founderActions": {
    "buildNext": [...], "biggestThreats": [...], "contactFirst": [...],
    "missedOpportunities": [...], "actionsToday": [...]
  },
  "leads": [{
    "id": "l1", "companyName": "string", "website": "string", "industry": "string",
    "employeeSize": "string", "location": "string", "contactPerson": "string",
    "jobTitle": "string", "linkedIn": "string", "email": "string",
    "additionalInfo": "string", "conversionScore": 0-100,
    "confidence": {...}, "rankingReason": "string"
  }],
  "positioningData": [{ "competitor": "string", "innovation": 0-100, "marketPresence": 0-100, "pricing": 0-100 }],
  "featureGapData": [{ "feature": "string", "gapScore": 0-100, "competitorCount": 0-5 }]
}

Include at least 5 competitors, 8 feature matrix rows, 6 leads, and 5 items in each recommendation list.
Mark insightType appropriately: "verified" for known public facts, "inference" for AI-derived conclusions, "assumption" for educated guesses.
Include confidence scores (0-100) and evidence for all major insights.`;

function buildPrompt(input: AnalyzeInput): string {
  const parts: string[] = [];
  if (input.companyName) parts.push(`Company Name: ${input.companyName}`);
  if (input.websiteUrl) parts.push(`Website: ${input.websiteUrl}`);
  if (input.description) parts.push(`Product Description: ${input.description}`);
  if (input.concept) parts.push(`Startup Concept: ${input.concept}`);

  return `You are a competitive intelligence analyst. Analyze the following product/startup and provide comprehensive competitor analysis, lead generation, and strategic recommendations.

PRODUCT INPUT:
${parts.join("\n")}

Requirements:
1. Identify at least 5 REAL competitors (use actual company names where possible)
2. Provide detailed competitor profiles with pricing, features, strengths/weaknesses
3. Create a feature comparison matrix comparing the product against all competitors
4. Generate actionable recommendations with reasoning and confidence scores
5. Identify 6+ potential customer leads with decision-maker details
6. Distinguish between verified facts, AI inferences, and assumptions
7. Include source references where possible (company websites, public data)

${ANALYSIS_SCHEMA}

Return ONLY valid JSON. No markdown fences, no extra text.`;
}

export async function runAnalysis(input: AnalyzeInput): Promise<AnalysisResult> {
  const apiKey = process.env.GROQ_API_KEY;

  if (!apiKey) {
    console.info("[Nexus] No GROQ_API_KEY set — using demo analysis mode");
    const demo = generateDemoAnalysis(input);
    return personalizeDemo(demo, input);
  }

  try {
    const groq = new Groq({ apiKey });
    const model = process.env.GROQ_MODEL ?? "llama-3.3-70b-versatile";

    const completion = await groq.chat.completions.create({
      model,
      messages: [
        {
          role: "system",
          content:
            "You are an expert competitive intelligence and market research analyst. Always respond with valid JSON only, no markdown fences.",
        },
        { role: "user", content: buildPrompt(input) },
      ],
      response_format: { type: "json_object" },
      temperature: 0.7,
      max_tokens: 8000,
    });

    const content = completion.choices[0]?.message?.content;
    if (!content) throw new Error("Empty response from AI");

    const parsed = JSON.parse(content) as Omit<AnalysisResult, "id" | "createdAt" | "input">;

    const inputPayload = {
      description: input.description,
      websiteUrl: input.websiteUrl,
      companyName: input.companyName,
      concept: input.concept,
    };

    return normalizeAnalysisResult(
      {
        ...parsed,
        id: uuidv4(),
        createdAt: new Date().toISOString(),
        input: inputPayload,
      },
      inputPayload
    );
  } catch (error) {
    console.error("[Nexus] Groq analysis failed, falling back to demo:", error);
    const demo = generateDemoAnalysis(input);
    return personalizeDemo(demo, input);
  }
}

function personalizeDemo(demo: AnalysisResult, input: AnalyzeInput): AnalysisResult {
  const name =
    input.companyName ||
    input.concept?.slice(0, 30) ||
    input.description?.slice(0, 30) ||
    "Your Product";

  return {
    ...demo,
    productSummary: demo.productSummary.replace(/Your Product/g, name),
    positioningData: demo.positioningData.map((p, i) =>
      i === 0 ? { ...p, competitor: name } : p
    ),
  };
}
