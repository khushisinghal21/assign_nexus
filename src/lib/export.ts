import type { AnalysisResult, Lead } from "./types";

function escapeCsvField(value: string): string {
  if (value.includes(",") || value.includes('"') || value.includes("\n")) {
    return `"${value.replace(/"/g, '""')}"`;
  }
  return value;
}

export function exportLeadsCsv(leads: Lead[]): string {
  const headers = [
    "Company Name",
    "Website",
    "Industry",
    "Employee Size",
    "Location",
    "Contact Person",
    "Job Title",
    "LinkedIn",
    "Email",
    "Conversion Score",
    "Confidence Score",
    "Ranking Reason",
    "Additional Info",
  ];

  const rows = leads.map((lead) =>
    [
      lead.companyName,
      lead.website ?? "",
      lead.industry,
      lead.employeeSize,
      lead.location,
      lead.contactPerson ?? "",
      lead.jobTitle ?? "",
      lead.linkedIn ?? "",
      lead.email ?? "",
      String(lead.conversionScore),
      String(lead.confidence.score),
      lead.rankingReason,
      lead.additionalInfo,
    ]
      .map(escapeCsvField)
      .join(",")
  );

  return [headers.join(","), ...rows].join("\n");
}

export function exportCompetitorsCsv(data: AnalysisResult): string {
  const headers = [
    "Competitor",
    "Website",
    "Threat Level",
    "Target Audience",
    "Positioning",
    "Pricing Model",
    "Strengths",
    "Weaknesses",
    "Confidence Score",
  ];

  const rows = data.competitors.map((c) =>
    [
      c.name,
      c.website ?? "",
      c.threatLevel,
      c.targetAudience,
      c.positioning,
      c.pricing.model,
      c.strengths.join("; "),
      c.weaknesses.join("; "),
      String(c.confidence.score),
    ]
      .map(escapeCsvField)
      .join(",")
  );

  return [headers.join(","), ...rows].join("\n");
}

export function exportFeatureMatrixCsv(data: AnalysisResult): string {
  const competitorIds = data.competitors.map((c) => c.id);
  const headers = [
    "Feature",
    "Our Product",
    ...data.competitors.map((c) => c.name),
    "Priority",
  ];

  const formatCell = (val: boolean | "partial") =>
    val === true ? "Yes" : val === "partial" ? "Partial" : "No";

  const rows = data.featureMatrix.map((row) =>
    [
      row.feature,
      formatCell(row.ourProduct),
      ...competitorIds.map((id) => formatCell(row.competitors[id] ?? false)),
      row.priority,
    ]
      .map(escapeCsvField)
      .join(",")
  );

  return [headers.join(","), ...rows].join("\n");
}

export function downloadCsv(content: string, filename: string): void {
  const blob = new Blob([content], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}

export async function exportPdf(data: AnalysisResult): Promise<void> {
  const { jsPDF } = await import("jspdf");
  const autoTable = (await import("jspdf-autotable")).default;

  const doc = new jsPDF();
  const productName =
    data.input.companyName || data.input.concept?.slice(0, 40) || "Product Analysis";

  doc.setFontSize(20);
  doc.text("Nexus Competitive Analysis Report", 14, 20);
  doc.setFontSize(12);
  doc.text(`Product: ${productName}`, 14, 30);
  doc.text(`Generated: ${new Date(data.createdAt).toLocaleDateString()}`, 14, 38);

  doc.setFontSize(14);
  doc.text("Executive Summary", 14, 50);
  doc.setFontSize(10);
  const summaryLines = doc.splitTextToSize(data.productSummary, 180);
  doc.text(summaryLines, 14, 58);

  let yPos = 58 + summaryLines.length * 5 + 10;

  doc.setFontSize(14);
  doc.text("Competitor Overview", 14, yPos);
  yPos += 6;

  autoTable(doc, {
    startY: yPos,
    head: [["Competitor", "Threat", "Positioning", "Pricing"]],
    body: data.competitors.map((c) => [
      c.name,
      c.threatLevel,
      c.positioning.slice(0, 50),
      c.pricing.model,
    ]),
    styles: { fontSize: 8 },
  });

  yPos = (doc as unknown as { lastAutoTable: { finalY: number } }).lastAutoTable.finalY + 10;

  doc.setFontSize(14);
  doc.text("Feature Comparison", 14, yPos);
  yPos += 6;

  const formatCell = (val: boolean | "partial") =>
    val === true ? "✓" : val === "partial" ? "~" : "✗";

  autoTable(doc, {
    startY: yPos,
    head: [
      [
        "Feature",
        "Ours",
        ...data.competitors.slice(0, 5).map((c) => c.name.slice(0, 12)),
      ],
    ],
    body: data.featureMatrix.map((row) => [
      row.feature,
      formatCell(row.ourProduct),
      ...data.competitors.slice(0, 5).map((c) => formatCell(row.competitors[c.id] ?? false)),
    ]),
    styles: { fontSize: 7 },
  });

  yPos = (doc as unknown as { lastAutoTable: { finalY: number } }).lastAutoTable.finalY + 10;

  if (yPos > 250) {
    doc.addPage();
    yPos = 20;
  }

  doc.setFontSize(14);
  doc.text("Top Recommendations", 14, yPos);
  yPos += 6;

  autoTable(doc, {
    startY: yPos,
    head: [["Priority", "Recommendation", "Reasoning"]],
    body: data.productRecommendations.topFeaturesToBuild.map((r) => [
      String(r.priority),
      r.title,
      r.reasoning.slice(0, 80),
    ]),
    styles: { fontSize: 8 },
  });

  doc.save(`nexus-analysis-${data.id.slice(0, 8)}.pdf`);
}
