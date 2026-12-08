import {
  AlignmentType,
  BorderStyle,
  Document,
  Footer,
  Header,
  ImageRun,
  Packer,
  PageBreak,
  PageNumber,
  Paragraph,
  ShadingType,
  Table,
  TableCell,
  TableLayoutType,
  TableRow,
  TextRun,
  VerticalAlign,
  WidthType,
  convertInchesToTwip,
} from 'docx';
import { AUDIT_PROCEDURES, AUDIT_TABS } from '../data/auditProcedures';
import type {
  EngagementHeader,
  ProcedureEntry,
  ProcedureStatus,
} from '../types/audit';
import {
  computeSummaryStats,
  getEntry,
  parseTeamMembers,
  resolveWordRemark,
} from './auditHelpers';
import {
  renderOverallDonutChart,
  renderSectionBreakdownBarChart,
} from './chartImages';

const NAVY = '0F172A';
const ACCENT_BLUE = '1E3A8A';
const LIGHT_SLATE = 'F8FAFC';
const SUBHEADER_BG = 'EFF6FF';
const BORDER_COLOR = 'CBD5E1';
const MUTED_TEXT = '475569';

const TABLE_BORDERS = {
  top: { style: BorderStyle.SINGLE, size: 4, color: BORDER_COLOR },
  bottom: { style: BorderStyle.SINGLE, size: 4, color: BORDER_COLOR },
  left: { style: BorderStyle.SINGLE, size: 4, color: BORDER_COLOR },
  right: { style: BorderStyle.SINGLE, size: 4, color: BORDER_COLOR },
  insideHorizontal: { style: BorderStyle.SINGLE, size: 4, color: 'E2E8F0' },
  insideVertical: { style: BorderStyle.SINGLE, size: 4, color: 'E2E8F0' },
};

const NO_BORDERS = {
  top: { style: BorderStyle.NONE, size: 0, color: 'FFFFFF' },
  bottom: { style: BorderStyle.NONE, size: 0, color: 'FFFFFF' },
  left: { style: BorderStyle.NONE, size: 0, color: 'FFFFFF' },
  right: { style: BorderStyle.NONE, size: 0, color: 'FFFFFF' },
  insideHorizontal: { style: BorderStyle.NONE, size: 0, color: 'FFFFFF' },
  insideVertical: { style: BorderStyle.NONE, size: 0, color: 'FFFFFF' },
};

function statusHexColor(status: ProcedureStatus | ''): string {
  switch (status) {
    case 'Completed':
      return '15803D';
    case 'In Progress':
      return '1D4ED8';
    case 'Pending':
      return 'B45309';
    case 'NA':
      return '475569';
    default:
      return '94A3B8';
  }
}

function makeCellMargins(top = 75, bottom = 75, left = 110, right = 110) {
  return { top, bottom, left, right };
}

