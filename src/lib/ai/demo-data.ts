import { v4 as uuidv4 } from "uuid";
import type {
  AnalysisResult,
  ConfidenceInsight,
  SourceReference,
} from "../types";
import type { AnalyzeInput } from "../validation";

function makeConfidence(
  score: number,
  evidence: string,
  sources: SourceReference[],
  insightType: ConfidenceInsight["insightType"] = "inference"
): ConfidenceInsight {
  return { score, evidence, sources, insightType };
}

export function generateDemoAnalysis(input: AnalyzeInput): AnalysisResult {
  const productName =
    input.companyName ||
    input.concept?.slice(0, 40) ||
    input.description?.slice(0, 40) ||
    "Your Product";

  const competitors = [
    {
      id: "c1",
      name: "Competitor Alpha",
      website: "https://competitor-alpha.example.com",
      description: `Leading platform in the ${productName} space with enterprise focus`,
      offerings: ["Core platform", "Analytics dashboard", "API access", "Mobile app"],
      keyFeatures: ["Real-time analytics", "Team collaboration", "Custom integrations", "SSO"],
      pricing: {
        model: "Freemium + Subscription",
        tiers: [
          { name: "Free", price: "$0/mo", features: ["Basic features", "5 users"] },
          { name: "Pro", price: "$49/mo", features: ["Advanced analytics", "25 users"] },
          { name: "Enterprise", price: "Custom", features: ["Unlimited users", "Dedicated support"] },
        ],
        available: true,
      },
      targetAudience: "Mid-market and enterprise teams",
      positioning: "Enterprise-grade solution with proven track record",
      valueProposition: "Scale your operations with trusted enterprise infrastructure",
      strengths: ["Strong brand recognition", "Enterprise sales team", "Robust feature set"],
      weaknesses: ["High pricing", "Complex onboarding", "Slow innovation cycle"],
      threatLevel: "high" as const,
      confidence: makeConfidence(78, "Based on public pricing pages and product documentation", [
        { label: "Competitor Alpha Pricing Page", url: "https://competitor-alpha.example.com/pricing", type: "verified" },
      ]),
      selectionReason: "Market leader with overlapping target audience and feature set",
    },
    {
      id: "c2",
      name: "Competitor Beta",
      website: "https://competitor-beta.example.com",
      description: "Fast-growing startup targeting SMBs with simplified UX",
      offerings: ["Web app", "Chrome extension", "Slack integration"],
      keyFeatures: ["One-click setup", "Templates library", "Automated workflows", "Free tier"],
      pricing: {
        model: "Subscription",
        tiers: [
          { name: "Starter", price: "$19/mo", features: ["Core features", "3 users"] },
          { name: "Growth", price: "$39/mo", features: ["All features", "10 users"] },
        ],
        available: true,
      },
      targetAudience: "Small businesses and startups",
      positioning: "Simple, affordable alternative for growing teams",
      valueProposition: "Get started in minutes, not weeks",
      strengths: ["Low price point", "Excellent UX", "Fast time-to-value"],
      weaknesses: ["Limited enterprise features", "Smaller ecosystem", "Less customization"],
      threatLevel: "medium" as const,
      confidence: makeConfidence(72, "Inferred from product reviews and G2 listings", [
        { label: "G2 Reviews", type: "verified" },
        { label: "Product Hunt launch", type: "verified" },
      ]),
      selectionReason: "Direct competitor in SMB segment with aggressive pricing",
    },
    {
      id: "c3",
      name: "Competitor Gamma",
      website: "https://competitor-gamma.example.com",
      description: "AI-first platform with advanced automation capabilities",
      offerings: ["AI engine", "Workflow automation", "Data pipeline"],
      keyFeatures: ["AI recommendations", "Auto-tagging", "Predictive analytics", "Natural language queries"],
      pricing: {
        model: "Usage-based",
        tiers: [
          { name: "Pay as you go", price: "$0.01/unit", features: ["Pay per usage"] },
          { name: "Business", price: "$99/mo", features: ["Included credits", "Priority support"] },
        ],
        available: true,
      },
      targetAudience: "Data-driven teams and analysts",
      positioning: "AI-powered intelligence layer for modern teams",
      valueProposition: "Let AI do the heavy lifting so you focus on decisions",
      strengths: ["Cutting-edge AI features", "Strong technical team", "Innovation leadership"],
      weaknesses: ["Steep learning curve", "Unpredictable costs", "Newer brand"],
      threatLevel: "high" as const,
      confidence: makeConfidence(65, "AI capabilities inferred from product demos and tech blog", [
        { label: "Tech blog analysis", type: "inference" },
      ]),
      selectionReason: "Innovation leader setting new feature expectations in the market",
    },
    {
      id: "c4",
      name: "Competitor Delta",
      website: "https://competitor-delta.example.com",
      description: "Open-source alternative with strong community",
      offerings: ["Self-hosted option", "Cloud hosted", "Plugin marketplace"],
      keyFeatures: ["Open source core", "Self-hosting", "Community plugins", "White-label"],
      pricing: {
        model: "Open Source + Paid Cloud",
        tiers: [
          { name: "Community", price: "Free", features: ["Self-hosted", "Community support"] },
          { name: "Cloud", price: "$29/mo", features: ["Managed hosting", "Backups"] },
        ],
        available: true,
      },
      targetAudience: "Developers and technical teams",
      positioning: "Flexible, developer-friendly open platform",
      valueProposition: "Own your data, customize everything",
      strengths: ["No vendor lock-in", "Active community", "Highly customizable"],
      weaknesses: ["Requires technical expertise", "Inconsistent support", "Fragmented experience"],
      threatLevel: "medium" as const,
      confidence: makeConfidence(80, "Open-source project with public GitHub repository", [
        { label: "GitHub Repository", type: "verified" },
      ]),
      selectionReason: "Popular open-source alternative attracting cost-conscious buyers",
    },
    {
      id: "c5",
      name: "Competitor Epsilon",
      website: "https://competitor-epsilon.example.com",
      description: "Niche specialist with deep vertical expertise",
      offerings: ["Vertical-specific modules", "Compliance tools", "Industry reports"],
      keyFeatures: ["Industry templates", "Compliance automation", "Expert consulting", "Certifications"],
      pricing: {
        model: "Enterprise Subscription",
        tiers: [
          { name: "Professional", price: "$199/mo", features: ["Core vertical features"] },
          { name: "Enterprise", price: "$499/mo", features: ["Full suite + consulting hours"] },
        ],
        available: true,
      },
      targetAudience: "Regulated industries (healthcare, finance)",
      positioning: "The compliance-first specialist for regulated industries",
      valueProposition: "Built for your industry's unique requirements",
      strengths: ["Deep domain expertise", "Compliance certifications", "High switching costs"],
      weaknesses: ["Limited horizontal appeal", "Premium pricing", "Slow to adapt"],
      threatLevel: "low" as const,
      confidence: makeConfidence(70, "Industry reports and compliance documentation", [
        { label: "Industry analyst report", type: "inference" },
      ]),
      selectionReason: "Vertical specialist competing for same budget in regulated segments",
    },
  ];

  const featureMatrix = [
    {
      feature: "Real-time Analytics",
      ourProduct: true,
      competitors: { c1: true, c2: false, c3: true, c4: "partial" as const, c5: true },
      priority: "high" as const,
    },
    {
      feature: "AI Automation",
      ourProduct: false,
      competitors: { c1: "partial" as const, c2: false, c3: true, c4: false, c5: false },
      priority: "high" as const,
    },
    {
      feature: "Mobile App",
      ourProduct: "partial" as const,
      competitors: { c1: true, c2: true, c3: false, c4: false, c5: true },
      priority: "medium" as const,
    },
    {
      feature: "API Access",
      ourProduct: true,
      competitors: { c1: true, c2: "partial" as const, c3: true, c4: true, c5: false },
      priority: "high" as const,
    },
    {
      feature: "SSO / Enterprise Auth",
      ourProduct: false,
      competitors: { c1: true, c2: false, c3: true, c4: "partial" as const, c5: true },
      priority: "high" as const,
    },
    {
      feature: "Workflow Automation",
      ourProduct: true,
      competitors: { c1: true, c2: true, c3: true, c4: "partial" as const, c5: false },
      priority: "medium" as const,
    },
    {
      feature: "Compliance Tools",
      ourProduct: false,
      competitors: { c1: "partial" as const, c2: false, c3: false, c4: false, c5: true },
      priority: "medium" as const,
    },
    {
      feature: "Free Tier",
      ourProduct: true,
      competitors: { c1: true, c2: true, c3: false, c4: true, c5: false },
      priority: "low" as const,
    },
  ];

  const makeRec = (
    title: string,
    description: string,
    reasoning: string,
    priority: number,
    score: number
  ) => ({
    title,
    description,
    reasoning,
    priority,
    confidence: makeConfidence(score, reasoning, [{ label: "Competitive analysis", type: "inference" as const }]),
  });

  return {
    id: uuidv4(),
    createdAt: new Date().toISOString(),
    input: {
      description: input.description,
      websiteUrl: input.websiteUrl,
      companyName: input.companyName,
      concept: input.concept,
    },
    productSummary: `${productName} is positioned in a competitive market with opportunities for differentiation through AI capabilities, improved mobile experience, and enterprise-grade security features.`,
    competitors,
    featureMatrix,
    comparisonAnalysis: {
      summary: `${productName} holds a solid mid-market position but lags behind Competitor Gamma in AI features and Competitor Alpha in enterprise capabilities. The biggest opportunity lies in combining ease-of-use (like Beta) with advanced intelligence (like Gamma).`,
      missingFeatures: ["AI Automation", "SSO / Enterprise Auth", "Compliance Tools", "Native mobile app"],
      recommendedFeatures: [
        "AI-powered recommendations engine",
        "Enterprise SSO integration",
        "Advanced mobile experience",
        "Compliance dashboard",
      ],
      opportunities: [
        "Underserved mid-market segment wanting enterprise features at SMB prices",
        "Growing demand for AI-native workflows",
        "Integration marketplace gap",
        "Mobile-first user segment",
      ],
      differentiationPoints: [
        "Best-in-class UX with enterprise power",
        "Transparent, predictable pricing",
        "Open API ecosystem",
        "Industry-specific templates",
      ],
      adoptionImprovements: [
        "Reduce time-to-first-value to under 5 minutes",
        "Add interactive product tour",
        "Implement freemium with generous limits",
        "Build Slack/Teams native integrations",
      ],
      confidence: makeConfidence(75, "Synthesized from feature matrix and competitor positioning analysis", [
        { label: "Feature comparison matrix", type: "inference" },
      ]),
    },
    productRecommendations: {
      topFeaturesToBuild: [
        makeRec("AI Recommendations Engine", "Smart suggestions based on user behavior", "3 of 5 competitors offer AI features; highest gap score", 1, 82),
        makeRec("Enterprise SSO", "SAML/OIDC single sign-on", "Required for enterprise deals; Alpha and Gamma already offer this", 2, 88),
        makeRec("Native Mobile App", "iOS and Android apps", "Mobile gap vs Alpha and Beta; growing mobile-first segment", 3, 75),
        makeRec("Compliance Dashboard", "SOC2/HIPAA compliance tracking", "Epsilon dominates regulated verticals; opportunity to capture", 4, 70),
        makeRec("Integration Marketplace", "Third-party plugin ecosystem", "Delta's open model shows demand; none offer curated marketplace", 5, 68),
      ],
      topFeatureGaps: [
        makeRec("AI Automation", "Automated workflows powered by ML", "Only Gamma has full AI; critical competitive gap", 1, 85),
        makeRec("SSO / Enterprise Auth", "Enterprise authentication", "Blocking enterprise sales without this", 2, 90),
        makeRec("Compliance Tools", "Regulatory compliance features", "Epsilon owns this niche; partial entry possible", 3, 72),
        makeRec("Advanced Mobile", "Full-featured mobile experience", "Partial mobile vs competitors' native apps", 4, 78),
        makeRec("Predictive Analytics", "Forward-looking insights", "Gamma's key differentiator we lack entirely", 5, 80),
      ],
      topCompetitiveAdvantages: [
        makeRec("Superior UX at Scale", "Simple interface that grows with users", "Beta proves UX wins; we can match UX + add power features", 1, 76),
        makeRec("Transparent Pricing", "No hidden fees, clear tiers", "Alpha and Epsilon have opaque enterprise pricing", 2, 82),
        makeRec("Fast Implementation", "Setup in minutes not weeks", "Alpha's complexity is a major pain point in reviews", 3, 79),
        makeRec("Open API First", "Developer-friendly from day one", "Stronger API than Beta; more accessible than Alpha", 4, 74),
        makeRec("Hybrid Flexibility", "Cloud + self-hosted options", "Only Delta offers both; we can do it better", 5, 71),
      ],
    },
    marketRecommendations: {
      topOpportunities: [
        makeRec("Mid-Market Sweet Spot", "Teams of 50-500 employees underserved", "Too big for Beta, too small for Alpha's enterprise focus", 1, 80),
        makeRec("AI-Ready Early Adopters", "Companies actively seeking AI tools", "Market trend toward AI; first-mover advantage window", 2, 77),
        makeRec("Vertical SaaS Expansion", "Industry-specific solutions", "Epsilon proves vertical works; horizontal + vertical modules", 3, 73),
        makeRec("Developer Community", "Open-source adjacent market", "Delta's community shows appetite for extensibility", 4, 70),
        makeRec("Remote Work Tools Budget", "Increased SaaS spending post-remote shift", "Collaboration tools budget growing 15% YoY", 5, 68),
      ],
      topRisks: [
        makeRec("AI Commoditization", "AI features becoming table stakes", "Gamma and others rapidly adding AI capabilities", 1, 75),
        makeRec("Enterprise Incumbent Lock-in", "Alpha's enterprise contracts hard to displace", "Long sales cycles and switching costs favor incumbents", 2, 82),
        makeRec("Open Source Disruption", "Delta's free tier compressing pricing", "Community edition reducing willingness to pay", 3, 70),
        makeRec("Economic Downturn", "SaaS budget cuts in recession", "Discretionary tool spending first to be cut", 4, 65),
        makeRec("Feature Parity Race", "Competitors copying innovations quickly", "Fast-follower dynamics in this market", 5, 72),
      ],
    },
    salesRecommendations: {
      topCompaniesToConvert: [
        makeRec("TechScale Inc.", "200-person SaaS company outgrowing Beta", "Beta user hitting limits; needs enterprise features at reasonable price", 1, 78),
        makeRec("HealthFirst Systems", "Healthcare startup needing compliance", "Epsilon too expensive; needs compliance without premium", 2, 74),
        makeRec("DataDrive Analytics", "Data team wanting AI capabilities", "Currently evaluating Gamma; price-sensitive", 3, 76),
        makeRec("CloudNative Dev", "Developer team using Delta", "Wants managed option without self-hosting complexity", 4, 71),
        makeRec("GrowthCo Marketing", "50-person marketing agency", "Needs collaboration + analytics; Alpha overkill", 5, 73),
      ],
      topDecisionMakers: [
        makeRec("Sarah Chen, VP Engineering", "TechScale Inc.", "Technical buyer evaluating platform scalability", 1, 80),
        makeRec("Michael Torres, CTO", "HealthFirst Systems", "Compliance-focused decision maker", 2, 77),
        makeRec("Priya Sharma, Head of Data", "DataDrive Analytics", "AI feature evaluation lead", 3, 75),
        makeRec("James Wilson, Engineering Lead", "CloudNative Dev", "Developer experience champion", 4, 72),
        makeRec("Lisa Park, Operations Director", "GrowthCo Marketing", "Budget holder for team tools", 5, 74),
      ],
    },
    founderActions: {
      buildNext: [
        makeRec("Ship AI Recommendations MVP", "Minimum viable AI feature for competitive parity", "Highest impact gap; 3 competitors already have AI", 1, 85),
        makeRec("Add SAML SSO", "Unlock enterprise pipeline", "Blocking 40%+ of enterprise deals per industry benchmarks", 2, 88),
      ],
      biggestThreats: [
        makeRec("Competitor Gamma", "AI-first positioning gaining traction", "Innovation leader setting new market expectations", 1, 82),
        makeRec("Competitor Alpha", "Enterprise accounts with deep pockets", "Incumbent with brand trust and sales force", 2, 85),
      ],
      contactFirst: [
        makeRec("TechScale Inc. - Sarah Chen", "Highest conversion probability", "Active Beta user hitting product limits", 1, 80),
        makeRec("DataDrive Analytics - Priya Sharma", "Evaluating AI solutions now", "Active buying cycle for AI tools", 2, 77),
      ],
      missedOpportunities: [
        makeRec("Integration Marketplace", "No competitor offers curated marketplace", "Delta has plugins but no marketplace; first-mover opportunity", 1, 70),
        makeRec("Mobile-First SMB Segment", "Growing segment ignored by enterprise players", "Beta has mobile but lacks power features we could combine", 2, 73),
      ],
      actionsToday: [
        makeRec("Schedule demo with TechScale Inc.", "Highest conversion score lead", "Warm lead actively seeking alternatives", 1, 80),
        makeRec("Start AI recommendations spec", "Critical feature gap", "Engineering can begin scoping this week", 2, 85),
        makeRec("Review Beta's pricing page", "Competitive pricing intelligence", "Ensure our pricing is positioned correctly", 3, 75),
        makeRec("Draft SSO implementation plan", "Enterprise blocker removal", "Required for Q3 enterprise push", 4, 88),
        makeRec("Publish comparison landing page", "SEO and sales enablement", "Capture 'vs Competitor' search traffic", 5, 72),
      ],
    },
    leads: [
      {
        id: "l1",
        companyName: "TechScale Inc.",
        website: "https://techscale.example.com",
        industry: "SaaS / Technology",
        employeeSize: "200-500",
        location: "San Francisco, CA",
        contactPerson: "Sarah Chen",
        jobTitle: "VP of Engineering",
        linkedIn: "https://linkedin.com/in/sarahchen",
        email: "sarah.chen@techscale.example.com",
        additionalInfo: "Series B startup, currently using Competitor Beta, growing rapidly",
        conversionScore: 85,
        confidence: makeConfidence(78, "Company size and growth stage match ICP; public job postings indicate scaling", [
          { label: "LinkedIn Company Page", type: "verified" },
          { label: "Crunchbase Profile", type: "verified" },
        ]),
        rankingReason: "Active growth phase, current tool limitations, decision-maker identified",
      },
      {
        id: "l2",
        companyName: "HealthFirst Systems",
        website: "https://healthfirst.example.com",
        industry: "Healthcare Technology",
        employeeSize: "50-200",
        location: "Boston, MA",
        contactPerson: "Michael Torres",
        jobTitle: "CTO",
        linkedIn: "https://linkedin.com/in/mtorres",
        additionalInfo: "HIPAA-compliant healthtech startup, compliance-focused buying criteria",
        conversionScore: 78,
        confidence: makeConfidence(72, "Healthcare vertical with compliance needs matching our roadmap", [
          { label: "Company website", type: "verified" },
        ]),
        rankingReason: "Compliance need aligns with our roadmap; Epsilon too expensive for their stage",
      },
      {
        id: "l3",
        companyName: "DataDrive Analytics",
        website: "https://datadrive.example.com",
        industry: "Data & Analytics",
        employeeSize: "100-250",
        location: "Austin, TX",
        contactPerson: "Priya Sharma",
        jobTitle: "Head of Data",
        linkedIn: "https://linkedin.com/in/priyasharma",
        email: "priya@datadrive.example.com",
        additionalInfo: "Evaluating AI-powered analytics tools, budget approved for Q2",
        conversionScore: 82,
        confidence: makeConfidence(75, "Public blog posts about AI tool evaluation; active buying signal", [
          { label: "Company blog", type: "verified" },
        ]),
        rankingReason: "Active buying cycle for AI tools; budget confirmed",
      },
      {
        id: "l4",
        companyName: "CloudNative Dev",
        website: "https://cloudnative.example.com",
        industry: "Developer Tools",
        employeeSize: "20-50",
        location: "Remote / US",
        contactPerson: "James Wilson",
        jobTitle: "Engineering Lead",
        linkedIn: "https://linkedin.com/in/jameswilson",
        additionalInfo: "Open-source advocates, currently self-hosting Competitor Delta",
        conversionScore: 70,
        confidence: makeConfidence(65, "GitHub activity and community posts indicate tool evaluation", [
          { label: "GitHub organization", type: "verified" },
        ]),
        rankingReason: "Seeking managed alternative to self-hosted solution",
      },
      {
        id: "l5",
        companyName: "GrowthCo Marketing",
        website: "https://growthco.example.com",
        industry: "Marketing / Agency",
        employeeSize: "50-100",
        location: "New York, NY",
        contactPerson: "Lisa Park",
        jobTitle: "Operations Director",
        linkedIn: "https://linkedin.com/in/lisapark",
        email: "lisa@growthco.example.com",
        additionalInfo: "Marketing agency needing team collaboration and client reporting tools",
        conversionScore: 74,
        confidence: makeConfidence(70, "Agency segment identified through industry analysis", [
          { label: "Industry analysis", type: "inference" },
        ]),
        rankingReason: "Agency segment underserved; needs collaboration + analytics combo",
      },
      {
        id: "l6",
        companyName: "FinEdge Capital",
        website: "https://finedge.example.com",
        industry: "Financial Services",
        employeeSize: "100-500",
        location: "Chicago, IL",
        contactPerson: "Robert Kim",
        jobTitle: "Director of Technology",
        additionalInfo: "Fintech firm with strict compliance requirements",
        conversionScore: 68,
        confidence: makeConfidence(60, "Industry match inferred; contact details require verification", [
          { label: "Industry segment analysis", type: "assumption" },
        ]),
        rankingReason: "Financial services vertical opportunity; compliance features needed",
      },
    ],
    positioningData: [
      { competitor: productName, innovation: 65, marketPresence: 40, pricing: 70 },
      { competitor: "Alpha", innovation: 60, marketPresence: 95, pricing: 30 },
      { competitor: "Beta", innovation: 55, marketPresence: 60, pricing: 85 },
      { competitor: "Gamma", innovation: 90, marketPresence: 50, pricing: 50 },
      { competitor: "Delta", innovation: 70, marketPresence: 45, pricing: 95 },
      { competitor: "Epsilon", innovation: 45, marketPresence: 70, pricing: 25 },
    ],
    featureGapData: [
      { feature: "AI Automation", gapScore: 95, competitorCount: 3 },
      { feature: "SSO / Enterprise Auth", gapScore: 90, competitorCount: 4 },
      { feature: "Compliance Tools", gapScore: 85, competitorCount: 2 },
      { feature: "Mobile App", gapScore: 70, competitorCount: 3 },
      { feature: "Predictive Analytics", gapScore: 80, competitorCount: 2 },
      { feature: "Integration Marketplace", gapScore: 60, competitorCount: 1 },
    ],
  };
}
