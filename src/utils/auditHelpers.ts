import { AUDIT_PROCEDURES, AUDIT_TABS } from '../data/auditProcedures';
import type {
  AuditProcedureItem,
  AuditSummaryStats,
  ProcedureEntry,
  SectionCounts,
} from '../types/audit';

export function parseTeamMembers(raw: string): string[] {
  const seen = new Set<string>();
  const result: string[] = [];
  for (const part of raw.split(',')) {
    const trimmed = part.trim();
    if (trimmed && !seen.has(trimmed)) {
      seen.add(trimmed);
      result.push(trimmed);
    }
  }
  return result;
}

export function getEntry(
  entries: Record<string, ProcedureEntry>,
  procedureId: string,
): ProcedureEntry {
  return entries[procedureId] ?? { status: '', teamMember: '', remarks: '' };
}

export function computeSummaryStats(
  entries: Record<string, ProcedureEntry>,
): AuditSummaryStats {
  const bySectionMap = new Map<string, SectionCounts>();
  for (const tab of AUDIT_TABS) {
    bySectionMap.set(tab.id, {
      tabId: tab.id,
      label: tab.label,
      shortLabel: tab.shortLabel,
      total: 0,
      completed: 0,
      inProgress: 0,
      pending: 0,
      na: 0,
      unmarked: 0,
    });
  }

  let completed = 0;
  let inProgress = 0;
  let pending = 0;
  let na = 0;
  let unmarked = 0;

  for (const proc of AUDIT_PROCEDURES) {
    const entry = getEntry(entries, proc.id);
    const sec = bySectionMap.get(proc.tabId)!;
    sec.total += 1;

    switch (entry.status) {
      case 'Completed':
        sec.completed += 1;
        completed += 1;
        break;
      case 'In Progress':
        sec.inProgress += 1;
        inProgress += 1;
        break;
      case 'Pending':
        sec.pending += 1;
        pending += 1;
        break;
      case 'NA':
        sec.na += 1;
        na += 1;
        break;
      default:
        sec.unmarked += 1;
        unmarked += 1;
        break;
    }
  }

  return {
    total: AUDIT_PROCEDURES.length,
    completed,
    inProgress,
    pending,
    na,
    unmarked,
    bySection: AUDIT_TABS.map((t) => bySectionMap.get(t.id)!),
  };
}

export interface ValidationIssue {
  procedure: AuditProcedureItem;
  tabLabel: string;
}

export function findMissingPerformers(
  entries: Record<string, ProcedureEntry>,
): ValidationIssue[] {
  const tabLabelMap = new Map(AUDIT_TABS.map((t) => [t.id, t.label]));
  const issues: ValidationIssue[] = [];

  for (const proc of AUDIT_PROCEDURES) {
    const entry = getEntry(entries, proc.id);
    if (entry.status === 'Completed' && !entry.teamMember.trim()) {
      issues.push({
        procedure: proc,
        tabLabel: tabLabelMap.get(proc.tabId) ?? proc.tabId,
      });
    }
  }
  return issues;
}

/**
 * Resolves the remark string to write into the Word document:
 * - Completed + blank custom remark -> "[Name] did the work of [audit procedure] and there were no adverse findings."
 * - Any status + custom remark -> custom remark
 * - Pending / In Progress / NA + blank custom remark -> "" (none)
 */
export function resolveWordRemark(
  procedureText: string,
  entry: ProcedureEntry,
): string {
  const custom = entry.remarks.trim();
  if (custom) {
    return custom;
  }
  if (entry.status === 'Completed') {
    const performer = entry.teamMember.trim();
    return `${performer} did the work of ${procedureText} and there were no adverse findings.`;
  }
  return '';
}