function buildOverviewPageChildren(
  header: EngagementHeader,
  entries: Record<string, ProcedureEntry>,
) {
  const stats = computeSummaryStats(entries);
  const teamMembers = parseTeamMembers(header.teamMembersRaw);
  const auditeeDisplay = header.auditeeName.trim() || 'Not Specified';
  const auditeeCodeDisplay = header.auditeeCode.trim() || 'Not Specified';
  const teamDisplay =
    teamMembers.length > 0 ? teamMembers.join(', ') : 'Not Specified';
  const generatedOn = new Date().toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });

  const donutChart = renderOverallDonutChart(stats);
  const barChart = renderSectionBreakdownBarChart(stats);

  // 1. Top Title Banner
  const bannerTable = new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    borders: NO_BORDERS,
    rows: [
      new TableRow({
        children: [
          new TableCell({
            shading: { type: ShadingType.CLEAR, color: 'auto', fill: NAVY },
            margins: makeCellMargins(160, 160, 220, 220),
            children: [
              new Paragraph({
                spacing: { after: 40 },
                children: [
                  new TextRun({
                    text: 'AUDIT WORKING PAPER — ENGAGEMENT OVERVIEW',
                    bold: true,
                    size: 26,
                    color: 'FFFFFF',
                    font: 'Calibri',
                  }),
                ],
              }),
              new Paragraph({
                children: [
                  new TextRun({
                    text: 'Prepared using Audit Working Paper Pro  |  Confidential — Internal Audit Use Only',
                    size: 18,
                    color: 'CBD5E1',
                    font: 'Calibri',
                  }),
                ],
              }),
            ],
          }),
        ],
      }),
    ],
  });

  // 2. Engagement Header Details Grid
  const metaRows: Array<[string, string, string, string]> = [
    ['Name of Auditee', auditeeDisplay, 'Auditee Code', auditeeCodeDisplay],
    ['Financial Year', header.financialYear, 'Date Generated', generatedOn],
    ['Audit Team Members', teamDisplay, 'Total Procedures', String(stats.total)],
  ];

  const metaTable = new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    layout: TableLayoutType.FIXED,
    borders: TABLE_BORDERS,
    columnWidths: [1900, 3600, 1700, 2980],
    rows: metaRows.map(
      ([k1, v1, k2, v2]) =>
        new TableRow({
          cantSplit: true,
          children: [
            new TableCell({
              shading: { type: ShadingType.CLEAR, color: 'auto', fill: LIGHT_SLATE },
              margins: makeCellMargins(85, 85, 110, 110),
              verticalAlign: VerticalAlign.CENTER,
              children: [
                new Paragraph({
                  children: [
                    new TextRun({
                      text: k1,
                      bold: true,
                      size: 18,
                      color: MUTED_TEXT,
                      font: 'Calibri',
                    }),
                  ],
                }),
              ],
            }),
            new TableCell({
              margins: makeCellMargins(85, 85, 110, 110),
              verticalAlign: VerticalAlign.CENTER,
              children: [
                new Paragraph({
                  children: [
                    new TextRun({
                      text: v1,
                      bold: true,
                      size: 19,
                      color: NAVY,
                      font: 'Calibri',
                    }),
                  ],
                }),
              ],
            }),
            new TableCell({
              shading: { type: ShadingType.CLEAR, color: 'auto', fill: LIGHT_SLATE },
              margins: makeCellMargins(85, 85, 110, 110),
              verticalAlign: VerticalAlign.CENTER,
              children: [
                new Paragraph({
                  children: [
                    new TextRun({
                      text: k2,
                      bold: true,
                      size: 18,
                      color: MUTED_TEXT,
                      font: 'Calibri',
                    }),
                  ],
                }),
              ],
            }),
            new TableCell({
              margins: makeCellMargins(85, 85, 110, 110),
              verticalAlign: VerticalAlign.CENTER,
              children: [
                new Paragraph({
                  children: [
                    new TextRun({
                      text: v2,
                      bold: true,
                      size: 19,
                      color: NAVY,
                      font: 'Calibri',
                    }),
                  ],
                }),
              ],
            }),
          ],
        }),
    ),
  });

  // 3. KPI Summary Strip (Total + 4 Statuses)
  const kpiCards = [
    { label: 'TOTAL PROCEDURES', value: String(stats.total), color: NAVY, bg: 'F1F5F9' },
    { label: 'COMPLETED', value: String(stats.completed), color: '15803D', bg: 'F0FDF4' },
    { label: 'PENDING', value: String(stats.pending), color: 'B45309', bg: 'FFFBEB' },
    { label: 'IN PROGRESS', value: String(stats.inProgress), color: '1D4ED8', bg: 'EFF6FF' },
    { label: 'NOT APPLICABLE (NA)', value: String(stats.na), color: '475569', bg: 'F8FAFC' },
  ];

  const kpiTable = new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    layout: TableLayoutType.FIXED,
    borders: TABLE_BORDERS,
    columnWidths: [2036, 2036, 2036, 2036, 2036],
    rows: [
      new TableRow({
        cantSplit: true,
        children: kpiCards.map(
          (card) =>
            new TableCell({
              shading: { type: ShadingType.CLEAR, color: 'auto', fill: card.bg },
              margins: makeCellMargins(90, 90, 80, 80),
              verticalAlign: VerticalAlign.CENTER,
              children: [
                new Paragraph({
                  alignment: AlignmentType.CENTER,
                  spacing: { after: 20 },
                  children: [
                    new TextRun({
                      text: card.value,
                      bold: true,
                      size: 30,
                      color: card.color,
                      font: 'Calibri',
                    }),
                  ],
                }),
                new Paragraph({
                  alignment: AlignmentType.CENTER,
                  children: [
                    new TextRun({
                      text: card.label,
                      bold: true,
                      size: 14,
                      color: MUTED_TEXT,
                      font: 'Calibri',
                    }),
                  ],
                }),
              ],
            }),
        ),
      }),
    ],
  });

  // 4. Infographic Charts (Donut + Section Bar)
  const donutParagraph = new Paragraph({
    alignment: AlignmentType.CENTER,
    spacing: { before: 120, after: 100 },
    children: [
      new ImageRun({
        type: 'png',
        data: donutChart.bytes,
        transformation: {
          width: 470,
          height: Math.round((470 * donutChart.height) / donutChart.width),
        },
        altText: {
          title: 'Overall Audit Status Distribution Chart',
          description: 'Donut chart summarizing Completed, Pending, In Progress, and NA procedure counts.',
          name: 'overall-donut-chart',
        },
      }),
    ],
  });

  const barParagraph = new Paragraph({
    alignment: AlignmentType.CENTER,
    spacing: { before: 60, after: 40 },
    children: [
      new ImageRun({
        type: 'png',
        data: barChart.bytes,
        transformation: {
          width: 575,
          height: Math.round((575 * barChart.height) / barChart.width),
        },
        altText: {
          title: 'Section-Wise Status Breakdown Chart',
          description: 'Bar chart showing Completed, Pending, In Progress, and NA counts across all five sections.',
          name: 'section-bar-chart',
        },
      }),
    ],
  });

  return [
    bannerTable,
    new Paragraph({ spacing: { before: 110, after: 0 }, children: [] }),
    metaTable,
    new Paragraph({ spacing: { before: 110, after: 0 }, children: [] }),
    kpiTable,
    donutParagraph,
    barParagraph,
    new Paragraph({
      children: [new PageBreak()],
    }),
  ];
}

