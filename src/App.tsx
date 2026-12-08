import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  BarChart3,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Download,
  FileDown,
  Menu,
  Monitor,
  RotateCcw,
  Search,
  Smartphone,
  Tablet,
  X,
} from 'lucide-react';
import { OverviewChartsPanel } from './components/OverviewChartsPanel';
import { ProcedureRow } from './components/ProcedureRow';
import { PWAInstallModal } from './components/PWAInstallModal';
import {
  AUDIT_PROCEDURES,
  AUDIT_TABS,
  FINANCIAL_YEARS,
} from './data/auditProcedures';
import { usePWAInstall } from './hooks/usePWAInstall';
import type {
  AuditProcedureItem,
  AuditTabId,
  EngagementHeader,
  FinancialYearOption,
  ProcedureEntry,
  ProcedureStatus,
} from './types/audit';
import {
  computeSummaryStats,
  findMissingPerformers,
  getEntry,
  parseTeamMembers,
  type ValidationIssue,
} from './utils/auditHelpers';
import { generateAndDownloadWorkingPaper } from './utils/wordGenerator';

const STORAGE_KEY = 'audit_working_paper_pro_draft_v1';

type StatusFilter = 'All' | 'Unmarked' | ProcedureStatus;

interface PersistedDraft {
  header: EngagementHeader;
  entries: Record<string, ProcedureEntry>;
}

const DEFAULT_HEADER: EngagementHeader = {
  auditeeName: '',
  auditeeCode: '',
  financialYear: 'FY 2024-25',
  teamMembersRaw: '',
};

function loadSavedDraft(): PersistedDraft {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return { header: DEFAULT_HEADER, entries: {} };
    }
    const parsed = JSON.parse(raw) as Partial<PersistedDraft>;
    return {
      header: {
        auditeeName: parsed.header?.auditeeName ?? '',
        auditeeCode: parsed.header?.auditeeCode ?? '',
        financialYear: FINANCIAL_YEARS.includes(
          parsed.header?.financialYear as FinancialYearOption,
        )
          ? (parsed.header!.financialYear as FinancialYearOption)
          : 'FY 2024-25',
        teamMembersRaw: parsed.header?.teamMembersRaw ?? '',
      },
      entries: parsed.entries ?? {},
    };
  } catch {
    return { header: DEFAULT_HEADER, entries: {} };
  }
}

