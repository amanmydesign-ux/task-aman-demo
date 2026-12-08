import type { AuditProcedureItem, AuditTabDefinition, FinancialYearOption, ProcedureStatus } from '../types/audit';

export const FINANCIAL_YEARS: FinancialYearOption[] = [
  'FY 2024-25',
  'FY 2025-26',
  'FY 2026-27',
];

export const PROCEDURE_STATUSES: ProcedureStatus[] = [
  'Completed',
  'Pending',
  'In Progress',
  'NA',
];

export const AUDIT_TABS: AuditTabDefinition[] = [
  {
    id: 'balance_sheet',
    label: 'Balance Sheet',
    shortLabel: 'Balance Sheet',
    description: 'Non-current assets, current assets, equity, borrowings, payables, and provisions.',
  },
  {
    id: 'profit_and_loss',
    label: 'Profit and Loss',
    shortLabel: 'Profit & Loss',
    description: 'Revenue, cost of materials, employee benefits, depreciation, finance costs, expenses, and taxes.',
  },
  {
    id: 'accounting_standards',
    label: 'Accounting Standard Compliance',
    shortLabel: 'AS / Ind AS',
    description: 'Ind AS / AS recognition, measurement, leases, actuarial, deferred tax, RPTs, and going concern.',
  },
  {
    id: 'gst_compliance',
    label: 'GST Compliance',
    shortLabel: 'GST Compliance',
    description: 'GSTR-1, GSTR-2B/2A, and GSTR-3B reconciliations with books and export tax receivables.',
  },
  {
    id: 'other_compliances',
    label: 'Other Compliances',
    shortLabel: 'Other Compliances',
    description: 'CARO 2020, Schedule III disclosures, ROC/MSME filings, statutory dues, customs, and litigations.',
  },
];

