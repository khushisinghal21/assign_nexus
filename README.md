# Nexus — Competitive Intelligence & Lead Generation Platform

A full-stack TypeScript application that helps founders understand their competitive landscape, identify market opportunities, and discover potential customers with actionable recommendations.

## Live Application

[https://assignment-nine-liard.vercel.app](https://assignment-nine-liard.vercel.app)

## Features

### Module 1: Competitor Analysis
- Automatically identifies 5+ relevant competitors
- Detailed profiles: offerings, features, pricing, target audience, positioning
- Strengths/weaknesses analysis with threat levels
- Feature comparison matrix with priority indicators
- Side-by-side competitor comparison
- Confidence scores with evidence and source references

### Module 2: Lead Generation
- Identifies relevant companies and decision-makers
- Company details: industry, size, location, website
- Contact information: name, title, LinkedIn, email (where available)
- Conversion scores with ranking rationale
- Confidence scoring and source attribution

### Module 3: Recommendation Engine
- **Product**: Top 5 features to build, feature gaps, competitive advantages
- **Market**: Top 5 opportunities and market risks
- **Sales**: Top 5 companies to convert and decision-makers to contact
- Every recommendation includes reasoning and confidence scores

### Module 4: Founder Dashboard
- Decision-focused command center answering:
  - What should I build next?
  - Which competitors are the biggest threat?
  - Which leads should I contact first?
  - What opportunities am I missing?
  - What actions should I take today?

### Visualizations
- Feature comparison matrix
- Competitor positioning map (Innovation vs Market Presence)
- Feature gap analysis chart
- Pricing comparison chart
- Market landscape overview

### Export
- PDF report with executive summary, competitors, features, and recommendations
- CSV export for leads, competitors, and feature matrix

---

## Architecture Overview

```
┌─────────────────────────────────────────────────────────┐
│                    Frontend (Next.js)                    │
│  ┌──────────┐  ┌──────────────┐  ┌───────────────────┐ │
│  │ Landing  │  │  Dashboard   │  │  Charts/Tables    │ │
│  │  Page    │  │  (5 tabs)    │  │  (Recharts)       │ │
│  └────┬─────┘  └──────┬───────┘  └───────────────────┘ │
│       │               │                                  │
│       └───────┬───────┘                                  │
│               ▼                                          │
│        /api/analyze (POST)                               │
│        /api/analysis (GET)                               │
└───────────────┬─────────────────────────────────────────┘
                │
┌───────────────▼─────────────────────────────────────────┐
│                   Backend Services                       │
│  ┌────────────┐  ┌──────────┐  ┌─────────────────────┐  │
│  │ Validation │  │  Cache   │  │   AI Analyzer       │  │
│  │   (Zod)    │  │ (in-mem) │  │  (OpenAI / Demo)    │  │
│  └────────────┘  └──────────┘  └─────────────────────┘  │
└─────────────────────────────────────────────────────────┘
```

### Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | Next.js 16, React 19, TypeScript, Tailwind CSS 4 |
| Backend | Next.js API Routes (TypeScript) |
| AI | Google Gemini (gemini-2.0-flash) |
| Charts | Recharts |
| Validation | Zod |
| Export | jsPDF, jsPDF-AutoTable |
| Icons | Lucide React |
| Deployment | Vercel |

### Project Structure

```
src/
├── app/
│   ├── api/
│   │   ├── analyze/route.ts    # Main analysis endpoint
│   │   └── analysis/route.ts   # Fetch cached analysis by ID
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx                # Landing + dashboard router
├── components/
│   ├── charts/                 # Recharts visualizations
│   ├── ui/shared.tsx           # Reusable UI primitives
│   ├── AnalysisForm.tsx        # Input form
│   ├── CompetitorCards.tsx     # Expandable competitor profiles
│   ├── DashboardView.tsx       # Tabbed dashboard shell
│   ├── ExportButtons.tsx       # CSV/PDF export
│   ├── FeatureMatrix.tsx       # Feature comparison table
│   ├── FounderDashboard.tsx    # Module 4 command center
│   ├── LeadsTable.tsx          # Lead generation table
│   └── RecommendationsSection.tsx
└── lib/
    ├── ai/
    │   ├── analyzer.ts         # OpenAI integration
    │   └── demo-data.ts        # Demo mode fallback
    ├── cache.ts                # In-memory caching + dedup
    ├── export.ts               # CSV/PDF generation
    ├── types.ts                # Shared TypeScript types
    └── validation.ts           # Input sanitization (Zod)
```

### Key Design Decisions

1. **Single Next.js App**: Full-stack TypeScript in one deployable unit, ideal for Vercel
2. **Demo Mode**: Works without API keys using realistic sample data — ensures evaluators can test immediately
3. **In-Memory Cache**: 30-minute TTL with duplicate request prevention for efficient API usage
4. **Structured AI Output**: JSON schema prompts ensure consistent, typed responses from OpenAI
5. **Graceful Degradation**: AI failures fall back to demo data; invalid inputs return clear errors
6. **Explainability First**: Every insight tagged as Verified, Inference, or Assumption with confidence scores

---

## Setup Instructions

### Prerequisites
- Node.js 18+
- npm
- Google Gemini API key (optional — demo mode works without it)

### Local Development

```bash
# Clone the repository
git clone <your-repo-url>
cd assignment

# Install dependencies
npm install

# Copy environment variables (optional)
cp .env.example .env.local
# Add your GOOGLE_GEMINI_API_KEY to .env.local for live AI analysis

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Environment Variables

| Variable | Required | Description |
|----------|----------|-------------|
| `GOOGLE_GEMINI_API_KEY` | No | Gemini API key for live AI analysis |
| `GEMINI_MODEL` | No | Model to use (default: `gemini-2.0-flash`) |

### Deploy to Vercel

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Set environment variable in Vercel dashboard
# GOOGLE_GEMINI_API_KEY=your-gemini-key-here
```

Or connect your GitHub repository to Vercel for automatic deployments.

---

## Assumptions

1. **AI-Powered Analysis**: Competitor and lead data is generated via Google Gemini based on its training data. Without live web scraping APIs, some data (especially contact emails and LinkedIn profiles) are AI-inferred and marked accordingly with confidence scores.

2. **Demo Mode**: When no `GOOGLE_GEMINI_API_KEY` is set, the app uses realistic demo data personalized to the user's input. This ensures the app is fully functional for evaluation without requiring API credentials.

3. **In-Memory Cache**: Analysis results are cached in server memory (30-minute TTL). In a production environment, this would be replaced with Redis or a database for persistence across serverless function invocations.

4. **Lead Data Accuracy**: Business emails and LinkedIn profiles for leads are AI-generated suggestions based on typical patterns. Users should verify contact information before outreach. All such data is marked as "Inference" or "Assumption" insight types.

5. **Pricing Data**: Competitor pricing is based on publicly known information in the AI's training data and may not reflect current pricing. Users should verify on competitor websites.

6. **No Authentication**: The assignment focuses on analysis capabilities. A production version would include user accounts, saved analyses, and team collaboration.

7. **Rate Limiting**: Basic duplicate-request prevention is implemented. Production would add proper rate limiting middleware.

---

## Reliability & Error Handling

- Invalid URLs, empty inputs, and malformed JSON return clear 400 errors
- AI API failures gracefully fall back to demo analysis
- Network errors display user-friendly messages with retry option
- Missing pricing/contact data handled with "unavailable" states
- Duplicate concurrent requests deduplicated via in-flight promise cache

## Security

- Input sanitization strips HTML/script tags
- API keys stored in environment variables only
- URL validation restricts to http/https protocols
- No sensitive data exposed in client-side code

---

## License

Built for the Nexus Internship Assignment.