function buildChecklistSectionChildren(
  entries: Record<string, ProcedureEntry>,
): Array<Paragraph | Table> {
  const stats = computeSummaryStats(entries);
  const children: Array<Paragraph | Table> = [];

  AUDIT_TABS.forEach((tab, tabIndex) => {
    const sectionStats = stats.bySection[tabIndex];
    const tabProcedures = AUDIT_PROCEDURES.filter((p) => p.tabId === tab.id);

    // Section Title Heading
    children.push(
      new Paragraph({
        spacing: { before: tabIndex === 0 ? 40 : 260, after: 40 },
        keepNext: true,
        border: {
          bottom: { style: BorderStyle.SINGLE, size: 12, color: ACCENT_BLUE },
        },
        children: [
          new TextRun({
            text: `${tabIndex + 1}. ${tab.label}`,
            bold: true,
            size: 26,
            color: NAVY,
            font: 'Calibri',
          }),
        ],
      }),
    );

    // Required per-section summary line stating Completed & NA counts
    const summaryParts = [
      `${sectionStats.completed} Completed`,
      `${sectionStats.na} NA`,
    ];
    if (sectionStats.inProgress > 0) {
      summaryParts.push(`${sectionStats.inProgress} In Progress`);
    }
    if (sectionStats.pending > 0) {
      summaryParts.push(`${sectionStats.pending} Pending`);
    }
    if (sectionStats.unmarked > 0) {
      summaryParts.push(`${sectionStats.unmarked} Not Marked`);
    }

    children.push(
      new Paragraph({
        spacing: { before: 40, after: 110 },
        keepNext: true,
        children: [
          new TextRun({
            text: `Section Summary: ${summaryParts.join('  ·  ')}  (${sectionStats.total} Total Procedures)`,
            size: 19,
            italics: true,
            color: MUTED_TEXT,
            font: 'Calibri',
          }),
        ],
      }),
    );

    // Table Header Row
    const tableRows: TableRow[] = [
      new TableRow({
        tableHeader: true,
        cantSplit: true,
        children: [
          { text: 'S.No', width: 550, align: AlignmentType.CENTER },
          { text: 'Audit Procedure', width: 3850, align: AlignmentType.LEFT },
          { text: 'Status', width: 1150, align: AlignmentType.CENTER },
          { text: 'Team Member', width: 1550, align: AlignmentType.LEFT },
          { text: 'Remarks', width: 3080, align: AlignmentType.LEFT },
        ].map(
          (col) =>
            new TableCell({
              shading: { type: ShadingType.CLEAR, color: 'auto', fill: NAVY },
              margins: makeCellMargins(85, 85, 90, 90),
              verticalAlign: VerticalAlign.CENTER,
              children: [
                new Paragraph({
                  alignment: col.align,
                  children: [
                    new TextRun({
                      text: col.text,
                      bold: true,
                      size: 18,
                      color: 'FFFFFF',
                      font: 'Calibri',
                    }),
                  ],
                }),
              ],
            }),
        ),
      }),
    ];

    // Group procedures by subsection sequentially
    let currentSubsection = '';
    let subCounter = 0;

    for (const proc of tabProcedures) {
      if (proc.subsection !== currentSubsection) {
        currentSubsection = proc.subsection;
        subCounter = 0;

        tableRows.push(
          new TableRow({
            cantSplit: true,
            children: [
              new TableCell({
                columnSpan: 5,
                shading: {
                  type: ShadingType.CLEAR,
                  color: 'auto',
                  fill: SUBHEADER_BG,
                },
                margins: makeCellMargins(70, 70, 100, 100),
                children: [
                  new Paragraph({
                    children: [
                      new TextRun({
                        text: currentSubsection,
                        bold: true,
                        size: 18,
                        color: ACCENT_BLUE,
                        font: 'Calibri',
                      }),
                    ],
                  }),
                ],
              }),
            ],
          }),
        );
      }

      subCounter += 1;
      const entry = getEntry(entries, proc.id);
      const statusText = entry.status || 'Not Marked';
      const memberText = entry.teamMember.trim() || '—';
      const remarkText = resolveWordRemark(proc.text, entry);
      const rowFill = subCounter % 2 === 0 ? 'F8FAFC' : 'FFFFFF';

      tableRows.push(
        new TableRow({
          cantSplit: true,
          children: [
            // S.No
            new TableCell({
              shading: { type: ShadingType.CLEAR, color: 'auto', fill: rowFill },
              margins: makeCellMargins(70, 70, 60, 60),
              verticalAlign: VerticalAlign.TOP,
              children: [
                new Paragraph({
                  alignment: AlignmentType.CENTER,
                  children: [
                    new TextRun({
                      text: String(subCounter),
                      size: 18,
                      color: MUTED_TEXT,
                      font: 'Calibri',
                    }),
                  ],
                }),
              ],
            }),
            // Audit Procedure
            new TableCell({
              shading: { type: ShadingType.CLEAR, color: 'auto', fill: rowFill },
              margins: makeCellMargins(70, 70, 90, 90),
              verticalAlign: VerticalAlign.TOP,
              children: [
                new Paragraph({
                  children: [
                    new TextRun({
                      text: proc.text,
                      size: 18,
                      color: NAVY,
                      font: 'Calibri',
                    }),
                  ],
                }),
              ],
            }),
            // Status
            new TableCell({
              shading: { type: ShadingType.CLEAR, color: 'auto', fill: rowFill },
              margins: makeCellMargins(70, 70, 70, 70),
              verticalAlign: VerticalAlign.TOP,
              children: [
                new Paragraph({
                  alignment: AlignmentType.CENTER,
                  children: [
                    new TextRun({
                      text: statusText,
                      bold: Boolean(entry.status),
                      size: 17,
                      color: statusHexColor(entry.status),
                      font: 'Calibri',
                    }),
                  ],
                }),
              ],
            }),
            // Team Member
            new TableCell({
              shading: { type: ShadingType.CLEAR, color: 'auto', fill: rowFill },
              margins: makeCellMargins(70, 70, 85, 85),
              verticalAlign: VerticalAlign.TOP,
              children: [
                new Paragraph({
                  children: [
                    new TextRun({
                      text: memberText,
                      size: 18,
                      color: entry.teamMember.trim() ? NAVY : '94A3B8',
                      font: 'Calibri',
                    }),
                  ],
                }),
              ],
            }),
            // Remarks
            new TableCell({
              shading: { type: ShadingType.CLEAR, color: 'auto', fill: rowFill },
              margins: makeCellMargins(70, 70, 90, 90),
              verticalAlign: VerticalAlign.TOP,
              children: [
                new Paragraph({
                  children: [
                    new TextRun({
                      text: remarkText,
                      size: 17,
                      color: NAVY,
                      font: 'Calibri',
                    }),
                  ],
                }),
              ],
            }),
          ],
        }),
      );
    }

    children.push(
      new Table({
        width: { size: 100, type: WidthType.PERCENTAGE },
        layout: TableLayoutType.FIXED,
        borders: TABLE_BORDERS,
        columnWidths: [550, 3850, 1150, 1550, 3080],
        rows: tableRows,
      }),
    );
  });

  return children;
}

