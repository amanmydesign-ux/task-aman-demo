import React, { useMemo } from 'react';
import type { AuditSummaryStats } from '../types/audit';
import {
  renderOverallDonutChart,
  renderSectionBreakdownBarChart,
} from '../utils/chartImages';

interface OverviewChartsPanelProps {
  stats: AuditSummaryStats;
}

export const OverviewChartsPanel: React.FC<OverviewChartsPanelProps> = ({
  stats,
}) => {
  const donut = useMemo(() => renderOverallDonutChart(stats), [stats]);
  const bar = useMemo(() => renderSectionBreakdownBarChart(stats), [stats]);

  return (
    <div className="mt-4 grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
      <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-4 flex items-center justify-center">
        <img
          src={donut.dataUrl}
          alt="Overall audit status distribution donut chart"
          className="w-full h-auto max-w-[540px]"
        />
      </div>
      <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-4 flex items-center justify-center">
        <img
          src={bar.dataUrl}
          alt="Section-wise audit status breakdown bar chart"
          className="w-full h-auto max-w-[640px]"
        />
      </div>
    </div>
  );
};
