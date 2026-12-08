import React from 'react';
import { PROCEDURE_STATUSES } from '../data/auditProcedures';
import type {
  AuditProcedureItem,
  ProcedureEntry,
  ProcedureStatus,
} from '../types/audit';

interface ProcedureRowProps {
  indexInSubsection: number;
  procedure: AuditProcedureItem;
  entry: ProcedureEntry;
  teamMembers: string[];
  highlighted: boolean;
  onStatusChange: (id: string, status: ProcedureStatus | '') => void;
  onTeamMemberChange: (id: string, member: string) => void;
  onRemarksChange: (id: string, remarks: string) => void;
}

function statusButtonClasses(
  status: ProcedureStatus,
  isActive: boolean,
): string {
  const base =
    'min-h-[38px] sm:min-h-[32px] px-2.5 py-1.5 text-xs font-medium rounded-lg sm:rounded-md border transition-all text-center flex items-center justify-center cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-blue-900 active:scale-[0.98] select-none';

  if (!isActive) {
    return `${base} bg-white border-slate-200 text-slate-700 hover:bg-slate-50 hover:text-slate-900 hover:border-slate-300`;
  }

  switch (status) {
    case 'Completed':
      return `${base} bg-emerald-50 border-emerald-600 text-emerald-800 font-semibold shadow-xs`;
    case 'Pending':
      return `${base} bg-amber-50 border-amber-600 text-amber-800 font-semibold shadow-xs`;
    case 'In Progress':
      return `${base} bg-blue-50 border-blue-700 text-blue-800 font-semibold shadow-xs`;
    case 'NA':
      return `${base} bg-slate-100 border-slate-500 text-slate-800 font-semibold shadow-xs`;
  }
}

export const ProcedureRow: React.FC<ProcedureRowProps> = React.memo(
  ({
    indexInSubsection,
    procedure,
    entry,
    teamMembers,
    highlighted,
    onStatusChange,
    onTeamMemberChange,
    onRemarksChange,
  }) => {
    const hasStatus = entry.status !== '';
    const isCompletedWithoutMember =
      entry.status === 'Completed' && !entry.teamMember.trim();

    const memberInList = teamMembers.includes(entry.teamMember);
    const selectOptions =
      entry.teamMember && !memberInList
        ? [entry.teamMember, ...teamMembers]
        : teamMembers;

    const remarksPlaceholder =
      entry.status === 'Completed'
        ? 'Optional — blank generates default confirmation, or type custom findings'
        : 'Optional remarks / W/P reference (e.g., W/P Ref: BK-01)';

    return (
      <div
        id={`proc-row-${procedure.id}`}
        className={`px-3.5 sm:px-4 py-3.5 sm:py-3 transition-colors ${
          highlighted
            ? 'bg-red-50/80 border-l-4 border-red-600 pl-3'
            : 'bg-white hover:bg-slate-50/70'
        }`}
      >
        <div className="flex flex-col lg:flex-row lg:items-start gap-3 lg:gap-4">
          {/* Index + Procedure Text */}
          <div className="flex items-start gap-2.5 sm:gap-3 flex-1 min-w-0">
            <span className="font-mono text-xs text-slate-400 tabular-nums pt-0.5 w-6 shrink-0 text-right">
              {indexInSubsection}.
            </span>
            <p className="text-sm text-slate-900 leading-relaxed font-normal">
              {procedure.text}
            </p>
          </div>

          {/* Status Buttons + Team Member Dropdown (Adaptive for Mobile, iPad, and Laptop) */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:flex-wrap lg:flex-nowrap gap-2.5 pl-8 sm:pl-9 lg:pl-0 shrink-0 w-full sm:w-auto">
            {/* Status 4-Button Grid on mobile, inline flex on tablet/laptop */}
            <div
              className="grid grid-cols-2 sm:flex sm:items-center gap-1 w-full sm:w-auto"
              role="group"
              aria-label={`Status for ${procedure.text}`}
            >
              {PROCEDURE_STATUSES.map((statusOption) => {
                const active = entry.status === statusOption;
                return (
                  <button
                    key={statusOption}
                    type="button"
                    aria-pressed={active}
                    onClick={() =>
                      onStatusChange(procedure.id, active ? '' : statusOption)
                    }
                    className={statusButtonClasses(statusOption, active)}
                  >
                    {statusOption}
                  </button>
                );
              })}
            </div>

            {/* Team Member Dropdown */}
            {hasStatus && (
              <div className="flex flex-col w-full sm:w-auto">
                <select
                  id={`proc-member-${procedure.id}`}
                  aria-label={`Assigned team member for ${procedure.text}`}
                  value={entry.teamMember}
                  onChange={(e) =>
                    onTeamMemberChange(procedure.id, e.target.value)
                  }
                  className={`h-9 sm:h-8 px-2.5 text-xs rounded-lg sm:rounded-md border bg-white focus:outline-none focus:ring-2 focus:ring-blue-900/20 w-full sm:min-w-[190px] sm:max-w-[240px] cursor-pointer ${
                    isCompletedWithoutMember
                      ? 'border-red-400 text-red-900 bg-red-50/50 ring-1 ring-red-400/40'
                      : 'border-slate-300 text-slate-800'
                  }`}
                >
                  <option value="">
                    {selectOptions.length === 0
                      ? 'Add team members above...'
                      : entry.status === 'Completed'
                        ? 'Select performer (required)...'
                        : 'Assign team member (optional)...'}
                  </option>
                  {selectOptions.map((member) => (
                    <option key={member} value={member}>
                      {member}
                    </option>
                  ))}
                </select>
                {isCompletedWithoutMember && (
                  <span className="text-[11px] font-medium text-red-700 mt-1 sm:mt-0.5">
                    Select who performed this work
                  </span>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Optional Remarks Field */}
        <div className="mt-2.5 pl-8 sm:pl-9">
          <input
            type="text"
            value={entry.remarks}
            onChange={(e) => onRemarksChange(procedure.id, e.target.value)}
            placeholder={remarksPlaceholder}
            aria-label={`Remarks for ${procedure.text}`}
            className="w-full h-8 sm:h-7 px-3 text-xs text-slate-800 placeholder:text-slate-400 bg-slate-50/80 border border-slate-200 rounded-lg sm:rounded-md focus:bg-white focus:border-blue-900 focus:outline-none focus:ring-2 focus:ring-blue-900/10 transition-colors"
          />
        </div>
      </div>
    );
  },
);

ProcedureRow.displayName = 'ProcedureRow';