export async function generateAndDownloadWorkingPaper(
  header: EngagementHeader,
  entries: Record<string, ProcedureEntry>,
): Promise<string> {
  const auditeeLabel = header.auditeeName.trim() || 'Audit_Client';
  const auditeeCode = header.auditeeCode.trim();
  const headerPrefix = auditeeCode
    ? `${auditeeLabel} (${auditeeCode})`
    : auditeeLabel;

  const doc = new Document({
    creator: 'Audit Working Paper Pro',
    title: `Audit Working Paper — ${headerPrefix} (${header.financialYear})`,
    description: 'Statutory Audit Working Paper generated by Audit Working Paper Pro',
    sections: [
      {
        properties: {
          page: {
            size: {
              width: convertInchesToTwip(8.27), // A4
              height: convertInchesToTwip(11.69),
            },
            margin: {
              top: convertInchesToTwip(0.55),
              bottom: convertInchesToTwip(0.55),
              left: convertInchesToTwip(0.6),
              right: convertInchesToTwip(0.6),
            },
          },
        },
        headers: {
          default: new Header({
            children: [
              new Paragraph({
                alignment: AlignmentType.RIGHT,
                children: [
                  new TextRun({
                    text: `${headerPrefix}  |  ${header.financialYear}  |  CONFIDENTIAL`,
                    size: 16,
                    color: '64748B',
                    font: 'Calibri',
                  }),
                ],
              }),
            ],
          }),
        },
        footers: {
          default: new Footer({
            children: [
              new Paragraph({
                alignment: AlignmentType.RIGHT,
                children: [
                  new TextRun({
                    text: 'Audit Working Paper Pro  ·  Page ',
                    size: 16,
                    color: '64748B',
                    font: 'Calibri',
                  }),
                  new TextRun({
                    children: [PageNumber.CURRENT],
                    size: 16,
                    color: '64748B',
                    font: 'Calibri',
                  }),
                  new TextRun({
                    text: ' of ',
                    size: 16,
                    color: '64748B',
                    font: 'Calibri',
                  }),
                  new TextRun({
                    children: [PageNumber.TOTAL_PAGES],
                    size: 16,
                    color: '64748B',
                    font: 'Calibri',
                  }),
                ],
              }),
            ],
          }),
        },
        children: [
          ...buildOverviewPageChildren(header, entries),
          ...buildChecklistSectionChildren(entries),
        ],
      },
    ],
  });

  const blob = await Packer.toBlob(doc);
  const safeClient = auditeeLabel
    .replace(/[^a-zA-Z0-9\s_-]/g, '')
    .trim()
    .replace(/\s+/g, '_');
  const safeCode = auditeeCode
    .replace(/[^a-zA-Z0-9_-]/g, '')
    .trim();
  const safeFy = header.financialYear.replace(/\s+/g, '_');
  const codeSegment = safeCode ? `_${safeCode}` : '';
  const filename = `Audit_Working_Paper_${safeClient || 'Draft'}${codeSegment}_${safeFy}.docx`;

  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 1000);

  return filename;
}
