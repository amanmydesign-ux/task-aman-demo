import type { AuditSummaryStats } from '../types/audit';

export const CHART_COLORS = {
  completed: '#15803D', // Emerald/Forest 700
  inProgress: '#1D4ED8', // Cobalt 700
  pending: '#D97706', // Amber 600
  na: '#64748B', // Slate 500
  track: '#E2E8F0',
  ink: '#0F172A',
  muted: '#475569',
  subtle: '#94A3B8',
  border: '#E2E8F0',
  bg: '#FFFFFF',
} as const;

function canvasToUint8Array(canvas: HTMLCanvasElement): Uint8Array {
  const dataUrl = canvas.toDataURL('image/png');
  const base64 = dataUrl.split(',')[1] ?? '';
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
): void {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.lineTo(x + w - radius, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + radius);
  ctx.lineTo(x + w, y + h - radius);
  ctx.quadraticCurveTo(x + w, y + h, x + w - radius, y + h);
  ctx.lineTo(x + radius, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - radius);
  ctx.lineTo(x, y + radius);
  ctx.quadraticCurveTo(x, y, x + radius, y);
  ctx.closePath();
}

export interface RenderedChartImage {
  bytes: Uint8Array;
  dataUrl: string;
  width: number;
  height: number;
}

/**
 * Generates a high-DPI Donut chart showing overall totals for
 * Completed, Pending, In Progress, and NA.
 */
