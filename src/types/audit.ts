export type AuditTabId =
  | 'balance_sheet'
  | 'profit_and_loss'
  | 'accounting_standards'
  | 'gst_compliance'
  | 'other_compliances';

export type FinancialYearOption = 'FY 2024-25' | 'FY 2025-26' | 'FY 2026-27';

export type ProcedureStatus = 'Completed' | 'Pending' | 'In Progress' | 'NA';

export interface AuditTabDefinition {
  id: AuditTabId;
  label: string;
  shortLabel: string;
  description: string;
}

export interface AuditProcedureItem {
  id: string;
  tabId: AuditTabId;
  subsection: string;
  text: string;
}

export interface ProcedureEntry {
  status: ProcedureStatus | '';
  teamMember: string;
  remarks: string;
}

export interface EngagementHeader {
  auditeeName: string;
  auditeeCode: string;
  financialYear: FinancialYearOption;
  teamMembersRaw: string;
}

export interface SectionCounts {
  tabId: AuditTabId;
  label: string;
  shortLabel: string;
  total: number;
  completed: number;
  inProgress: number;
  pending: number;
  na: number;
  unmarked: number;
}

export interface AuditSummaryStats {
  total: number;
  completed: number;
  inProgress: number;
  pending: number;
  na: number;
  unmarked: number;
  bySection: SectionCounts[];
}