export const AUDIT_PROCEDURES: AuditProcedureItem[] = [
  // =========================================================================
  // 1. BALANCE SHEET (87 procedures)
  // =========================================================================
  // Property, Plant & Equipment (PPE)
  {
    id: 'bs-ppe-1',
    tabId: 'balance_sheet',
    subsection: 'Property, Plant & Equipment (PPE)',
    text: 'Obtain PPE Register; verify useful life, residual value and depreciation rate as per Schedule II / AS 10 / Ind AS 16',
  },
  {
    id: 'bs-ppe-2',
    tabId: 'balance_sheet',
    subsection: 'Property, Plant & Equipment (PPE)',
    text: 'Reperform depreciation computation to check accuracy',
  },
  {
    id: 'bs-ppe-3',
    tabId: 'balance_sheet',
    subsection: 'Property, Plant & Equipment (PPE)',
    text: 'Substantive testing of additions and disposals during the year',
  },
  {
    id: 'bs-ppe-4',
    tabId: 'balance_sheet',
    subsection: 'Property, Plant & Equipment (PPE)',
    text: 'Verify title deeds of immovable property; check joint-name disclosures',
  },
  {
    id: 'bs-ppe-5',
    tabId: 'balance_sheet',
    subsection: 'Property, Plant & Equipment (PPE)',
    text: 'Check revaluation of PPE during year; obtain registered valuer report',
  },
  {
    id: 'bs-ppe-6',
    tabId: 'balance_sheet',
    subsection: 'Property, Plant & Equipment (PPE)',
    text: 'Verify assets destroyed / decapitalised — check WDV written off',
  },

  // Capital Work-In-Progress (CWIP)
  {
    id: 'bs-cwip-1',
    tabId: 'balance_sheet',
    subsection: 'Capital Work-In-Progress (CWIP)',
    text: 'Obtain CWIP movement sheet; verify ageing schedule',
  },
  {
    id: 'bs-cwip-2',
    tabId: 'balance_sheet',
    subsection: 'Capital Work-In-Progress (CWIP)',
    text: 'Obtain installation / completion certificates for CWIP capitalised during year',
  },
  {
    id: 'bs-cwip-3',
    tabId: 'balance_sheet',
    subsection: 'Capital Work-In-Progress (CWIP)',
    text: 'Verify CWIP completion plan for overdue / cost-overrun projects',
  },
  {
    id: 'bs-cwip-4',
    tabId: 'balance_sheet',
    subsection: 'Capital Work-In-Progress (CWIP)',
    text: 'Obtain status report of major projects as at year end',
  },

  // Intangible Assets / Intangible Assets under Development
  {
    id: 'bs-intang-1',
    tabId: 'balance_sheet',
    subsection: 'Intangible Assets / Intangible Assets under Development',
    text: 'Verify ownership of patents/trademarks from register / certificate',
  },
  {
    id: 'bs-intang-2',
    tabId: 'balance_sheet',
    subsection: 'Intangible Assets / Intangible Assets under Development',
    text: 'Ensure trademark renewal not lapsed; verify renewal fee payment',
  },
  {
    id: 'bs-intang-3',
    tabId: 'balance_sheet',
    subsection: 'Intangible Assets / Intangible Assets under Development',
    text: 'Verify Intangible Assets under Development — check approval and capitalisation criteria',
  },

  // Non-Current Investments
  {
    id: 'bs-nci-1',
    tabId: 'balance_sheet',
    subsection: 'Non-Current Investments',
    text: 'Obtain lead schedule; verify board approval for investments',
  },
  {
    id: 'bs-nci-2',
    tabId: 'balance_sheet',
    subsection: 'Non-Current Investments',
    text: 'Carry out physical inspection of share certificates / demat statement',
  },
  {
    id: 'bs-nci-3',
    tabId: 'balance_sheet',
    subsection: 'Non-Current Investments',
    text: 'Verify DP / custodial statement confirming holdings',
  },

  // Non-Current Loans & Advances (Security Deposits)
  {
    id: 'bs-ncla-1',
    tabId: 'balance_sheet',
    subsection: 'Non-Current Loans & Advances (Security Deposits)',
    text: 'Obtain schedule of security deposits; verify additions and deletions',
  },
  {
    id: 'bs-ncla-2',
    tabId: 'balance_sheet',
    subsection: 'Non-Current Loans & Advances (Security Deposits)',
    text: 'Check classification Current vs Non-Current on basis of agreements',
  },
  {
    id: 'bs-ncla-3',
    tabId: 'balance_sheet',
    subsection: 'Non-Current Loans & Advances (Security Deposits)',
    text: 'Check allowance for doubtful deposits on inactive / long-standing deposits',
  },

  // Other Financial Assets (NC)
  {
    id: 'bs-ofanc-1',
    tabId: 'balance_sheet',
    subsection: 'Other Financial Assets (NC) — Fixed Deposits > 12 months / Others',
    text: 'Obtain FD movement chart with interest working',
  },
  {
    id: 'bs-ofanc-2',
    tabId: 'balance_sheet',
    subsection: 'Other Financial Assets (NC) — Fixed Deposits > 12 months / Others',
    text: 'Verify FD certificates and bank confirmations',
  },
  {
    id: 'bs-ofanc-3',
    tabId: 'balance_sheet',
    subsection: 'Other Financial Assets (NC) — Fixed Deposits > 12 months / Others',
    text: 'Obtain schedule for insurance claims receivable; check allowance if any',
  },

  // Government Grants (NC)
  {
    id: 'bs-ggnc-1',
    tabId: 'balance_sheet',
    subsection: 'Government Grants (NC)',
    text: 'Obtain list of Government Grants; verify acknowledgement letters',
  },

  // Current Tax Assets (Advance Tax / TDS Receivable)
  {
    id: 'bs-cta-1',
    tabId: 'balance_sheet',
    subsection: 'Current Tax Assets (Advance Tax / TDS Receivable)',
    text: 'Obtain Form 26AS; reconcile with books of account',
  },
  {
    id: 'bs-cta-2',
    tabId: 'balance_sheet',
    subsection: 'Current Tax Assets (Advance Tax / TDS Receivable)',
    text: 'Map refunds from refund orders / tax portal; reconcile with books',
  },
  {
    id: 'bs-cta-3',
    tabId: 'balance_sheet',
    subsection: 'Current Tax Assets (Advance Tax / TDS Receivable)',
    text: 'Verify demand / refund status on Income Tax portal',
  },

  // Other Non-Current Assets (Prepaid / Capital Advances)
  {
    id: 'bs-onca-1',
    tabId: 'balance_sheet',
    subsection: 'Other Non-Current Assets (Prepaid / Capital Advances)',
    text: 'Obtain and verify Prepaid Expenses schedule; check Current vs NC bifurcation',
  },
  {
    id: 'bs-onca-2',
    tabId: 'balance_sheet',
    subsection: 'Other Non-Current Assets (Prepaid / Capital Advances)',
    text: 'Obtain list of Capital Advances; verify agreements and ageing',
  },
  {
    id: 'bs-onca-3',
    tabId: 'balance_sheet',
    subsection: 'Other Non-Current Assets (Prepaid / Capital Advances)',
    text: 'Check movement and status of capital advances — any impairment needed?',
  },

  // Inventories
  {
    id: 'bs-inv-1',
    tabId: 'balance_sheet',
    subsection: 'Inventories',
    text: 'Obtain and verify physical verification report; check differences',
  },
  {
    id: 'bs-inv-2',
    tabId: 'balance_sheet',
    subsection: 'Inventories',
    text: 'Obtain confirmations from inventory held at third-party locations',
  },
  {
    id: 'bs-inv-3',
    tabId: 'balance_sheet',
    subsection: 'Inventories',
    text: 'Obtain inventory ageing; check provision for slow-moving / obsolete items',
  },
  {
    id: 'bs-inv-4',
    tabId: 'balance_sheet',
    subsection: 'Inventories',
    text: 'Obtain schedule for stores, spares and consumables',
  },
  {
    id: 'bs-inv-5',
    tabId: 'balance_sheet',
    subsection: 'Inventories',
    text: 'Verify roll-backward / roll-forward procedures if physical verification not at year end',
  },

  // Trade Receivables
  {
    id: 'bs-tr-1',
    tabId: 'balance_sheet',
    subsection: 'Trade Receivables',
    text: 'Obtain party-wise ageing schedule (disputed / undisputed)',
  },
  {
    id: 'bs-tr-2',
    tabId: 'balance_sheet',
    subsection: 'Trade Receivables',
    text: 'Float balance confirmations to sample customers (document SA 505 compliance)',
  },
  {
    id: 'bs-tr-3',
    tabId: 'balance_sheet',
    subsection: 'Trade Receivables',
    text: 'Obtain subsequent bank statements; check subsequent clearances',
  },
  {
    id: 'bs-tr-4',
    tabId: 'balance_sheet',
    subsection: 'Trade Receivables',
    text: 'Obtain reconciliation for parties confirming balance differences',
  },
  {
    id: 'bs-tr-5',
    tabId: 'balance_sheet',
    subsection: 'Trade Receivables',
    text: 'Check MSME-related receivables classification if applicable',
  },

  // Cash & Cash Equivalents
  {
    id: 'bs-cash-1',
    tabId: 'balance_sheet',
    subsection: 'Cash & Cash Equivalents',
    text: 'Obtain list of all bank accounts; obtain bank statements for the year',
  },
  {
    id: 'bs-cash-2',
    tabId: 'balance_sheet',
    subsection: 'Cash & Cash Equivalents',
    text: 'Obtain Bank Reconciliation Statement for year end; check long-pending items',
  },
  {
    id: 'bs-cash-3',
    tabId: 'balance_sheet',
    subsection: 'Cash & Cash Equivalents',
    text: 'Float direct bank balance confirmations; receive confirmations',
  },
  {
    id: 'bs-cash-4',
    tabId: 'balance_sheet',
    subsection: 'Cash & Cash Equivalents',
    text: 'Physically verify cash on hand; obtain cash certificate from management',
  },
  {
    id: 'bs-cash-5',
    tabId: 'balance_sheet',
    subsection: 'Cash & Cash Equivalents',
    text: 'Verify FD certificates (upto 12 months maturity) and interest working',
  },

  // Current Loans & Advances (Security Deposit — Current)
  {
    id: 'bs-cla-1',
    tabId: 'balance_sheet',
    subsection: 'Current Loans & Advances (Security Deposit — Current)',
    text: 'Obtain schedule; verify additions and deletions on sample basis',
  },
  {
    id: 'bs-cla-2',
    tabId: 'balance_sheet',
    subsection: 'Current Loans & Advances (Security Deposit — Current)',
    text: 'Verify Current vs Non-Current classification per agreements',
  },
  {
    id: 'bs-cla-3',
    tabId: 'balance_sheet',
    subsection: 'Current Loans & Advances (Security Deposit — Current)',
    text: 'Obtain balance confirmations from sample parties',
  },

  // Other Current Assets
  {
    id: 'bs-oca-1',
    tabId: 'balance_sheet',
    subsection: 'Other Current Assets',
    text: 'Obtain and verify Prepaid Expenses schedule; verify sample agreements',
  },
  {
    id: 'bs-oca-2',
    tabId: 'balance_sheet',
    subsection: 'Other Current Assets',
    text: 'Obtain list of Imprest Advances; check ageing and confirm from employees',
  },
  {
    id: 'bs-oca-3',
    tabId: 'balance_sheet',
    subsection: 'Other Current Assets',
    text: 'Obtain list of Advance to Suppliers; check ageing and allowance for doubtful advances',
  },

  // Equity Share Capital / Partners' Capital
  {
    id: 'bs-eq-1',
    tabId: 'balance_sheet',
    subsection: "Equity Share Capital / Partners' Capital",
    text: 'Verify authorised and issued capital from MCA master data / Registration Certificate',
  },
  {
    id: 'bs-eq-2',
    tabId: 'balance_sheet',
    subsection: "Equity Share Capital / Partners' Capital",
    text: 'Obtain list of shareholders / partners as at year end',
  },
  {
    id: 'bs-eq-3',
    tabId: 'balance_sheet',
    subsection: "Equity Share Capital / Partners' Capital",
    text: 'Obtain and verify direct confirmation from shareholders / partners',
  },
  {
    id: 'bs-eq-4',
    tabId: 'balance_sheet',
    subsection: "Equity Share Capital / Partners' Capital",
    text: 'Trace movements in capital during the year; verify supporting documents',
  },

  // Other Equity / Reserves & Surplus
  {
    id: 'bs-oeq-1',
    tabId: 'balance_sheet',
    subsection: 'Other Equity / Reserves & Surplus',
    text: 'Verify retained earnings / P&L balance with prior year financial statements',
  },
  {
    id: 'bs-oeq-2',
    tabId: 'balance_sheet',
    subsection: 'Other Equity / Reserves & Surplus',
    text: 'Check correct transfer of current year profit / loss',
  },
  {
    id: 'bs-oeq-3',
    tabId: 'balance_sheet',
    subsection: 'Other Equity / Reserves & Surplus',
    text: 'Verify impact of buyback, reissue of shares, revaluation reserve if any',
  },
  {
    id: 'bs-oeq-4',
    tabId: 'balance_sheet',
    subsection: 'Other Equity / Reserves & Surplus',
    text: 'Verify other reserves movement — Capital Redemption Reserve, Securities Premium etc.',
  },

  // Long-Term Borrowings
  {
    id: 'bs-ltb-1',
    tabId: 'balance_sheet',
    subsection: 'Long-Term Borrowings',
    text: 'Obtain sanction letters and loan agreements for all outstanding borrowings',
  },
  {
    id: 'bs-ltb-2',
    tabId: 'balance_sheet',
    subsection: 'Long-Term Borrowings',
    text: 'Obtain balance confirmation from banks / lenders as at year end',
  },
  {
    id: 'bs-ltb-3',
    tabId: 'balance_sheet',
    subsection: 'Long-Term Borrowings',
    text: 'Obtain loan repayment schedule; verify principal repaid from bank statements',
  },
  {
    id: 'bs-ltb-4',
    tabId: 'balance_sheet',
    subsection: 'Long-Term Borrowings',
    text: 'Verify interest accrued working; map with loan agreements',
  },
  {
    id: 'bs-ltb-5',
    tabId: 'balance_sheet',
    subsection: 'Long-Term Borrowings',
    text: 'Check borrowing utilisation — verify purpose as per sanction letter',
  },
  {
    id: 'bs-ltb-6',
    tabId: 'balance_sheet',
    subsection: 'Long-Term Borrowings',
    text: 'Check stock statements / other returns submitted to banks are in agreement with books',
  },
  {
    id: 'bs-ltb-7',
    tabId: 'balance_sheet',
    subsection: 'Long-Term Borrowings',
    text: 'Check Current vs Non-Current classification of borrowings',
  },

  // Lease Liability (Non-Current)
  {
    id: 'bs-llnc-1',
    tabId: 'balance_sheet',
    subsection: 'Lease Liability (Non-Current)',
    text: 'Obtain lease agreements; verify lease terms, rent escalation and options',
  },
  {
    id: 'bs-llnc-2',
    tabId: 'balance_sheet',
    subsection: 'Lease Liability (Non-Current)',
    text: 'Check correct bifurcation between Current and Non-Current lease liability',
  },

  // Deferred Grant (Non-Current)
  {
    id: 'bs-dgnc-1',
    tabId: 'balance_sheet',
    subsection: 'Deferred Grant (Non-Current)',
    text: 'Obtain schedule for Government Grants; verify active EPCG licences',
  },

  // Non-Current Provisions
  {
    id: 'bs-ncp-1',
    tabId: 'balance_sheet',
    subsection: 'Non-Current Provisions (Gratuity / Leave Encashment / Decommissioning)',
    text: 'Verify Current vs Non-Current split of provisions',
  },

  // Short-Term Borrowings / Current Maturities of Long-Term Debt
  {
    id: 'bs-stb-1',
    tabId: 'balance_sheet',
    subsection: 'Short-Term Borrowings / Current Maturities of Long-Term Debt',
    text: 'Obtain sanction letters; verify outstanding balance from bank statement / confirmation',
  },
  {
    id: 'bs-stb-2',
    tabId: 'balance_sheet',
    subsection: 'Short-Term Borrowings / Current Maturities of Long-Term Debt',
    text: 'Check stock statement submitted to bank is in agreement with books',
  },
  {
    id: 'bs-stb-3',
    tabId: 'balance_sheet',
    subsection: 'Short-Term Borrowings / Current Maturities of Long-Term Debt',
    text: 'Verify interest accrued but not due on borrowings',
  },

  // Trade Payables
  {
    id: 'bs-tp-1',
    tabId: 'balance_sheet',
    subsection: 'Trade Payables',
    text: 'Obtain party-wise list of creditors with ageing (disputed / undisputed)',
  },
  {
    id: 'bs-tp-2',
    tabId: 'balance_sheet',
    subsection: 'Trade Payables',
    text: 'Obtain vendor-wise list of open invoices',
  },
  {
    id: 'bs-tp-3',
    tabId: 'balance_sheet',
    subsection: 'Trade Payables',
    text: 'Float balance confirmations to sample vendors (SA 505 compliance)',
  },
  {
    id: 'bs-tp-4',
    tabId: 'balance_sheet',
    subsection: 'Trade Payables',
    text: 'Verify subsequent payments from April bank statement',
  },

  // Other Financial Liabilities (Current)
  {
    id: 'bs-oflc-1',
    tabId: 'balance_sheet',
    subsection: 'Other Financial Liabilities (Current)',
    text: 'Verify employee benefits payable — obtain employee-wise schedule for salary payable',
  },
  {
    id: 'bs-oflc-2',
    tabId: 'balance_sheet',
    subsection: 'Other Financial Liabilities (Current)',
    text: 'Check pending Full & Final settlements if any',
  },
  {
    id: 'bs-oflc-3',
    tabId: 'balance_sheet',
    subsection: 'Other Financial Liabilities (Current)',
    text: 'Obtain PO / agreements for capital creditors to verify capital nature',
  },
  {
    id: 'bs-oflc-4',
    tabId: 'balance_sheet',
    subsection: 'Other Financial Liabilities (Current)',
    text: 'Obtain balance confirmation for capital creditors (related parties separately)',
  },
  {
    id: 'bs-oflc-5',
    tabId: 'balance_sheet',
    subsection: 'Other Financial Liabilities (Current)',
    text: 'Obtain active forward contracts; verify MTM liability working from bank',
  },

  // Provisions (Current)
  {
    id: 'bs-provc-1',
    tabId: 'balance_sheet',
    subsection: 'Provisions (Current)',
    text: 'Obtain actuarial report for current portion of Gratuity and Leave Encashment',
  },
  {
    id: 'bs-provc-2',
    tabId: 'balance_sheet',
    subsection: 'Provisions (Current)',
    text: 'Obtain details of expense provisions — verify authorisation and estimates',
  },
  {
    id: 'bs-provc-3',
    tabId: 'balance_sheet',
    subsection: 'Provisions (Current)',
    text: 'Verify provision for Income Tax (current year) computation',
  },

  // Other Current Liabilities
  {
    id: 'bs-ocl-1',
    tabId: 'balance_sheet',
    subsection: 'Other Current Liabilities / Customer Advances & Schemes',
    text: 'Obtain list of customers from whom advances received; verify ageing',
  },
  {
    id: 'bs-ocl-2',
    tabId: 'balance_sheet',
    subsection: 'Other Current Liabilities / Customer Advances & Schemes',
    text: 'Verify distributor scheme provision with approvals and calculations',
  },

  // Capital Commitments
  {
    id: 'bs-capc-1',
    tabId: 'balance_sheet',
    subsection: 'Capital Commitments',
    text: 'Verify capital commitments — check contracts signed but work not started',
  },

  // =========================================================================
  // 2. PROFIT AND LOSS (61 procedures)
  // =========================================================================
  // Revenue from Operations
  {
    id: 'pl-rev-1',
    tabId: 'profit_and_loss',
    subsection: 'Revenue from Operations',
    text: 'Perform sales walkthrough; test operating effectiveness of controls',
  },
  {
    id: 'pl-rev-2',
    tabId: 'profit_and_loss',
    subsection: 'Revenue from Operations',
    text: 'Substantive testing on sample invoices — verify with delivery challans, e-way bills',
  },
  {
    id: 'pl-rev-3',
    tabId: 'profit_and_loss',
    subsection: 'Revenue from Operations',
    text: 'Perform sales analytical (month-wise, product-wise, segment-wise YoY)',
  },
  {
    id: 'pl-rev-4',
    tabId: 'profit_and_loss',
    subsection: 'Revenue from Operations',
    text: 'Perform cut-off testing — verify invoices raised just before and after year end',
  },
  {
    id: 'pl-rev-5',
    tabId: 'profit_and_loss',
    subsection: 'Revenue from Operations',
    text: 'Perform test of details for Other Operating Revenue (scrap, export incentives etc.)',
  },
  {
    id: 'pl-rev-6',
    tabId: 'profit_and_loss',
    subsection: 'Revenue from Operations',
    text: 'Check sequence of invoice series; identify cancelled invoices',
  },

  // Other Income
  {
    id: 'pl-oi-1',
    tabId: 'profit_and_loss',
    subsection: 'Other Income',
    text: 'Verify interest on Income Tax Refund from refund order and bank statement',
  },
  {
    id: 'pl-oi-2',
    tabId: 'profit_and_loss',
    subsection: 'Other Income',
    text: 'Obtain forex fluctuation working; verify gain computation',
  },
  {
    id: 'pl-oi-3',
    tabId: 'profit_and_loss',
    subsection: 'Other Income',
    text: 'Obtain and verify ECL written-back working',
  },
  {
    id: 'pl-oi-4',
    tabId: 'profit_and_loss',
    subsection: 'Other Income',
    text: 'Verify dividend income — accrual on establishment of right to receive',
  },
  {
    id: 'pl-oi-5',
    tabId: 'profit_and_loss',
    subsection: 'Other Income',
    text: 'Substantive testing for miscellaneous income items',
  },

  // Cost of Materials Consumed / Purchase of Stock-in-Trade
  {
    id: 'pl-pur-1',
    tabId: 'profit_and_loss',
    subsection: 'Cost of Materials Consumed / Purchase of Stock-in-Trade',
    text: 'Substantive testing of purchase invoices',
  },
  {
    id: 'pl-pur-2',
    tabId: 'profit_and_loss',
    subsection: 'Cost of Materials Consumed / Purchase of Stock-in-Trade',
    text: 'Test of Controls on purchase process',
  },
  {
    id: 'pl-pur-3',
    tabId: 'profit_and_loss',
    subsection: 'Cost of Materials Consumed / Purchase of Stock-in-Trade',
    text: 'Perform purchase cut-off testing',
  },
  {
    id: 'pl-pur-4',
    tabId: 'profit_and_loss',
    subsection: 'Cost of Materials Consumed / Purchase of Stock-in-Trade',
    text: 'Reconcile purchase register with books of account',
  },
  {
    id: 'pl-pur-5',
    tabId: 'profit_and_loss',
    subsection: 'Cost of Materials Consumed / Purchase of Stock-in-Trade',
    text: 'Verify inventory destroyed / written off — check insurance claim filed',
  },

  // Changes in Inventories
  {
    id: 'pl-chi-1',
    tabId: 'profit_and_loss',
    subsection: 'Changes in Inventories',
    text: 'Reconcile opening and closing stock with Balance Sheet inventory figures',
  },
  {
    id: 'pl-chi-2',
    tabId: 'profit_and_loss',
    subsection: 'Changes in Inventories',
    text: 'Cross-refer to Inventory caption work in Balance Sheet section',
  },
  {
    id: 'pl-chi-3',
    tabId: 'profit_and_loss',
    subsection: 'Changes in Inventories',
    text: 'Verify WIP, Finished Goods and SIT movement schedule',
  },

  // Employee Benefit Expenses
  {
    id: 'pl-emp-1',
    tabId: 'profit_and_loss',
    subsection: 'Employee Benefit Expenses',
    text: 'Obtain summary of monthly salary sheets; verify CTC structure',
  },
  {
    id: 'pl-emp-2',
    tabId: 'profit_and_loss',
    subsection: 'Employee Benefit Expenses',
    text: 'Verify salary of sample employees from appointment letters',
  },
  {
    id: 'pl-emp-3',
    tabId: 'profit_and_loss',
    subsection: 'Employee Benefit Expenses',
    text: 'Perform file testing for new joiners and leavers during the year',
  },
  {
    id: 'pl-emp-4',
    tabId: 'profit_and_loss',
    subsection: 'Employee Benefit Expenses',
    text: 'Send confirmation mails to sample employees (ghost employee check)',
  },
  {
    id: 'pl-emp-5',
    tabId: 'profit_and_loss',
    subsection: 'Employee Benefit Expenses',
    text: 'Verify bonus / ex-gratia — check management approval',
  },
  {
    id: 'pl-emp-6',
    tabId: 'profit_and_loss',
    subsection: 'Employee Benefit Expenses',
    text: 'Obtain expat computation and verify from debit notes of parent company',
  },
  {
    id: 'pl-emp-7',
    tabId: 'profit_and_loss',
    subsection: 'Employee Benefit Expenses',
    text: 'Verify contract manpower invoices and contractor agreements on sample basis',
  },
  {
    id: 'pl-emp-8',
    tabId: 'profit_and_loss',
    subsection: 'Employee Benefit Expenses',
    text: 'Verify actuarial report for Gratuity and Leave Encashment (refer Provisions)',
  },
  {
    id: 'pl-emp-9',
    tabId: 'profit_and_loss',
    subsection: 'Employee Benefit Expenses',
    text: 'Substantive testing for Staff Welfare Expenses',
  },

  // Depreciation & Amortisation
  {
    id: 'pl-dep-1',
    tabId: 'profit_and_loss',
    subsection: 'Depreciation & Amortisation',
    text: 'Obtain PPE Register; verify useful life and residual value',
  },
  {
    id: 'pl-dep-2',
    tabId: 'profit_and_loss',
    subsection: 'Depreciation & Amortisation',
    text: 'Reperform depreciation computation for accuracy',
  },
  {
    id: 'pl-dep-3',
    tabId: 'profit_and_loss',
    subsection: 'Depreciation & Amortisation',
    text: 'Verify amortisation of leasehold land / intangibles',
  },
  {
    id: 'pl-dep-4',
    tabId: 'profit_and_loss',
    subsection: 'Depreciation & Amortisation',
    text: 'Verify ROU Asset depreciation per Ind AS 116 working',
  },

  // Finance Costs
  {
    id: 'pl-fin-1',
    tabId: 'profit_and_loss',
    subsection: 'Finance Costs',
    text: 'Obtain and verify interest schedule; reperform calculations',
  },
  {
    id: 'pl-fin-2',
    tabId: 'profit_and_loss',
    subsection: 'Finance Costs',
    text: 'Verify interest rates from sanction letters / bank advice',
  },
  {
    id: 'pl-fin-3',
    tabId: 'profit_and_loss',
    subsection: 'Finance Costs',
    text: 'Obtain and verify Ind AS 116 interest on Lease Liability',
  },
  {
    id: 'pl-fin-4',
    tabId: 'profit_and_loss',
    subsection: 'Finance Costs',
    text: 'Verify unwinding of discount on decommissioning provision',
  },
  {
    id: 'pl-fin-5',
    tabId: 'profit_and_loss',
    subsection: 'Finance Costs',
    text: 'Obtain forex fluctuation working; verify exchange differences on borrowings',
  },

  // Other Expenses
  {
    id: 'pl-oe-1',
    tabId: 'profit_and_loss',
    subsection: 'Other Expenses',
    text: 'Select sample vouchers; verify invoices, authorisation, TDS compliance',
  },
  {
    id: 'pl-oe-2',
    tabId: 'profit_and_loss',
    subsection: 'Other Expenses',
    text: 'Analytical review on major heads — Power & Fuel, Repairs, Rent, Travelling',
  },
  {
    id: 'pl-oe-3',
    tabId: 'profit_and_loss',
    subsection: 'Other Expenses',
    text: 'Verify Rent expenses — check agreements; test Ind AS 116 short-term / low-value exclusions',
  },
  {
    id: 'pl-oe-4',
    tabId: 'profit_and_loss',
    subsection: 'Other Expenses',
    text: 'Verify Royalty — obtain original agreement; check computation against sales',
  },
  {
    id: 'pl-oe-5',
    tabId: 'profit_and_loss',
    subsection: 'Other Expenses',
    text: 'Obtain Legal & Professional schedule; verify statutory audit / internal audit fees with proposals',
  },
  {
    id: 'pl-oe-6',
    tabId: 'profit_and_loss',
    subsection: 'Other Expenses',
    text: 'Check Legal case confirmation from legal vendors',
  },
  {
    id: 'pl-oe-7',
    tabId: 'profit_and_loss',
    subsection: 'Other Expenses',
    text: 'Verify Insurance — check from insurance policies; ensure pre-paid portion separated',
  },
  {
    id: 'pl-oe-8',
    tabId: 'profit_and_loss',
    subsection: 'Other Expenses',
    text: 'Obtain Selling & Distribution analytical — verify monthly provision vs actuals',
  },
  {
    id: 'pl-oe-9',
    tabId: 'profit_and_loss',
    subsection: 'Other Expenses',
    text: 'Verify Freight — obtain allocation sheets; test sample with invoices',
  },
  {
    id: 'pl-oe-10',
    tabId: 'profit_and_loss',
    subsection: 'Other Expenses',
    text: 'Obtain ECL provision working; verify as per Ind AS 109',
  },
  {
    id: 'pl-oe-11',
    tabId: 'profit_and_loss',
    subsection: 'Other Expenses',
    text: 'Verify Loss on Sale of PPE — obtain disposal documents and sale invoices',
  },
  {
    id: 'pl-oe-12',
    tabId: 'profit_and_loss',
    subsection: 'Other Expenses',
    text: 'Verify MTM Loss on Derivatives — obtain forward contract notes and bank MTM calculations',
  },
  {
    id: 'pl-oe-13',
    tabId: 'profit_and_loss',
    subsection: 'Other Expenses',
    text: 'Verify Miscellaneous Expenses — substantive testing on sample',
  },
  {
    id: 'pl-oe-14',
    tabId: 'profit_and_loss',
    subsection: 'Other Expenses',
    text: 'Ensure capital expenditure not incorrectly charged to revenue',
  },

  // Exceptional Items
  {
    id: 'pl-exc-1',
    tabId: 'profit_and_loss',
    subsection: 'Exceptional Items',
    text: 'Obtain detailed breakup of exceptional items; verify materiality and non-recurring nature',
  },
  {
    id: 'pl-exc-2',
    tabId: 'profit_and_loss',
    subsection: 'Exceptional Items',
    text: 'Substantive testing for exceptional items booked',
  },
  {
    id: 'pl-exc-3',
    tabId: 'profit_and_loss',
    subsection: 'Exceptional Items',
    text: 'Verify appropriate disclosure in financial statements',
  },

  // Taxes (Current & Deferred)
  {
    id: 'pl-tax-1',
    tabId: 'profit_and_loss',
    subsection: 'Taxes (Current & Deferred)',
    text: 'Verify current tax computation with tax returns / advance tax challan',
  },
  {
    id: 'pl-tax-2',
    tabId: 'profit_and_loss',
    subsection: 'Taxes (Current & Deferred)',
    text: 'Reconcile book profit vs taxable income (key differences)',
  },
  {
    id: 'pl-tax-3',
    tabId: 'profit_and_loss',
    subsection: 'Taxes (Current & Deferred)',
    text: 'Verify deferred tax working (refer DTA/DTL in Balance Sheet section)',
  },
  {
    id: 'pl-tax-4',
    tabId: 'profit_and_loss',
    subsection: 'Taxes (Current & Deferred)',
    text: 'Check correct recognition of prior year excess / short provision',
  },

  // Other Comprehensive Income (OCI)
  {
    id: 'pl-oci-1',
    tabId: 'profit_and_loss',
    subsection: 'Other Comprehensive Income (OCI) — if applicable',
    text: 'Verify actuarial gains/losses on defined benefit plans from actuarial report',
  },
  {
    id: 'pl-oci-2',
    tabId: 'profit_and_loss',
    subsection: 'Other Comprehensive Income (OCI) — if applicable',
    text: 'Verify fair value changes on equity instruments through OCI',
  },
  {
    id: 'pl-oci-3',
    tabId: 'profit_and_loss',
    subsection: 'Other Comprehensive Income (OCI) — if applicable',
    text: 'Check tax impact on OCI items',
  },

  // =========================================================================
  // 3. ACCOUNTING STANDARD COMPLIANCE (39 procedures)
  // =========================================================================
  // Leases (Ind AS 116 / AS 19)
  {
    id: 'as-lease-1',
    tabId: 'accounting_standards',
    subsection: 'Leases & Right-of-Use Assets (Ind AS 116 / AS 19)',
    text: 'Obtain ROU Asset working as per Ind AS 116; verify accuracy',
  },
  {
    id: 'as-lease-2',
    tabId: 'accounting_standards',
    subsection: 'Leases & Right-of-Use Assets (Ind AS 116 / AS 19)',
    text: 'Obtain and recompute Ind AS 116 / AS 19 lease liability working',
  },
  {
    id: 'as-lease-3',
    tabId: 'accounting_standards',
    subsection: 'Leases & Right-of-Use Assets (Ind AS 116 / AS 19)',
    text: 'Verify discount rate used for PV computation',
  },
  {
    id: 'as-lease-4',
    tabId: 'accounting_standards',
    subsection: 'Leases & Right-of-Use Assets (Ind AS 116 / AS 19)',
    text: 'Verify ROU Asset computation and depreciation',
  },
  {
    id: 'as-lease-5',
    tabId: 'accounting_standards',
    subsection: 'Leases & Right-of-Use Assets (Ind AS 116 / AS 19)',
    text: 'Obtain and recompute Current Lease Liability as per Ind AS 116',
  },

  // Inventories, Intangibles & Government Grants (AS 2 / AS 12 / AS 26 / Ind AS 2 / 20 / 38)
  {
    id: 'as-iig-1',
    tabId: 'accounting_standards',
    subsection: 'Inventories, Intangibles & Government Grants (AS 2 / AS 12 / AS 26 / Ind AS 2 / 20 / 38)',
    text: 'Check valuation — Weighted Average / FIFO as per accounting policy (AS 2 / Ind AS 2)',
  },
  {
    id: 'as-iig-2',
    tabId: 'accounting_standards',
    subsection: 'Inventories, Intangibles & Government Grants (AS 2 / AS 12 / AS 26 / Ind AS 2 / 20 / 38)',
    text: 'Perform Cost vs NRV testing',
  },
  {
    id: 'as-iig-3',
    tabId: 'accounting_standards',
    subsection: 'Inventories, Intangibles & Government Grants (AS 2 / AS 12 / AS 26 / Ind AS 2 / 20 / 38)',
    text: 'Review R&D expense account — check if any amount requires capitalisation',
  },
  {
    id: 'as-iig-4',
    tabId: 'accounting_standards',
    subsection: 'Inventories, Intangibles & Government Grants (AS 2 / AS 12 / AS 26 / Ind AS 2 / 20 / 38)',
    text: 'Ensure internally generated intangibles are NOT recognised',
  },
  {
    id: 'as-iig-5',
    tabId: 'accounting_standards',
    subsection: 'Inventories, Intangibles & Government Grants (AS 2 / AS 12 / AS 26 / Ind AS 2 / 20 / 38)',
    text: 'Verify treatment as per AS 12 / Ind AS 20',
  },
  {
    id: 'as-iig-6',
    tabId: 'accounting_standards',
    subsection: 'Inventories, Intangibles & Government Grants (AS 2 / AS 12 / AS 26 / Ind AS 2 / 20 / 38)',
    text: 'Verify deferred grant derecognised against assets destroyed / disposed',
  },
  {
    id: 'as-iig-7',
    tabId: 'accounting_standards',
    subsection: 'Inventories, Intangibles & Government Grants (AS 2 / AS 12 / AS 26 / Ind AS 2 / 20 / 38)',
    text: 'Verify Government Grant income as per Ind AS 20 / AS 12 — match with deferred grant schedule',
  },

  // Financial Instruments, Impairment & Share-Based Payments
  {
    id: 'as-fi-1',
    tabId: 'accounting_standards',
    subsection: 'Financial Instruments, Impairment & ESOP (AS 13 / AS 30 / AS 36 / Ind AS 102 / 109 / 28)',
    text: 'Check valuation as per AS 13 / Ind AS 109 / Ind AS 28',
  },
  {
    id: 'as-fi-2',
    tabId: 'accounting_standards',
    subsection: 'Financial Instruments, Impairment & ESOP (AS 13 / AS 30 / AS 36 / Ind AS 102 / 109 / 28)',
    text: 'Verify any permanent diminution / impairment in value',
  },
  {
    id: 'as-fi-3',
    tabId: 'accounting_standards',
    subsection: 'Financial Instruments, Impairment & ESOP (AS 13 / AS 30 / AS 36 / Ind AS 102 / 109 / 28)',
    text: 'Verify Ind AS 109 / AS 30 discounting working for security deposits',
  },
  {
    id: 'as-fi-4',
    tabId: 'accounting_standards',
    subsection: 'Financial Instruments, Impairment & ESOP (AS 13 / AS 30 / AS 36 / Ind AS 102 / 109 / 28)',
    text: 'Verify ECL / provision for doubtful debts working (Ind AS 109 / AS 36)',
  },
  {
    id: 'as-fi-5',
    tabId: 'accounting_standards',
    subsection: 'Financial Instruments, Impairment & ESOP (AS 13 / AS 30 / AS 36 / Ind AS 102 / 109 / 28)',
    text: 'Check ESOP accounting as per Ind AS 102 / Guidance Note if applicable',
  },
  {
    id: 'as-fi-6',
    tabId: 'accounting_standards',
    subsection: 'Financial Instruments, Impairment & ESOP (AS 13 / AS 30 / AS 36 / Ind AS 102 / 109 / 28)',
    text: 'Reperform MTM computation as per industry standard rates',
  },
  {
    id: 'as-fi-7',
    tabId: 'accounting_standards',
    subsection: 'Financial Instruments, Impairment & ESOP (AS 13 / AS 30 / AS 36 / Ind AS 102 / 109 / 28)',
    text: 'Verify Ind AS 109 / EIR working for interest income on financial assets',
  },

  // Employee Benefits, Provisions & Contingencies (AS 15 / AS 29 / Ind AS 19 / 37)
  {
    id: 'as-emp-1',
    tabId: 'accounting_standards',
    subsection: 'Employee Benefits, Provisions & Contingencies (AS 15 / AS 29 / Ind AS 19 / 37)',
    text: 'Obtain actuarial valuation report for Gratuity and Leave Encashment',
  },
  {
    id: 'as-emp-2',
    tabId: 'accounting_standards',
    subsection: 'Employee Benefits, Provisions & Contingencies (AS 15 / AS 29 / Ind AS 19 / 37)',
    text: 'Verify data sent to actuary; check assumptions (discount rate, salary escalation, mortality)',
  },
  {
    id: 'as-emp-3',
    tabId: 'accounting_standards',
    subsection: 'Employee Benefits, Provisions & Contingencies (AS 15 / AS 29 / Ind AS 19 / 37)',
    text: 'Obtain decommissioning / site restoration working; verify unwinding of provision',
  },
  {
    id: 'as-emp-4',
    tabId: 'accounting_standards',
    subsection: 'Employee Benefits, Provisions & Contingencies (AS 15 / AS 29 / Ind AS 19 / 37)',
    text: 'Check disclosure adequacy in Notes to Accounts',
  },

  // Deferred Tax Liability / Asset (AS 22 / Ind AS 12)
  {
    id: 'as-dt-1',
    tabId: 'accounting_standards',
    subsection: 'Deferred Tax Liability / Asset (AS 22 / Ind AS 12)',
    text: 'Obtain DTL/DTA computation; verify book value vs tax base of major items',
  },
  {
    id: 'as-dt-2',
    tabId: 'accounting_standards',
    subsection: 'Deferred Tax Liability / Asset (AS 22 / Ind AS 12)',
    text: 'Check timing / temporary differences — depreciation, provisions, lease etc.',
  },
  {
    id: 'as-dt-3',
    tabId: 'accounting_standards',
    subsection: 'Deferred Tax Liability / Asset (AS 22 / Ind AS 12)',
    text: 'Verify recognition of DTA — check probability of future taxable profits',
  },
  {
    id: 'as-dt-4',
    tabId: 'accounting_standards',
    subsection: 'Deferred Tax Liability / Asset (AS 22 / Ind AS 12)',
    text: 'Verify correct recognition in P&L vs OCI',
  },

  // Revenue Recognition & Prior Period Items (AS 9 / AS 5 / Ind AS 115 / 8)
  {
    id: 'as-rev-1',
    tabId: 'accounting_standards',
    subsection: 'Revenue Recognition & Prior Period Items (AS 9 / AS 5 / Ind AS 115 / 8)',
    text: 'Verify revenue recognition criteria as per Ind AS 115 / AS 9 — performance obligations, transaction price etc.',
  },
  {
    id: 'as-rev-2',
    tabId: 'accounting_standards',
    subsection: 'Revenue Recognition & Prior Period Items (AS 9 / AS 5 / Ind AS 115 / 8)',
    text: 'Check prior period errors — verify correct treatment as per AS 5 / Ind AS 8',
  },

  // Related Party Transactions (AS 18 / Ind AS 24)
  {
    id: 'as-rpt-1',
    tabId: 'accounting_standards',
    subsection: 'Related Party Transactions (AS 18 / Ind AS 24)',
    text: 'Obtain complete list of related parties from management',
  },
  {
    id: 'as-rpt-2',
    tabId: 'accounting_standards',
    subsection: 'Related Party Transactions (AS 18 / Ind AS 24)',
    text: 'Verify completeness of related party list with MCA data, shareholding etc.',
  },
  {
    id: 'as-rpt-3',
    tabId: 'accounting_standards',
    subsection: 'Related Party Transactions (AS 18 / Ind AS 24)',
    text: 'Obtain transaction-wise listing of all related party transactions during year',
  },
  {
    id: 'as-rpt-4',
    tabId: 'accounting_standards',
    subsection: 'Related Party Transactions (AS 18 / Ind AS 24)',
    text: 'Check approval from Board / Audit Committee for RPTs',
  },
  {
    id: 'as-rpt-5',
    tabId: 'accounting_standards',
    subsection: 'Related Party Transactions (AS 18 / Ind AS 24)',
    text: "Verify pricing of RPTs — check arm's length / transfer pricing documentation",
  },
  {
    id: 'as-rpt-6',
    tabId: 'accounting_standards',
    subsection: 'Related Party Transactions (AS 18 / Ind AS 24)',
    text: 'Verify disclosures in Notes to Accounts as per Schedule III',
  },

  // Going Concern Assessment
  {
    id: 'as-gc-1',
    tabId: 'accounting_standards',
    subsection: 'Going Concern Assessment (AS 1 / Ind AS 1 / SA 570)',
    text: 'Review latest financial data — net worth, cash flows, profitability trend',
  },
  {
    id: 'as-gc-2',
    tabId: 'accounting_standards',
    subsection: 'Going Concern Assessment (AS 1 / Ind AS 1 / SA 570)',
    text: 'Identify indicators of going concern doubt (negative net worth, default in loans etc.)',
  },
  {
    id: 'as-gc-3',
    tabId: 'accounting_standards',
    subsection: 'Going Concern Assessment (AS 1 / Ind AS 1 / SA 570)',
    text: "Obtain management's assessment and future business plan if applicable",
  },
  {
    id: 'as-gc-4',
    tabId: 'accounting_standards',
    subsection: 'Going Concern Assessment (AS 1 / Ind AS 1 / SA 570)',
    text: 'Verify adequacy of disclosures in financial statements',
  },

  // =========================================================================
  // 4. GST COMPLIANCE (5 procedures)
  // =========================================================================
  // Input Tax Credit & Receivables
  {
    id: 'gst-itc-1',
    tabId: 'gst_compliance',
    subsection: 'Input Tax Credit & Indirect Tax Receivables',
    text: 'Reconcile GST Input with GSTR-2B / 2A; obtain reasons for differences',
  },
  {
    id: 'gst-itc-2',
    tabId: 'gst_compliance',
    subsection: 'Input Tax Credit & Indirect Tax Receivables',
    text: 'Reconcile purchase register with GST portal (GSTR-2B / ITC ledger)',
  },
  {
    id: 'gst-itc-3',
    tabId: 'gst_compliance',
    subsection: 'Input Tax Credit & Indirect Tax Receivables',
    text: 'Verify statutory receivables — VAT / Tax Receivable from Exports etc.',
  },

  // Outward Liability & Sales Reconciliations
  {
    id: 'gst-out-1',
    tabId: 'gst_compliance',
    subsection: 'Outward Liability & Sales Reconciliations',
    text: 'Map sales with GST outward liability; reconcile GSTR-3B vs books',
  },
  {
    id: 'gst-out-2',
    tabId: 'gst_compliance',
    subsection: 'Outward Liability & Sales Reconciliations',
    text: 'Reconcile GST Output Liability with sales register (GSTR-1 vs books)',
  },

  // =========================================================================
  // 5. OTHER COMPLIANCES (38 procedures)
  // =========================================================================
  // CARO 2020 Reporting (Companies only)
  {
    id: 'oth-caro-0',
    tabId: 'other_compliances',
    subsection: 'CARO 2020 Reporting (Companies only)',
    text: 'Check CARO disclosures for PPE (if applicable)',
  },
  {
    id: 'oth-caro-1',
    tabId: 'other_compliances',
    subsection: 'CARO 2020 Reporting (Companies only)',
    text: 'Verify CARO clause 3(i) — PPE: physical verification, title deeds, revaluation',
  },
  {
    id: 'oth-caro-2',
    tabId: 'other_compliances',
    subsection: 'CARO 2020 Reporting (Companies only)',
    text: 'Verify CARO clause 3(ii) — Inventories: physical verification frequency',
  },
  {
    id: 'oth-caro-3',
    tabId: 'other_compliances',
    subsection: 'CARO 2020 Reporting (Companies only)',
    text: 'Verify CARO clause 3(iii) — Loans granted; verify interest/principal receipt',
  },
  {
    id: 'oth-caro-4',
    tabId: 'other_compliances',
    subsection: 'CARO 2020 Reporting (Companies only)',
    text: 'Verify CARO clause 3(vi) — Cost records maintenance',
  },
  {
    id: 'oth-caro-5',
    tabId: 'other_compliances',
    subsection: 'CARO 2020 Reporting (Companies only)',
    text: 'Verify CARO clause 3(vii) — Statutory dues — disputed amounts',
  },
  {
    id: 'oth-caro-6',
    tabId: 'other_compliances',
    subsection: 'CARO 2020 Reporting (Companies only)',
    text: 'Verify CARO clause 3(viii) — Unrecorded income surrendered under any scheme',
  },
  {
    id: 'oth-caro-7',
    tabId: 'other_compliances',
    subsection: 'CARO 2020 Reporting (Companies only)',
    text: 'Verify CARO clause 3(xiv) — Internal audit — check appointment and reports',
  },
  {
    id: 'oth-caro-8',
    tabId: 'other_compliances',
    subsection: 'CARO 2020 Reporting (Companies only)',
    text: 'Verify CARO clause 3(xv) — Non-cash transactions with directors',
  },
  {
    id: 'oth-caro-9',
    tabId: 'other_compliances',
    subsection: 'CARO 2020 Reporting (Companies only)',
    text: 'Verify CARO clause 3(xx) — CSR compliance (if applicable)',
  },

  // Disclosure Checklist — Schedule III / Reporting Framework
  {
    id: 'oth-sch-1',
    tabId: 'other_compliances',
    subsection: 'Disclosure Checklist — Schedule III / Reporting Framework',
    text: 'Check disclosure of CWIP ageing as per Schedule III amendment',
  },
  {
    id: 'oth-sch-2',
    tabId: 'other_compliances',
    subsection: 'Disclosure Checklist — Schedule III / Reporting Framework',
    text: 'Verify disclosures — promoter holding, shares held by HUF etc.',
  },
  {
    id: 'oth-sch-3',
    tabId: 'other_compliances',
    subsection: 'Disclosure Checklist — Schedule III / Reporting Framework',
    text: 'Verify all required notes to accounts as per applicable Schedule III',
  },
  {
    id: 'oth-sch-4',
    tabId: 'other_compliances',
    subsection: 'Disclosure Checklist — Schedule III / Reporting Framework',
    text: 'Check disclosures for Crypto currency / Virtual Digital Assets if applicable',
  },
  {
    id: 'oth-sch-5',
    tabId: 'other_compliances',
    subsection: 'Disclosure Checklist — Schedule III / Reporting Framework',
    text: 'Verify disclosure for borrowings — purpose and utilisation (Sch III amendment)',
  },
  {
    id: 'oth-sch-6',
    tabId: 'other_compliances',
    subsection: 'Disclosure Checklist — Schedule III / Reporting Framework',
    text: 'Check compliance with MSME disclosure requirements in Trade Payables note',
  },
  {
    id: 'oth-sch-7',
    tabId: 'other_compliances',
    subsection: 'Disclosure Checklist — Schedule III / Reporting Framework',
    text: "Verify 'Ratios' disclosure as per Schedule III amendment (8 ratios) if applicable",
  },
  {
    id: 'oth-sch-8',
    tabId: 'other_compliances',
    subsection: 'Disclosure Checklist — Schedule III / Reporting Framework',
    text: 'Check analytical notes — revenue recognition policy, segment reporting etc.',
  },

  // ROC / MCA Filings & MSME Compliance
  {
    id: 'oth-roc-1',
    tabId: 'other_compliances',
    subsection: 'Corporate Law (MCA / ROC) & MSME Compliance',
    text: 'Check statutory forms (PAS-3 / SH-7) for capital changes',
  },
  {
    id: 'oth-roc-2',
    tabId: 'other_compliances',
    subsection: 'Corporate Law (MCA / ROC) & MSME Compliance',
    text: 'Verify charge registration with ROC within statutory timelines',
  },
  {
    id: 'oth-roc-3',
    tabId: 'other_compliances',
    subsection: 'Corporate Law (MCA / ROC) & MSME Compliance',
    text: 'Check charge registration with ROC',
  },
  {
    id: 'oth-roc-4',
    tabId: 'other_compliances',
    subsection: 'Corporate Law (MCA / ROC) & MSME Compliance',
    text: 'Identify MSME parties; verify 43B(h) disallowance for delayed payment',
  },
  {
    id: 'oth-roc-5',
    tabId: 'other_compliances',
    subsection: 'Corporate Law (MCA / ROC) & MSME Compliance',
    text: 'Obtain MSME interest computation working',
  },
  {
    id: 'oth-roc-6',
    tabId: 'other_compliances',
    subsection: 'Corporate Law (MCA / ROC) & MSME Compliance',
    text: 'Obtain MSME interest computation; verify 43B(h) compliance',
  },

  // Statutory Dues (TDS, PF, ESIC, PT, LWF)
  {
    id: 'oth-stat-1',
    tabId: 'other_compliances',
    subsection: 'Statutory Dues (TDS, PF, ESIC, PT, LWF)',
    text: 'Check and verify TDS returns and challans; reconcile with books',
  },
  {
    id: 'oth-stat-2',
    tabId: 'other_compliances',
    subsection: 'Statutory Dues (TDS, PF, ESIC, PT, LWF)',
    text: 'Check PF, ESIC, PT, LWF returns and challans; reconcile dues with books',
  },
  {
    id: 'oth-stat-3',
    tabId: 'other_compliances',
    subsection: 'Statutory Dues (TDS, PF, ESIC, PT, LWF)',
    text: 'Check all statutory dues deposited within statutory timelines',
  },
  {
    id: 'oth-stat-4',
    tabId: 'other_compliances',
    subsection: 'Statutory Dues (TDS, PF, ESIC, PT, LWF)',
    text: 'Reconcile statutory dues (PF, ESIC, PT) as per salary sheets with books',
  },

  // Customs, EPCG & Foreign Trade Compliance
  {
    id: 'oth-cust-1',
    tabId: 'other_compliances',
    subsection: 'Customs, EPCG & Foreign Trade Compliance',
    text: 'Obtain EPCG licences and supporting documents',
  },
  {
    id: 'oth-cust-2',
    tabId: 'other_compliances',
    subsection: 'Customs, EPCG & Foreign Trade Compliance',
    text: 'Obtain challans for Advance Custom Duty; map with purchase register',
  },
  {
    id: 'oth-cust-3',
    tabId: 'other_compliances',
    subsection: 'Customs, EPCG & Foreign Trade Compliance',
    text: 'Verify EDD Recoverable from customs portal; map with purchases',
  },
  {
    id: 'oth-cust-4',
    tabId: 'other_compliances',
    subsection: 'Customs, EPCG & Foreign Trade Compliance',
    text: 'Obtain closure letters for licences closed during year',
  },
  {
    id: 'oth-cust-5',
    tabId: 'other_compliances',
    subsection: 'Customs, EPCG & Foreign Trade Compliance',
    text: 'Verify interest and duty computation from customs department for lapsed licences',
  },
  {
    id: 'oth-cust-6',
    tabId: 'other_compliances',
    subsection: 'Customs, EPCG & Foreign Trade Compliance',
    text: 'Reconcile Import purchases with BOE summary from ICEGATE',
  },
  {
    id: 'oth-cust-7',
    tabId: 'other_compliances',
    subsection: 'Customs, EPCG & Foreign Trade Compliance',
    text: 'Verify EPCG Custom Duty computation from customs department',
  },

  // Pending Litigations & Legal Representations
  {
    id: 'oth-lit-1',
    tabId: 'other_compliances',
    subsection: 'Pending Litigations & Legal Representations',
    text: 'Obtain list of pending litigations (Income Tax, GST, Civil, Labour)',
  },
  {
    id: 'oth-lit-2',
    tabId: 'other_compliances',
    subsection: 'Pending Litigations & Legal Representations',
    text: 'Obtain management representation on contingent liabilities',
  },
  {
    id: 'oth-lit-3',
    tabId: 'other_compliances',
    subsection: 'Pending Litigations & Legal Representations',
    text: 'Obtain legal opinion / external counsel confirmation for significant matters',
  },
];
