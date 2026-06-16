"use client";

import { ExternalLink, Mail, UserRound } from "lucide-react";
import { Card, CardHeader, ConfidenceBadge } from "./ui/shared";
import type { Lead } from "@/lib/types";

interface LeadsTableProps {
  leads: Lead[];
}

export function LeadsTable({ leads }: LeadsTableProps) {
  return (
    <Card>
      <CardHeader
        title="Lead Generation"
        subtitle="Potential customers and decision-makers ranked by conversion likelihood"
      />
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-zinc-800">
              <th className="px-4 py-3 text-left font-medium text-zinc-300">
                Company
              </th>
              <th className="px-4 py-3 text-left font-medium text-zinc-300">
                Contact
              </th>
              <th className="px-4 py-3 text-left font-medium text-zinc-300 hidden md:table-cell">
                Industry
              </th>
              <th className="px-4 py-3 text-left font-medium text-zinc-300 hidden lg:table-cell">
                Size
              </th>
              <th className="px-4 py-3 text-left font-medium text-zinc-300 hidden lg:table-cell">
                Location
              </th>
              <th className="px-4 py-3 text-center font-medium text-zinc-300">
                Score
              </th>
              <th className="px-4 py-3 text-center font-medium text-zinc-300">
                Links
              </th>
            </tr>
          </thead>
          <tbody>
            {leads.map((lead, i) => (
              <tr
                key={lead.id}
                className={`border-b border-zinc-800/50 ${i % 2 === 0 ? "bg-zinc-900/30" : ""}`}
              >
                <td className="px-4 py-3">
                  <div>
                    <p className="font-medium text-zinc-200">{lead.companyName}</p>
                    {lead.website && (
                      <a
                        href={lead.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs text-indigo-400 hover:underline"
                      >
                        {lead.website.replace(/^https?:\/\//, "")}
                      </a>
                    )}
                    <p className="mt-1 text-xs text-zinc-500">{lead.rankingReason}</p>
                  </div>
                </td>
                <td className="px-4 py-3">
                  {lead.contactPerson ? (
                    <div>
                      <p className="text-zinc-300">{lead.contactPerson}</p>
                      <p className="text-xs text-zinc-500">{lead.jobTitle}</p>
                    </div>
                  ) : (
                    <span className="text-zinc-500">—</span>
                  )}
                </td>
                <td className="px-4 py-3 text-zinc-400 hidden md:table-cell">
                  {lead.industry}
                </td>
                <td className="px-4 py-3 text-zinc-400 hidden lg:table-cell">
                  {lead.employeeSize}
                </td>
                <td className="px-4 py-3 text-zinc-400 hidden lg:table-cell">
                  {lead.location}
                </td>
                <td className="px-4 py-3 text-center">
                  <div className="flex flex-col items-center gap-1">
                    <span
                      className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-bold ${
                        lead.conversionScore >= 80
                          ? "bg-emerald-500/15 text-emerald-400"
                          : lead.conversionScore >= 70
                            ? "bg-amber-500/15 text-amber-400"
                            : "bg-zinc-500/15 text-zinc-400"
                      }`}
                    >
                      {lead.conversionScore}
                    </span>
                    <ConfidenceBadge score={lead.confidence?.score ?? 70} size="sm" />
                  </div>
                </td>
                <td className="px-4 py-3">
                  <div className="flex justify-center gap-2">
                    {lead.linkedIn && (
                      <a
                        href={lead.linkedIn}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="rounded p-1.5 text-zinc-400 transition-colors hover:bg-zinc-800 hover:text-blue-400"
                        title="LinkedIn"
                      >
                        <UserRound className="h-4 w-4" />
                      </a>
                    )}
                    {lead.email && (
                      <a
                        href={`mailto:${lead.email}`}
                        className="rounded p-1.5 text-zinc-400 transition-colors hover:bg-zinc-800 hover:text-indigo-400"
                        title={lead.email}
                      >
                        <Mail className="h-4 w-4" />
                      </a>
                    )}
                    {lead.website && (
                      <a
                        href={lead.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="rounded p-1.5 text-zinc-400 transition-colors hover:bg-zinc-800 hover:text-zinc-200"
                        title="Website"
                      >
                        <ExternalLink className="h-4 w-4" />
                      </a>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}