export function renderOverallDonutChart(stats: AuditSummaryStats): RenderedChartImage {
  const logicalWidth = 540;
  const logicalHeight = 290;
  const scale = 2;

  const canvas = document.createElement('canvas');
  canvas.width = logicalWidth * scale;
  canvas.height = logicalHeight * scale;
  const ctx = canvas.getContext('2d')!;
  ctx.scale(scale, scale);

  // Card background + hairline border
  ctx.fillStyle = CHART_COLORS.bg;
  drawRoundedRect(ctx, 1, 1, logicalWidth - 2, logicalHeight - 2, 8);
  ctx.fill();
  ctx.strokeStyle = CHART_COLORS.border;
  ctx.lineWidth = 1;
  ctx.stroke();

  // Title
  ctx.fillStyle = CHART_COLORS.ink;
  ctx.font = '600 14px "Plus Jakarta Sans", "Segoe UI", Arial, sans-serif';
  ctx.fillText('Overall Audit Status Distribution', 22, 30);

  ctx.fillStyle = CHART_COLORS.muted;
  ctx.font = '400 11px "DM Sans", "Segoe UI", Arial, sans-serif';
  const assessed = stats.completed + stats.inProgress + stats.pending + stats.na;
  ctx.fillText(
    `${assessed} of ${stats.total} procedures assigned a status`,
    22,
    48,
  );

  const slices = [
    { label: 'Completed', count: stats.completed, color: CHART_COLORS.completed },
    { label: 'Pending', count: stats.pending, color: CHART_COLORS.pending },
    { label: 'In Progress', count: stats.inProgress, color: CHART_COLORS.inProgress },
    { label: 'NA', count: stats.na, color: CHART_COLORS.na },
  ];

  const cx = 138;
  const cy = 170;
  const outerR = 82;
  const innerR = 50;

  if (assessed === 0) {
    ctx.beginPath();
    ctx.arc(cx, cy, outerR, 0, Math.PI * 2);
    ctx.arc(cx, cy, innerR, 0, Math.PI * 2, true);
    ctx.fillStyle = CHART_COLORS.track;
    ctx.fill();
  } else {
    let startAngle = -Math.PI / 2;
    for (const slice of slices) {
      if (slice.count <= 0) continue;
      const angle = (slice.count / assessed) * Math.PI * 2;
      const endAngle = startAngle + angle;

      ctx.beginPath();
      ctx.arc(cx, cy, outerR, startAngle, endAngle);
      ctx.arc(cx, cy, innerR, endAngle, startAngle, true);
      ctx.closePath();
      ctx.fillStyle = slice.color;
      ctx.fill();

      // Subtle white separator between segments when > 1 non-zero slice
      if (slices.filter((s) => s.count > 0).length > 1) {
        ctx.strokeStyle = '#FFFFFF';
        ctx.lineWidth = 2;
        ctx.stroke();
      }

      startAngle = endAngle;
    }
  }

  // Center figure
  ctx.textAlign = 'center';
  ctx.fillStyle = CHART_COLORS.ink;
  ctx.font = '700 24px "Plus Jakarta Sans", "Segoe UI", Arial, sans-serif';
  ctx.fillText(String(assessed), cx, cy + 4);

  ctx.fillStyle = CHART_COLORS.muted;
  ctx.font = '500 10.5px "DM Sans", "Segoe UI", Arial, sans-serif';
  ctx.fillText('ASSESSED', cx, cy + 20);
  ctx.textAlign = 'left';

  // Right-side clean legend table
  const legendX = 262;
  let legendY = 98;
  const rowHeight = 40;

  for (const slice of slices) {
    const pct = assessed > 0 ? Math.round((slice.count / assessed) * 100) : 0;

    // Color swatch
    ctx.fillStyle = slice.color;
    drawRoundedRect(ctx, legendX, legendY - 10, 12, 12, 3);
    ctx.fill();

    // Label
    ctx.fillStyle = CHART_COLORS.ink;
    ctx.font = '600 12.5px "DM Sans", "Segoe UI", Arial, sans-serif';
    ctx.fillText(slice.label, legendX + 20, legendY);

    // Count & percentage right-aligned
    ctx.textAlign = 'right';
    ctx.fillStyle = CHART_COLORS.ink;
    ctx.font = '600 13px "JetBrains Mono", Consolas, monospace';
    ctx.fillText(String(slice.count), logicalWidth - 68, legendY);

    ctx.fillStyle = CHART_COLORS.muted;
    ctx.font = '400 11.5px "DM Sans", "Segoe UI", Arial, sans-serif';
    ctx.fillText(`(${pct}%)`, logicalWidth - 22, legendY);
    ctx.textAlign = 'left';

    // Hairline divider
    ctx.strokeStyle = '#F1F5F9';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(legendX, legendY + 14);
    ctx.lineTo(logicalWidth - 22, legendY + 14);
    ctx.stroke();

    legendY += rowHeight;
  }

  if (stats.unmarked > 0) {
    ctx.fillStyle = CHART_COLORS.subtle;
    ctx.font = '400 10.5px "DM Sans", "Segoe UI", Arial, sans-serif';
    ctx.fillText(
      `Note: ${stats.unmarked} procedure${stats.unmarked === 1 ? '' : 's'} not yet marked.`,
      legendX,
      logicalHeight - 20,
    );
  }

  return {
    bytes: canvasToUint8Array(canvas),
    dataUrl: canvas.toDataURL('image/png'),
    width: logicalWidth,
    height: logicalHeight,
  };
}

/**
 * Generates a high-DPI horizontal stacked bar chart showing the four status counts
 * for each of the five sections.
 */
