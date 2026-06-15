"use client";

import { Download, FileText, Users, Table } from "lucide-react";
import {
  exportLeadsCsv,
  exportCompetitorsCsv,
  exportFeatureMatrixCsv,
  downloadCsv,
  exportPdf,
} from "@/lib/export";
import type { AnalysisResult } from "@/lib/types";

interface ExportButtonsProps {
  data: AnalysisResult;
}

export function ExportButtons({ data }: ExportButtonsProps) {
  const handleExportLeads = () => {
    const csv = exportLeadsCsv(data.leads);
    downloadCsv(csv, `nexus-leads-${data.id.slice(0, 8)}.csv`);
  };

  const handleExportCompetitors = () => {
    const csv = exportCompetitorsCsv(data);
    downloadCsv(csv, `nexus-competitors-${data.id.slice(0, 8)}.csv`);
  };

  const handleExportMatrix = () => {
    const csv = exportFeatureMatrixCsv(data);
    downloadCsv(csv, `nexus-features-${data.id.slice(0, 8)}.csv`);
  };

  const handleExportPdf = async () => {
    await exportPdf(data);
  };

  return (
    <div className="flex flex-wrap gap-2">
      <button
        onClick={handleExportPdf}
        className="flex items-center gap-2 rounded-lg border border-zinc-700 bg-zinc-800/50 px-3 py-2 text-sm text-zinc-300 transition-colors hover:bg-zinc-800 hover:text-zinc-100"
      >
        <FileText className="h-4 w-4" />
        Export PDF
      </button>
      <button
        onClick={handleExportLeads}
        className="flex items-center gap-2 rounded-lg border border-zinc-700 bg-zinc-800/50 px-3 py-2 text-sm text-zinc-300 transition-colors hover:bg-zinc-800 hover:text-zinc-100"
      >
        <Users className="h-4 w-4" />
        Leads CSV
      </button>
      <button
        onClick={handleExportCompetitors}
        className="flex items-center gap-2 rounded-lg border border-zinc-700 bg-zinc-800/50 px-3 py-2 text-sm text-zinc-300 transition-colors hover:bg-zinc-800 hover:text-zinc-100"
      >
        <Download className="h-4 w-4" />
        Competitors CSV
      </button>
      <button
        onClick={handleExportMatrix}
        className="flex items-center gap-2 rounded-lg border border-zinc-700 bg-zinc-800/50 px-3 py-2 text-sm text-zinc-300 transition-colors hover:bg-zinc-800 hover:text-zinc-100"
      >
        <Table className="h-4 w-4" />
        Features CSV
      </button>
    </div>
  );
}