export default function App() {
  const initial = useMemo(() => loadSavedDraft(), []);
  const [header, setHeader] = useState<EngagementHeader>(initial.header);
  const [entries, setEntries] = useState<Record<string, ProcedureEntry>>(
    initial.entries,
  );
  const [activeTab, setActiveTab] = useState<AuditTabId>('balance_sheet');
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('All');
  const [collapsedSubsections, setCollapsedSubsections] = useState<
    Record<string, boolean>
  >({});
  const [showCharts, setShowCharts] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [validationIssues, setValidationIssues] = useState<ValidationIssue[]>(
    [],
  );
  const [highlightedId, setHighlightedId] = useState<string | null>(null);
  const [exportSuccessFile, setExportSuccessFile] = useState<string | null>(
    null,
  );
  const [exportError, setExportError] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);

  // Progressive Web App hook
  const pwa = usePWAInstall();

  useEffect(() => {
    try {
      const payload: PersistedDraft = { header, entries };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Ignore storage quota errors gracefully
    }
  }, [header, entries]);

  const teamMembers = useMemo(
    () => parseTeamMembers(header.teamMembersRaw),
    [header.teamMembersRaw],
  );

  const stats = useMemo(() => computeSummaryStats(entries), [entries]);

  // Clear stale validation banner automatically if all issues are resolved
  useEffect(() => {
    if (validationIssues.length > 0) {
      const remaining = findMissingPerformers(entries);
      if (remaining.length === 0) {
        setValidationIssues([]);
        setHighlightedId(null);
      } else if (remaining.length !== validationIssues.length) {
        setValidationIssues(remaining);
      }
    }
  }, [entries, validationIssues.length]);

  const handleStatusChange = useCallback(
    (id: string, status: ProcedureStatus | '') => {
      setExportSuccessFile(null);
      setEntries((prev) => {
        const current = prev[id] ?? { status: '', teamMember: '', remarks: '' };
        return {
          ...prev,
          [id]: {
            ...current,
            status,
            teamMember: status === '' ? '' : current.teamMember,
          },
        };
      });
    },
    [],
  );

  const handleTeamMemberChange = useCallback((id: string, member: string) => {
    setExportSuccessFile(null);
    setEntries((prev) => {
      const current = prev[id] ?? { status: '', teamMember: '', remarks: '' };
      return {
        ...prev,
        [id]: {
          ...current,
          teamMember: member,
        },
      };
    });
  }, []);

  const handleRemarksChange = useCallback((id: string, remarks: string) => {
    setExportSuccessFile(null);
    setEntries((prev) => {
      const current = prev[id] ?? { status: '', teamMember: '', remarks: '' };
      return {
        ...prev,
        [id]: {
          ...current,
          remarks,
        },
      };
    });
  }, []);

  const activeTabInfo = useMemo(
    () => AUDIT_TABS.find((t) => t.id === activeTab)!,
    [activeTab],
  );

  const activeTabStats = useMemo(
    () => stats.bySection.find((s) => s.tabId === activeTab)!,
    [stats, activeTab],
  );

  const tabProcedures = useMemo(
    () => AUDIT_PROCEDURES.filter((p) => p.tabId === activeTab),
    [activeTab],
  );

  const groupedSubsections = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const groups: Array<{
      title: string;
      items: Array<{ proc: AuditProcedureItem; indexInSubsection: number }>;
      completedCount: number;
      naCount: number;
      totalCount: number;
    }> = [];

    const map = new Map<string, number>();
    const subCounters = new Map<string, number>();

    for (const proc of tabProcedures) {
      const nextIdx = (subCounters.get(proc.subsection) ?? 0) + 1;
      subCounters.set(proc.subsection, nextIdx);

      const entry = getEntry(entries, proc.id);

      let groupIdx = map.get(proc.subsection);
      if (groupIdx === undefined) {
        groupIdx = groups.length;
        map.set(proc.subsection, groupIdx);
        groups.push({
          title: proc.subsection,
          items: [],
          completedCount: 0,
          naCount: 0,
          totalCount: 0,
        });
      }

      const grp = groups[groupIdx];
      grp.totalCount += 1;
      if (entry.status === 'Completed') grp.completedCount += 1;
      if (entry.status === 'NA') grp.naCount += 1;

      const matchesSearch =
        !query ||
        proc.text.toLowerCase().includes(query) ||
        proc.subsection.toLowerCase().includes(query);

      const matchesStatus =
        statusFilter === 'All' ||
        (statusFilter === 'Unmarked' && entry.status === '') ||
        entry.status === statusFilter;

      if (matchesSearch && matchesStatus) {
        grp.items.push({ proc, indexInSubsection: nextIdx });
      }
    }

    return groups.filter((g) => g.items.length > 0);
  }, [tabProcedures, entries, searchQuery, statusFilter]);

  const toggleSubsection = (title: string) => {
    const key = `${activeTab}::${title}`;
    setCollapsedSubsections((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const allCurrentCollapsed =
    groupedSubsections.length > 0 &&
    groupedSubsections.every(
      (g) => collapsedSubsections[`${activeTab}::${g.title}`],
    );

  const toggleAllSubsections = () => {
    const nextState = !allCurrentCollapsed;
    setCollapsedSubsections((prev) => {
      const updated = { ...prev };
      for (const grp of groupedSubsections) {
        updated[`${activeTab}::${grp.title}`] = nextState;
      }
      return updated;
    });
  };

  const jumpToProcedure = (issue: ValidationIssue) => {
    setActiveTab(issue.procedure.tabId);
    setSearchQuery('');
    setStatusFilter('All');
    setCollapsedSubsections((prev) => ({
      ...prev,
      [`${issue.procedure.tabId}::${issue.procedure.subsection}`]: false,
    }));
    setHighlightedId(issue.procedure.id);

    setTimeout(() => {
      const rowEl = document.getElementById(`proc-row-${issue.procedure.id}`);
      if (rowEl) {
        rowEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
      const selectEl = document.getElementById(
        `proc-member-${issue.procedure.id}`,
      ) as HTMLSelectElement | null;
      if (selectEl) {
        selectEl.focus();
      }
    }, 80);
  };

  const handleGenerateWord = async () => {
    setExportError(null);
    setExportSuccessFile(null);

    const missing = findMissingPerformers(entries);
    if (missing.length > 0) {
      setValidationIssues(missing);
      jumpToProcedure(missing[0]);
      return;
    }

    setValidationIssues([]);
    setHighlightedId(null);
    setIsGenerating(true);

    try {
      const filename = await generateAndDownloadWorkingPaper(header, entries);
      setExportSuccessFile(filename);
    } catch (err) {
      setExportError(
        err instanceof Error
          ? `Unable to generate Word document: ${err.message}`
          : 'Unable to generate Word document. Please try again.',
      );
    } finally {
      setIsGenerating(false);
    }
  };

  const handleResetAll = () => {
    setHeader(DEFAULT_HEADER);
    setEntries({});
    setValidationIssues([]);
    setHighlightedId(null);
    setExportSuccessFile(null);
    setExportError(null);
    setConfirmReset(false);
    setSearchQuery('');
    setStatusFilter('All');
    setMobileMenuOpen(false);
  };

  // Device icon & text helper
  const deviceBadge = (
    <span className="hidden sm:inline-flex items-center gap-1.5 text-[11px] font-medium text-slate-500 bg-slate-100/90 px-2 py-0.5 rounded-md">
      {pwa.deviceType === 'mobile' ? (
        <>
          <Smartphone className="w-3 h-3 text-slate-600" />
          <span>Mobile</span>
        </>
      ) : pwa.deviceType === 'tablet' ? (
        <>
          <Tablet className="w-3 h-3 text-slate-600" />
          <span>Tablet / iPad</span>
        </>
      ) : (
        <>
          <Monitor className="w-3 h-3 text-slate-600" />
          <span>Desktop</span>
        </>
      )}
    </span>
  );

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col pb-20 sm:pb-8">
      {/* PWA Install Modal Guidance */}
      {pwa.showGuide && (
        <PWAInstallModal pwa={pwa} onClose={() => pwa.setShowGuide(false)} />
      )}

      {/* Top Menu Bar */}
      <header className="sticky top-0 z-40 bg-white border-b border-slate-200 shadow-xs">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3 sm:gap-6">
          {/* Brand + Device Indicator */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href="#engagement"
              className="font-display text-base sm:text-lg font-bold tracking-tight text-slate-950 flex items-center gap-2.5"
            >
              <span className="w-8 h-8 rounded-lg bg-slate-900 text-white flex items-center justify-center shrink-0 shadow-xs">
                <img
                  src="/icon.svg"
                  alt="Audit Working Paper Pro Logo"
                  className="w-5 h-5 rounded-xs"
                />
              </span>
              <span className="truncate max-w-[190px] xs:max-w-none">
                Audit Working Paper Pro
              </span>
            </a>
            {deviceBadge}
          </div>

          {/* Desktop / Laptop Navigation Links */}
          <nav className="hidden xl:flex items-center gap-6 text-sm font-medium text-slate-600">
            <a
              href="#engagement"
              className="hover:text-slate-950 hover:underline underline-offset-4 transition-colors whitespace-nowrap"
            >
              Engagement Details
            </a>
            <a
              href="#overview"
              onClick={() => setShowCharts(true)}
              className="hover:text-slate-950 hover:underline underline-offset-4 transition-colors whitespace-nowrap"
            >
              Overview Charts
            </a>
            <a
              href="#checklist"
              className="hover:text-slate-950 hover:underline underline-offset-4 transition-colors whitespace-nowrap"
            >
              Audit Checklist
            </a>
            {!confirmReset ? (
              <button
                type="button"
                onClick={() => setConfirmReset(true)}
                className="text-slate-500 hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap cursor-pointer"
              >
                Reset Draft
              </button>
            ) : (
              <span className="flex items-center gap-1.5 whitespace-nowrap">
                <button
                  type="button"
                  onClick={handleResetAll}
                  className="text-red-700 font-semibold hover:underline underline-offset-4 cursor-pointer text-xs"
                >
                  Confirm Reset
                </button>
                <span className="text-slate-300">/</span>
                <button
                  type="button"
                  onClick={() => setConfirmReset(false)}
                  className="text-slate-500 hover:text-slate-900 cursor-pointer text-xs"
                >
                  Cancel
                </button>
              </span>
            )}
          </nav>

          {/* Right Action Controls: PWA Install Button + Word Download + Mobile Hamburger */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            {/* Install App Button in Menu Bar */}
            <button
              type="button"
              onClick={() => pwa.install()}
              title={
                pwa.isInstalled
                  ? 'Audit Working Paper Pro is installed'
                  : pwa.deviceType === 'mobile'
                    ? 'Add to Mobile Home Screen'
                    : 'Install as Desktop App'
              }
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 sm:py-2 text-xs font-semibold rounded-lg border transition-all cursor-pointer whitespace-nowrap shrink-0 active:scale-95 ${
                pwa.isInstalled
                  ? 'bg-slate-100 border-slate-200 text-slate-700 hover:bg-slate-200/80'
                  : 'bg-emerald-50 border-emerald-300 text-emerald-900 hover:bg-emerald-100 hover:border-emerald-400 shadow-xs'
              }`}
            >
              {pwa.isInstalled ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-700 stroke-[2.5]" />
                  <span className="hidden sm:inline">Installed</span>
                  <span className="sm:hidden">Installed</span>
                </>
              ) : (
                <>
                  <Download className="w-3.5 h-3.5 text-emerald-700" />
                  <span>
                    {pwa.deviceType === 'mobile'
                      ? 'Add to Home Screen'
                      : 'Install App'}
                  </span>
                </>
              )}
            </button>

            {/* Generate Word Action */}
            <button
              type="button"
              disabled={isGenerating}
              onClick={handleGenerateWord}
              className="inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm font-semibold text-white bg-blue-900 rounded-lg hover:bg-blue-950 disabled:opacity-60 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-900 shadow-xs"
            >
              <FileDown className="w-4 h-4 shrink-0" />
              <span className="hidden sm:inline">
                {isGenerating ? 'Generating...' : 'Generate Word (.docx)'}
              </span>
              <span className="sm:hidden">
                {isGenerating ? '...' : 'Export'}
              </span>
            </button>

            {/* Mobile / Tablet Menu Toggle */}
            <button
              type="button"
              aria-label="Open mobile menu"
              onClick={() => setMobileMenuOpen(true)}
              className="xl:hidden p-2 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors cursor-pointer"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile / Tablet Slide-out Drawer */}
      {mobileMenuOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex justify-end xl:hidden bg-slate-950/60 backdrop-blur-xs animate-in fade-in duration-200"
        >
          <div className="w-full max-w-xs bg-white h-full shadow-2xl flex flex-col justify-between overflow-y-auto p-5 animate-in slide-in-from-right duration-200">
            <div className="space-y-6">
              {/* Drawer Top */}
              <div className="flex items-center justify-between pb-4 border-b border-slate-100">
                <div className="flex items-center gap-2.5">
                  <span className="w-7 h-7 rounded-md bg-slate-900 text-white flex items-center justify-center">
                    <img
                      src="/icon.svg"
                      alt="Logo"
                      className="w-4 h-4 rounded-xs"
                    />
                  </span>
                  <span className="font-display text-sm font-bold text-slate-950">
                    Audit Working Paper Pro
                  </span>
                </div>
                <button
                  type="button"
                  aria-label="Close menu"
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-1.5 text-slate-400 hover:text-slate-800 rounded-lg cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Install PWA Prompt Box in Menu */}
              <div className="p-3.5 bg-emerald-50/70 border border-emerald-200 rounded-xl space-y-2">
                <div className="flex items-center gap-2 font-semibold text-xs text-emerald-950">
                  <Download className="w-4 h-4 text-emerald-700" />
                  <span>
                    {pwa.isInstalled
                      ? 'Application Installed'
                      : pwa.deviceType === 'mobile'
                        ? 'Add to Home Screen'
                        : 'Install Desktop App'}
                  </span>
                </div>
                <p className="text-[11px] text-emerald-900 leading-relaxed">
                  {pwa.isInstalled
                    ? 'Running as standalone offline Progressive Web App.'
                    : 'Get fast one-tap access from your device home screen or desktop.'}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    pwa.install();
                  }}
                  className="w-full py-2 px-3 text-xs font-semibold bg-emerald-700 hover:bg-emerald-800 text-white rounded-lg transition-colors cursor-pointer"
                >
                  {pwa.isInstalled ? 'View App Info' : 'Install / Add Now'}
                </button>
              </div>

              {/* Fast Jump Between 5 Tabs */}
              <div className="space-y-2">
                <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider px-1">
                  Audit Sections
                </div>
                <div className="space-y-1">
                  {AUDIT_TABS.map((tab, idx) => {
                    const sec = stats.bySection.find((s) => s.tabId === tab.id)!;
                    const isActive = activeTab === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => {
                          setActiveTab(tab.id);
                          setMobileMenuOpen(false);
                        }}
                        className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-xs font-medium transition-colors text-left cursor-pointer ${
                          isActive
                            ? 'bg-blue-900 text-white font-semibold'
                            : 'text-slate-700 hover:bg-slate-100'
                        }`}
                      >
                        <span className="truncate">
                          {idx + 1}. {tab.shortLabel}
                        </span>
                        <span
                          className={`font-mono tabular-nums text-[11px] ml-2 shrink-0 ${
                            isActive ? 'text-blue-200' : 'text-slate-400'
                          }`}
                        >
                          {sec.completed}/{sec.total}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Drawer Navigation Links */}
              <div className="space-y-2 pt-2 border-t border-slate-100">
                <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider px-1">
                  Quick Actions
                </div>
                <div className="space-y-1 text-xs">
                  <a
                    href="#engagement"
                    onClick={() => setMobileMenuOpen(false)}
                    className="block px-3 py-2 rounded-lg text-slate-700 hover:bg-slate-100"
                  >
                    Engagement Header Details
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setShowCharts(true);
                      setMobileMenuOpen(false);
                    }}
                    className="w-full text-left px-3 py-2 rounded-lg text-slate-700 hover:bg-slate-100 cursor-pointer"
                  >
                    View Overview Charts
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setMobileMenuOpen(false);
                      handleGenerateWord();
                    }}
                    className="w-full text-left px-3 py-2 rounded-lg text-blue-900 font-semibold hover:bg-blue-50 cursor-pointer"
                  >
                    Download Word Working Paper
                  </button>
                </div>
              </div>
            </div>

            {/* Reset Draft in Drawer */}
            <div className="pt-4 border-t border-slate-100">
              <button
                type="button"
                onClick={handleResetAll}
                className="w-full py-2 px-3 text-xs font-medium text-red-700 hover:bg-red-50 rounded-lg flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset All Form Data</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Main Content Area */}
      <main className="flex-1 max-w-[1360px] w-full mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6 space-y-5 sm:space-y-6">
        {/* Validation Alert */}
        {validationIssues.length > 0 && (
          <div
            role="alert"
            className="bg-red-50 border border-red-300 rounded-xl p-4 sm:p-5"
          >
            <div className="flex items-start justify-between gap-3 sm:gap-4">
              <div className="flex items-start gap-2.5 sm:gap-3">
                <AlertCircle className="w-5 h-5 text-red-700 shrink-0 mt-0.5" />
                <div>
                  <h2 className="text-xs sm:text-sm font-semibold text-red-900">
                    Team member required for Completed procedures
                  </h2>
                  <p className="text-xs sm:text-sm text-red-800 mt-0.5">
                    Select who performed the work for every procedure marked
                    Completed before generating the Word document (
                    <span className="font-mono tabular-nums font-semibold">
                      {validationIssues.length}
                    </span>{' '}
                    missing).
                  </p>
                  <ul className="mt-2.5 space-y-1">
                    {validationIssues.slice(0, 4).map((issue) => (
                      <li
                        key={issue.procedure.id}
                        className="flex flex-wrap items-center gap-x-1.5 gap-y-0.5 text-xs text-red-900"
                      >
                        <span className="font-semibold">{issue.tabLabel}</span>
                        <span className="text-red-400">·</span>
                        <span className="truncate max-w-xs sm:max-w-md">
                          {issue.procedure.text}
                        </span>
                        <button
                          type="button"
                          onClick={() => jumpToProcedure(issue)}
                          className="font-semibold text-red-800 underline hover:text-red-950 cursor-pointer"
                        >
                          Assign now
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              <button
                type="button"
                aria-label="Dismiss alert"
                onClick={() => setValidationIssues([])}
                className="text-red-700 hover:text-red-950 p-1 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* Export Status Banners */}
        {exportError && (
          <div
            role="alert"
            className="bg-red-50 border border-red-300 rounded-xl p-3.5 sm:p-4 flex items-center justify-between gap-3"
          >
            <div className="flex items-center gap-2.5 text-xs sm:text-sm text-red-900">
              <AlertCircle className="w-4 h-4 text-red-700 shrink-0" />
              <span>{exportError}</span>
            </div>
            <button
              type="button"
              onClick={() => setExportError(null)}
              className="text-red-700 hover:text-red-950 p-1 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        {exportSuccessFile && (
          <div
            role="status"
            className="bg-emerald-50 border border-emerald-300 rounded-xl p-3.5 sm:p-4 flex items-center justify-between gap-3"
          >
            <div className="flex items-center gap-2.5 text-xs sm:text-sm text-emerald-950">
              <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
              <span>
                Working paper downloaded:{' '}
                <span className="font-semibold break-all">
                  {exportSuccessFile}
                </span>
              </span>
            </div>
            <button
              type="button"
              onClick={() => setExportSuccessFile(null)}
              className="text-emerald-700 hover:text-emerald-950 p-1 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Engagement Header Details Panel (Auto-adjusting grid for Mobile, Tablet, Desktop) */}
        <section
          id="engagement"
          aria-labelledby="engagement-heading"
          className="bg-white border border-slate-200 rounded-xl p-4 sm:p-6 shadow-xs"
        >
          <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 pb-3 sm:pb-4 border-b border-slate-100">
            <div>
              <h1
                id="engagement-heading"
                className="text-sm sm:text-base font-semibold text-slate-950"
              >
                Engagement Header Details
              </h1>
              <p className="text-xs text-slate-500 mt-0.5">
                Client metadata & audit team roster used across checklist and
                generated Word file.
              </p>
            </div>
            <div className="text-xs text-slate-500 tabular-nums font-mono">
              {stats.total} Procedures · 5 Sections
            </div>
          </div>

          <div className="mt-4 sm:mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3.5 sm:gap-4 lg:gap-5">
            {/* Name of Auditee */}
            <div className="sm:col-span-1 lg:col-span-3">
              <label
                htmlFor="auditee-name"
                className="block text-xs font-semibold text-slate-700 mb-1"
              >
                Name of Auditee
              </label>
              <input
                id="auditee-name"
                type="text"
                value={header.auditeeName}
                onChange={(e) =>
                  setHeader((prev) => ({
                    ...prev,
                    auditeeName: e.target.value,
                  }))
                }
                placeholder="e.g., Horizon Manufacturing Pvt. Ltd."
                className="w-full h-10 px-3 text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 bg-white border border-slate-300 rounded-lg focus:border-blue-900 focus:outline-none focus:ring-2 focus:ring-blue-900/15"
              />
            </div>

            {/* Auditee Code */}
            <div className="sm:col-span-1 lg:col-span-2">
              <label
                htmlFor="auditee-code"
                className="block text-xs font-semibold text-slate-700 mb-1"
              >
                Auditee Code
              </label>
              <input
                id="auditee-code"
                type="text"
                value={header.auditeeCode}
                onChange={(e) =>
                  setHeader((prev) => ({
                    ...prev,
                    auditeeCode: e.target.value,
                  }))
                }
                placeholder="e.g., AUD-104"
                className="w-full h-10 px-3 text-xs sm:text-sm font-mono text-slate-900 placeholder:font-sans placeholder:text-slate-400 bg-white border border-slate-300 rounded-lg focus:border-blue-900 focus:outline-none focus:ring-2 focus:ring-blue-900/15"
              />
            </div>

            {/* Financial Year */}
            <div className="sm:col-span-1 lg:col-span-2">
              <label
                htmlFor="financial-year"
                className="block text-xs font-semibold text-slate-700 mb-1"
              >
                Financial Year
              </label>
              <select
                id="financial-year"
                value={header.financialYear}
                onChange={(e) =>
                  setHeader((prev) => ({
                    ...prev,
                    financialYear: e.target.value as FinancialYearOption,
                  }))
                }
                className="w-full h-10 px-3 text-xs sm:text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:border-blue-900 focus:outline-none focus:ring-2 focus:ring-blue-900/15 cursor-pointer"
              >
                {FINANCIAL_YEARS.map((fy) => (
                  <option key={fy} value={fy}>
                    {fy}
                  </option>
                ))}
              </select>
            </div>

            {/* Audit Team Members */}
            <div className="sm:col-span-1 lg:col-span-5">
              <label
                htmlFor="team-members"
                className="block text-xs font-semibold text-slate-700 mb-1"
              >
                Audit Team Members (comma separated)
              </label>
              <input
                id="team-members"
                type="text"
                value={header.teamMembersRaw}
                onChange={(e) =>
                  setHeader((prev) => ({
                    ...prev,
                    teamMembersRaw: e.target.value,
                  }))
                }
                placeholder="e.g., Mr Amit Sharma, Ms Riya Gupta, CA Neha Das"
                className="w-full h-10 px-3 text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 bg-white border border-slate-300 rounded-lg focus:border-blue-900 focus:outline-none focus:ring-2 focus:ring-blue-900/15"
              />
              <p className="mt-1 text-[11px] text-slate-500 truncate">
                {teamMembers.length > 0 ? (
                  <>
                    <span className="font-semibold text-slate-700 tabular-nums">
                      Roster ({teamMembers.length}):
                    </span>{' '}
                    {teamMembers.join(' · ')}
                  </>
                ) : (
                  'Names entered here populate procedure assignment dropdowns.'
                )}
              </p>
            </div>
          </div>
        </section>

        {/* Summary Metric Strip & Infographic Charts */}
        <section id="overview" aria-label="Working Paper Summary">
          <div className="bg-white border border-slate-200 rounded-xl p-4 sm:p-5 shadow-xs flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            {/* Responsive KPI Grid: 2 cols on mobile, 5 on tablet & desktop */}
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 sm:gap-4 flex-1">
              <div className="p-2 sm:p-0">
                <div className="text-[11px] sm:text-xs text-slate-500 font-medium">
                  Total
                </div>
                <div className="text-lg sm:text-xl font-bold font-mono tabular-nums text-slate-950">
                  {stats.total}
                </div>
              </div>
              <div className="p-2 sm:p-0">
                <div className="text-[11px] sm:text-xs text-emerald-700 font-medium">
                  Completed
                </div>
                <div className="text-lg sm:text-xl font-bold font-mono tabular-nums text-emerald-700">
                  {stats.completed}
                </div>
              </div>
              <div className="p-2 sm:p-0">
                <div className="text-[11px] sm:text-xs text-amber-700 font-medium">
                  Pending
                </div>
                <div className="text-lg sm:text-xl font-bold font-mono tabular-nums text-amber-700">
                  {stats.pending}
                </div>
              </div>
              <div className="p-2 sm:p-0">
                <div className="text-[11px] sm:text-xs text-blue-800 font-medium">
                  In Progress
                </div>
                <div className="text-lg sm:text-xl font-bold font-mono tabular-nums text-blue-800">
                  {stats.inProgress}
                </div>
              </div>
              <div className="p-2 sm:p-0 col-span-2 sm:col-span-1 border-t sm:border-t-0 pt-2 sm:pt-0">
                <div className="text-[11px] sm:text-xs text-slate-600 font-medium">
                  Not Applicable
                </div>
                <div className="text-lg sm:text-xl font-bold font-mono tabular-nums text-slate-700">
                  {stats.na}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0 border-t md:border-t-0 md:border-l border-slate-200 pt-3 md:pt-0 md:pl-5">
              <button
                type="button"
                onClick={() => setShowCharts((prev) => !prev)}
                className="w-full md:w-auto inline-flex items-center justify-center gap-2 px-3.5 py-2 text-xs font-semibold text-slate-800 bg-slate-100 hover:bg-slate-200/80 rounded-lg transition-colors cursor-pointer"
              >
                <BarChart3 className="w-4 h-4 text-blue-900" />
                <span>
                  {showCharts ? 'Hide Charts' : 'Preview Infographic Charts'}
                </span>
              </button>
            </div>
          </div>

          {showCharts && <OverviewChartsPanel stats={stats} />}
        </section>

        {/* Checklist Workspace */}
        <section
          id="checklist"
          aria-label="Audit Procedures Checklist"
          className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-xs"
        >
          {/* Mobile Fast Section Dropdown (Shown on screens < 768px for 1-tap switching) */}
          <div className="md:hidden px-4 py-3 bg-slate-100/70 border-b border-slate-200">
            <label
              htmlFor="mobile-tab-select"
              className="block text-[11px] font-semibold text-slate-600 uppercase tracking-wider mb-1"
            >
              Active Section:
            </label>
            <select
              id="mobile-tab-select"
              value={activeTab}
              onChange={(e) => setActiveTab(e.target.value as AuditTabId)}
              className="w-full h-10 px-3 text-xs font-semibold text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-900/20 cursor-pointer"
            >
              {AUDIT_TABS.map((t, i) => {
                const s = stats.bySection.find((x) => x.tabId === t.id)!;
                return (
                  <option key={t.id} value={t.id}>
                    {i + 1}. {t.label} ({s.completed}/{s.total} Completed)
                  </option>
                );
              })}
            </select>
          </div>

          {/* Desktop & Tablet 5 Tabs Bar (Exact Required Order) */}
          <div
            role="tablist"
            aria-label="Audit sections"
            className="hidden md:flex items-center overflow-x-auto border-b border-slate-200 bg-slate-50/70 px-4"
          >
            {AUDIT_TABS.map((tab, idx) => {
              const sec = stats.bySection.find((s) => s.tabId === tab.id)!;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative px-4 py-3.5 text-xs lg:text-sm whitespace-nowrap shrink-0 transition-colors border-b-2 cursor-pointer focus-visible:outline-2 focus-visible:outline-blue-900 ${
                    isActive
                      ? 'border-blue-900 text-slate-950 font-semibold bg-white'
                      : 'border-transparent text-slate-600 hover:text-slate-900 font-medium'
                  }`}
                >
                  <span>
                    {idx + 1}. {tab.label}
                  </span>
                  <span className="ml-2 font-mono text-xs text-slate-400 tabular-nums">
                    {sec.completed}/{sec.total}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Section Description & Filter Toolbar */}
          <div className="px-4 sm:px-6 py-3.5 sm:py-4 border-b border-slate-200 space-y-3">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-1.5">
              <div>
                <h2 className="text-sm sm:text-base font-semibold text-slate-950">
                  {activeTabInfo.label}
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  {activeTabInfo.description}
                </p>
              </div>
              <div className="text-xs text-slate-600 tabular-nums flex flex-wrap items-center gap-1.5">
                <span className="font-semibold text-emerald-700">
                  {activeTabStats.completed} Completed
                </span>
                <span className="text-slate-300">·</span>
                <span className="font-semibold text-slate-700">
                  {activeTabStats.na} NA
                </span>
                <span className="text-slate-300">·</span>
                <span>{activeTabStats.inProgress} In Progress</span>
                <span className="text-slate-300">·</span>
                <span>{activeTabStats.pending} Pending</span>
                <span className="text-slate-300">·</span>
                <span>{activeTabStats.total} Total</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5 pt-1">
              {/* Search Bar */}
              <div className="relative flex-1 max-w-full sm:max-w-md">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={`Search in ${activeTabInfo.shortLabel}...`}
                  aria-label="Search procedures"
                  className="w-full h-9 pl-9 pr-8 text-xs text-slate-900 placeholder:text-slate-400 bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:border-blue-900 focus:outline-none focus:ring-2 focus:ring-blue-900/10"
                />
                {searchQuery && (
                  <button
                    type="button"
                    aria-label="Clear search"
                    onClick={() => setSearchQuery('')}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              {/* Status Filter Buttons + Collapse All */}
              <div className="flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0">
                <div
                  className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg shrink-0"
                  role="group"
                  aria-label="Filter by status"
                >
                  {(
                    [
                      'All',
                      'Unmarked',
                      'Completed',
                      'Pending',
                      'In Progress',
                      'NA',
                    ] as StatusFilter[]
                  ).map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setStatusFilter(opt)}
                      className={`px-2 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        statusFilter === opt
                          ? 'bg-white text-slate-950 shadow-xs'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>

                {groupedSubsections.length > 1 && (
                  <button
                    type="button"
                    onClick={toggleAllSubsections}
                    className="px-2.5 py-1.5 text-xs font-medium text-slate-600 hover:text-slate-950 border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {allCurrentCollapsed ? 'Expand All' : 'Collapse All'}
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Subsections & Procedure Rows */}
          {groupedSubsections.length === 0 ? (
            <div className="px-6 py-12 text-center">
              <p className="text-sm font-medium text-slate-700">
                No audit procedures match the current filter.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setStatusFilter('All');
                }}
                className="mt-3 px-3 py-1.5 text-xs font-semibold text-blue-900 border border-blue-900/30 rounded-lg hover:bg-blue-50 transition-colors cursor-pointer"
              >
                Clear filters
              </button>
            </div>
          ) : (
            <div className="divide-y divide-slate-200">
              {groupedSubsections.map((group) => {
                const collapseKey = `${activeTab}::${group.title}`;
                const isCollapsed = Boolean(collapsedSubsections[collapseKey]);

                return (
                  <div key={group.title}>
                    {/* Subsection Header */}
                    <button
                      type="button"
                      onClick={() => toggleSubsection(group.title)}
                      aria-expanded={!isCollapsed}
                      className="w-full px-4 sm:px-6 py-2.5 sm:py-3 bg-slate-50 hover:bg-slate-100/80 flex items-center justify-between gap-3 text-left transition-colors cursor-pointer select-none"
                    >
                      <div className="flex items-center gap-2 min-w-0">
                        {isCollapsed ? (
                          <ChevronRight className="w-4 h-4 text-slate-500 shrink-0" />
                        ) : (
                          <ChevronDown className="w-4 h-4 text-slate-500 shrink-0" />
                        )}
                        <span className="text-xs sm:text-sm font-semibold text-slate-900 truncate">
                          {group.title}
                        </span>
                      </div>

                      <div className="text-[11px] sm:text-xs text-slate-500 tabular-nums whitespace-nowrap shrink-0">
                        <span className="font-medium text-emerald-700">
                          {group.completedCount} C
                        </span>
                        <span className="mx-1 text-slate-300">·</span>
                        <span className="font-medium text-slate-600">
                          {group.naCount} NA
                        </span>
                        <span className="mx-1 text-slate-300">·</span>
                        <span>{group.totalCount} Total</span>
                      </div>
                    </button>

                    {/* Subsection Rows */}
                    {!isCollapsed && (
                      <div className="divide-y divide-slate-100">
                        {group.items.map(({ proc, indexInSubsection }) => (
                          <ProcedureRow
                            key={proc.id}
                            indexInSubsection={indexInSubsection}
                            procedure={proc}
                            entry={getEntry(entries, proc.id)}
                            teamMembers={teamMembers}
                            highlighted={highlightedId === proc.id}
                            onStatusChange={handleStatusChange}
                            onTeamMemberChange={handleTeamMemberChange}
                            onRemarksChange={handleRemarksChange}
                          />
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </section>
      </main>

      {/* Mobile Sticky Bottom Floating Action Bar (< 640px) */}
      <aside
        aria-label="Mobile quick actions"
        className="sm:hidden fixed bottom-0 left-0 right-0 z-30 bg-white/95 backdrop-blur-md border-t border-slate-200 px-4 py-2 flex items-center justify-between gap-3 shadow-lg"
      >
        <div className="text-xs text-slate-700 truncate">
          <span className="font-semibold text-slate-950">
            {activeTabInfo.shortLabel}:
          </span>{' '}
          <span className="font-mono tabular-nums text-emerald-700 font-bold">
            {activeTabStats.completed}
          </span>
          /{activeTabStats.total} C
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => pwa.install()}
            className="p-2 text-slate-700 hover:text-slate-950 border border-slate-200 rounded-lg bg-slate-50 text-xs font-semibold"
            title="Install App"
          >
            <Download className="w-4 h-4 text-emerald-700" />
          </button>
          <button
            type="button"
            disabled={isGenerating}
            onClick={handleGenerateWord}
            className="flex items-center gap-1.5 px-3 py-2 bg-blue-900 text-white rounded-lg text-xs font-semibold shadow-xs"
          >
            <FileDown className="w-3.5 h-3.5" />
            <span>{isGenerating ? '...' : 'Download Word'}</span>
          </button>
        </div>
      </aside>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-white mt-8">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <span>
            Audit Working Paper Pro · Full PWA Offline & Cross-Device Support
          </span>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => pwa.install()}
              className="text-slate-600 hover:text-slate-950 hover:underline cursor-pointer"
            >
              {pwa.isInstalled
                ? 'App Installed'
                : pwa.deviceType === 'mobile'
                  ? 'Add to Home Screen'
                  : 'Install App'}
            </button>
            <span>·</span>
            <button
              type="button"
              disabled={isGenerating}
              onClick={handleGenerateWord}
              className="font-semibold text-blue-900 hover:underline cursor-pointer"
            >
              Download Word Working Paper (.docx)
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