export function renderSectionBreakdownBarChart(
  stats: AuditSummaryStats,
): RenderedChartImage {
  const logicalWidth = 640;
  const logicalHeight = 330;
  const scale = 2;

  const canvas = document.createElement('canvas');
  canvas.width = logicalWidth * scale;
  canvas.height = logicalHeight * scale;
  const ctx = canvas.getContext('2d')!;
  ctx.scale(scale, scale);

  // Card background + border
  ctx.fillStyle = CHART_COLORS.bg;
  drawRoundedRect(ctx, 1, 1, logicalWidth - 2, logicalHeight - 2, 8);
  ctx.fill();
  ctx.strokeStyle = CHART_COLORS.border;
  ctx.lineWidth = 1;
  ctx.stroke();

  // Header
  ctx.fillStyle = CHART_COLORS.ink;
  ctx.font = '600 14px "Plus Jakarta Sans", "Segoe UI", Arial, sans-serif';
  ctx.fillText('Section-Wise Status Breakdown', 22, 30);

  // Top-right inline legend
  const legendItems = [
    { label: 'Completed', color: CHART_COLORS.completed },
    { label: 'Pending', color: CHART_COLORS.pending },
    { label: 'In Progress', color: CHART_COLORS.inProgress },
    { label: 'NA', color: CHART_COLORS.na },
  ];

  let lx = logicalWidth - 22;
  ctx.font = '500 10.5px "DM Sans", "Segoe UI", Arial, sans-serif';
  for (let i = legendItems.length - 1; i >= 0; i -= 1) {
    const item = legendItems[i];
    const textW = ctx.measureText(item.label).width;
    lx -= textW;
    ctx.fillStyle = CHART_COLORS.muted;
    ctx.fillText(item.label, lx, 30);
    lx -= 14;
    ctx.fillStyle = item.color;
    drawRoundedRect(ctx, lx, 21, 9, 9, 2);
    ctx.fill();
    lx -= 14;
  }

  const labelColW = 195;
  const chartLeft = 22 + labelColW;
  const chartRight = logicalWidth - 110;
  const chartWidth = chartRight - chartLeft;
  const maxSectionTotal = Math.max(
    1,
    ...stats.bySection.map((s) => s.total),
  );

  // Vertical grid lines
  const ticks = 4;
  ctx.strokeStyle = '#F1F5F9';
  ctx.lineWidth = 1;
  ctx.fillStyle = CHART_COLORS.subtle;
  ctx.font = '400 10px "JetBrains Mono", Consolas, monospace';
  ctx.textAlign = 'center';
  for (let t = 0; t <= ticks; t += 1) {
    const val = Math.round((maxSectionTotal * t) / ticks);
    const gx = chartLeft + (chartWidth * t) / ticks;
    ctx.beginPath();
    ctx.moveTo(gx, 62);
    ctx.lineTo(gx, logicalHeight - 36);
    ctx.stroke();
    ctx.fillText(String(val), gx, logicalHeight - 20);
  }
  ctx.textAlign = 'left';

  // Section bars
  const startY = 76;
  const rowStep = 44;
  const barH = 20;

  stats.bySection.forEach((sec, idx) => {
    const y = startY + idx * rowStep;

    // Section title
    ctx.fillStyle = CHART_COLORS.ink;
    ctx.font = '600 11.5px "DM Sans", "Segoe UI", Arial, sans-serif';
    ctx.fillText(sec.label, 22, y + 14);

    // Subtle track showing total procedures in section
    const totalTrackW = Math.max(4, (sec.total / maxSectionTotal) * chartWidth);
    ctx.fillStyle = '#F1F5F9';
    drawRoundedRect(ctx, chartLeft, y, totalTrackW, barH, 3);
    ctx.fill();

    // Stacked segments: Completed, Pending, In Progress, NA
    const segs = [
      { count: sec.completed, color: CHART_COLORS.completed },
      { count: sec.pending, color: CHART_COLORS.pending },
      { count: sec.inProgress, color: CHART_COLORS.inProgress },
      { count: sec.na, color: CHART_COLORS.na },
    ];

    let curX = chartLeft;
    for (const seg of segs) {
      if (seg.count <= 0) continue;
      const w = (seg.count / maxSectionTotal) * chartWidth;
      ctx.fillStyle = seg.color;
      ctx.fillRect(curX, y, w, barH);

      if (w >= 18) {
        ctx.fillStyle = '#FFFFFF';
        ctx.font = '600 9.5px "JetBrains Mono", Consolas, monospace';
        ctx.textAlign = 'center';
        ctx.fillText(String(seg.count), curX + w / 2, y + 13.5);
        ctx.textAlign = 'left';
      }
      curX += w;
    }

    // Right-side summary counts per section (C / P / IP / NA)
    ctx.fillStyle = CHART_COLORS.muted;
    ctx.font = '500 10px "JetBrains Mono", Consolas, monospace';
    ctx.textAlign = 'right';
    ctx.fillText(
      `${sec.completed}C · ${sec.pending}P · ${sec.inProgress}IP · ${sec.na}NA`,
      logicalWidth - 18,
      y + 13.5,
    );
    ctx.textAlign = 'left';
  });

  return {
    bytes: canvasToUint8Array(canvas),
    dataUrl: canvas.toDataURL('image/png'),
    width: logicalWidth,
    height: logicalHeight,
  };
}
