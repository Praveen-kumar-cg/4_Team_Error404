/**
 * ============================================================================
 * BillTrace — Complete Vanilla ES6+ Application (script.js)
 * Includes: Invoice Connect (Browser-Local Demonstration Messaging)
 * ============================================================================
 */

/* ============================================================================
   1. CONFIGURATION, PROTOTYPE RULES & FICTIONAL DEMO DATA
   ============================================================================ */

const FIREBASE_CONFIG = {
  // Replace with your Firebase Web App config from Firebase Console > Project Settings
  apiKey: "YOUR_FIREBASE_API_KEY",
  authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_PROJECT_ID.appspot.com",
  messagingSenderId: "YOUR_SENDER_ID",
  appId: "YOUR_APP_ID"
};

const IS_FIREBASE_CONFIGURED =
  Boolean(FIREBASE_CONFIG.apiKey) &&
  !FIREBASE_CONFIG.apiKey.startsWith("YOUR_") &&
  !FIREBASE_CONFIG.projectId.startsWith("YOUR_");

const WORKFLOW_CONFIG = {
  OVERALL_DEADLINE_DAYS: 45,
  OVERALL_WARNING_THRESHOLD_DAYS: 7,
  DESK_WARNING_THRESHOLD_DAYS: 2,
  DESKS: [
    {
      index: 1,
      id: "desk-1",
      name: "Invoice Receiving",
      allowedDays: 3,
      defaultOfficerId: "officer-1",
      defaultOfficerName: "Meera Nair"
    },
    {
      index: 2,
      id: "desk-2",
      name: "Goods Verification",
      allowedDays: 7,
      defaultOfficerId: "officer-2",
      defaultOfficerName: "Rohan Deshmukh"
    },
    {
      index: 3,
      id: "desk-3",
      name: "Accounts Verification",
      allowedDays: 10,
      defaultOfficerId: "officer-3",
      defaultOfficerName: "Ananya Iyer"
    },
    {
      index: 4,
      id: "desk-4",
      name: "Approval Authority",
      allowedDays: 10,
      defaultOfficerId: "officer-4",
      defaultOfficerName: "Vikramaditya Rao"
    },
    {
      index: 5,
      id: "desk-5",
      name: "Treasury and Payment",
      allowedDays: 15,
      defaultOfficerId: "officer-5",
      defaultOfficerName: "Kavita Kulkarni"
    }
  ]
};

const DEPARTMENTS = [
  "Public Works Department",
  "Municipal Water Supply",
  "State Health Infrastructure",
  "Rural Electrification Office",
  "District Education Supplies",
  "Other"
];

const QUICK_MESSAGES = [
  "Please provide an update on my invoice.",
  "Why is my invoice delayed?",
  "Is any additional documentation required?",
  "When can I expect my payment?"
];

const DEMO_USERS = [
  {
    uid: "vendor-1",
    email: "vendor.demo@billtrace.example",
    name: "Aarav Patel",
    businessName: "Kaveri Precision Electricals (Fictional)",
    phone: "+91 98200 11223",
    address: "Plot 14, Industrial Estate, Sector 4",
    gstin: "24AABCK1234F1Z5",
    role: "vendor",
    deskIndex: null,
    createdAt: "2026-01-10T09:00:00.000Z",
    preferences: { theme: "system", notifyDeskUpdates: true, notifyPayment: true }
  },
  {
    uid: "officer-1",
    email: "desk1.demo@billtrace.example",
    name: "Meera Nair",
    role: "officer",
    deskIndex: 1,
    deskName: "Invoice Receiving"
  },
  {
    uid: "officer-2",
    email: "desk2.demo@billtrace.example",
    name: "Rohan Deshmukh",
    role: "officer",
    deskIndex: 2,
    deskName: "Goods Verification"
  },
  {
    uid: "officer-3",
    email: "desk3.demo@billtrace.example",
    name: "Ananya Iyer",
    role: "officer",
    deskIndex: 3,
    deskName: "Accounts Verification"
  },
  {
    uid: "officer-4",
    email: "desk4.demo@billtrace.example",
    name: "Vikramaditya Rao",
    role: "officer",
    deskIndex: 4,
    deskName: "Approval Authority"
  },
  {
    uid: "officer-5",
    email: "desk5.demo@billtrace.example",
    name: "Kavita Kulkarni",
    role: "officer",
    deskIndex: 5,
    deskName: "Treasury and Payment"
  },
  {
    uid: "admin-1",
    email: "admin.demo@billtrace.example",
    name: "Suresh Menon",
    role: "admin",
    deskIndex: null
  }
];

const MS_PER_DAY = 24 * 60 * 60 * 1000;

function daysAgoISO(daysAgo) {
  return new Date(Date.now() - daysAgo * MS_PER_DAY).toISOString();
}

function addDaysISO(baseISO, days) {
  return new Date(new Date(baseISO).getTime() + days * MS_PER_DAY).toISOString();
}

function createSeedInvoices() {
  const sub1 = daysAgoISO(26);
  const sub2 = daysAgoISO(49);
  const sub3 = daysAgoISO(12);
  const sub4 = daysAgoISO(41);

  return [
    {
      id: "BT-2026-4812",
      trackingId: "BT-2026-4812",
      vendorId: "vendor-1",
      vendorName: "Aarav Patel",
      businessName: "Kaveri Precision Electricals (Fictional)",
      invoiceNumber: "INV-KPE-904",
      department: "Public Works Department",
      amount: 485000,
      poReference: "PO-PWD-2026-118",
      goodsDescription: "LED street lighting fixtures and galvanized poles (45 units)",
      submittedAt: sub1,
      overallDeadline: addDaysISO(sub1, 45),
      currentDeskIndex: 3,
      currentDeskName: "Accounts Verification",
      currentOfficerId: "officer-3",
      currentOfficerName: "Ananya Iyer",
      currentDeskArrivedAt: daysAgoISO(9),
      isReturned: false,
      returnReason: "",
      paidAt: null,
      remarks: "GST reconciliation in progress; awaiting ledger cross-check.",
      stages: [
        {
          deskIndex: 1,
          deskName: "Invoice Receiving",
          officerName: "Meera Nair",
          allowedDays: 3,
          arrivedAt: sub1,
          departedAt: daysAgoISO(24),
          actualDays: 2,
          remarks: "Physical copy and PO reference verified."
        },
        {
          deskIndex: 2,
          deskName: "Goods Verification",
          officerName: "Rohan Deshmukh",
          allowedDays: 7,
          arrivedAt: daysAgoISO(24),
          departedAt: daysAgoISO(9),
          actualDays: 15,
          remarks: "Site inspection delayed by weather; all 45 units confirmed."
        },
        {
          deskIndex: 3,
          deskName: "Accounts Verification",
          officerName: "Ananya Iyer",
          allowedDays: 10,
          arrivedAt: daysAgoISO(9),
          departedAt: null,
          actualDays: null,
          remarks: "GST reconciliation in progress."
        }
      ],
      history: [
        {
          timestamp: sub1,
          actor: "Aarav Patel (Vendor)",
          action: "Invoice Submitted",
          deskName: "Invoice Receiving",
          remarks: "Submitted invoice INV-KPE-904 for ₹4,85,000."
        },
        {
          timestamp: daysAgoISO(24),
          actor: "Meera Nair (Desk 1)",
          action: "Approved & Forwarded",
          deskName: "Goods Verification",
          remarks: "Physical copy and PO reference verified."
        },
        {
          timestamp: daysAgoISO(9),
          actor: "Rohan Deshmukh (Desk 2)",
          action: "Approved & Forwarded",
          deskName: "Accounts Verification",
          remarks: "Site inspection delayed by weather; all 45 units confirmed."
        }
      ]
    },
    {
      id: "BT-2026-4705",
      trackingId: "BT-2026-4705",
      vendorId: "vendor-1",
      vendorName: "Aarav Patel",
      businessName: "Kaveri Precision Electricals (Fictional)",
      invoiceNumber: "INV-KPE-882",
      department: "Municipal Water Supply",
      amount: 720000,
      poReference: "PO-MWS-2026-042",
      goodsDescription: "Submersible booster pumps and control panels (6 units)",
      submittedAt: sub2,
      overallDeadline: addDaysISO(sub2, 45),
      currentDeskIndex: 4,
      currentDeskName: "Approval Authority",
      currentOfficerId: "officer-4",
      currentOfficerName: "Vikramaditya Rao",
      currentDeskArrivedAt: daysAgoISO(14),
      isReturned: false,
      returnReason: "",
      paidAt: null,
      remarks: "Pending final countersignature from procurement committee.",
      stages: [
        {
          deskIndex: 1,
          deskName: "Invoice Receiving",
          officerName: "Meera Nair",
          allowedDays: 3,
          arrivedAt: sub2,
          departedAt: daysAgoISO(46),
          actualDays: 3,
          remarks: "Logged and forwarded."
        },
        {
          deskIndex: 2,
          deskName: "Goods Verification",
          officerName: "Rohan Deshmukh",
          allowedDays: 7,
          arrivedAt: daysAgoISO(46),
          departedAt: daysAgoISO(37),
          actualDays: 9,
          remarks: "Pump pressure test passed."
        },
        {
          deskIndex: 3,
          deskName: "Accounts Verification",
          officerName: "Ananya Iyer",
          allowedDays: 10,
          arrivedAt: daysAgoISO(37),
          departedAt: daysAgoISO(14),
          actualDays: 23,
          remarks: "Budget head reclassification cleared."
        },
        {
          deskIndex: 4,
          deskName: "Approval Authority",
          officerName: "Vikramaditya Rao",
          allowedDays: 10,
          arrivedAt: daysAgoISO(14),
          departedAt: null,
          actualDays: null,
          remarks: "Pending final countersignature."
        }
      ],
      history: [
        {
          timestamp: sub2,
          actor: "Aarav Patel (Vendor)",
          action: "Invoice Submitted",
          deskName: "Invoice Receiving",
          remarks: "Submitted invoice INV-KPE-882 for ₹7,20,000."
        },
        {
          timestamp: daysAgoISO(46),
          actor: "Meera Nair (Desk 1)",
          action: "Approved & Forwarded",
          deskName: "Goods Verification",
          remarks: "Logged and forwarded."
        },
        {
          timestamp: daysAgoISO(37),
          actor: "Rohan Deshmukh (Desk 2)",
          action: "Approved & Forwarded",
          deskName: "Accounts Verification",
          remarks: "Pump pressure test passed."
        },
        {
          timestamp: daysAgoISO(14),
          actor: "Ananya Iyer (Desk 3)",
          action: "Approved & Forwarded",
          deskName: "Approval Authority",
          remarks: "Budget head reclassification cleared."
        }
      ]
    },
    {
      id: "BT-2026-4920",
      trackingId: "BT-2026-4920",
      vendorId: "vendor-1",
      vendorName: "Aarav Patel",
      businessName: "Kaveri Precision Electricals (Fictional)",
      invoiceNumber: "INV-KPE-931",
      department: "District Education Supplies",
      amount: 164500,
      poReference: "PO-DES-2026-209",
      goodsDescription: "Solar backup inverters for rural school computer labs (10 units)",
      submittedAt: sub3,
      overallDeadline: addDaysISO(sub3, 45),
      currentDeskIndex: 2,
      currentDeskName: "Goods Verification",
      currentOfficerId: "officer-2",
      currentOfficerName: "Rohan Deshmukh",
      currentDeskArrivedAt: daysAgoISO(3),
      isReturned: false,
      returnReason: "",
      paidAt: null,
      remarks: "Delivery challans received; inspection scheduled tomorrow.",
      stages: [
        {
          deskIndex: 1,
          deskName: "Invoice Receiving",
          officerName: "Meera Nair",
          allowedDays: 3,
          arrivedAt: sub3,
          departedAt: daysAgoISO(10),
          actualDays: 2,
          remarks: "Verified PO and vendor GSTIN."
        },
        {
          deskIndex: 2,
          deskName: "Goods Verification",
          officerName: "Rohan Deshmukh",
          allowedDays: 7,
          arrivedAt: daysAgoISO(3),
          departedAt: null,
          actualDays: null,
          remarks: "Delivery challans received; inspection scheduled."
        }
      ],
      history: [
        {
          timestamp: sub3,
          actor: "Aarav Patel (Vendor)",
          action: "Invoice Submitted",
          deskName: "Invoice Receiving",
          remarks: "Submitted invoice INV-KPE-931 for ₹1,64,500."
        },
        {
          timestamp: daysAgoISO(10),
          actor: "Meera Nair (Desk 1)",
          action: "Approved & Forwarded",
          deskName: "Goods Verification",
          remarks: "Verified PO and vendor GSTIN."
        }
      ]
    },
    {
      id: "BT-2026-4610",
      trackingId: "BT-2026-4610",
      vendorId: "vendor-1",
      vendorName: "Aarav Patel",
      businessName: "Kaveri Precision Electricals (Fictional)",
      invoiceNumber: "INV-KPE-845",
      department: "State Health Infrastructure",
      amount: 312000,
      poReference: "PO-SHI-2026-088",
      goodsDescription: "Voltage stabilizers for primary health center cold storage",
      submittedAt: sub4,
      overallDeadline: addDaysISO(sub4, 45),
      currentDeskIndex: 5,
      currentDeskName: "Treasury and Payment",
      currentOfficerId: "officer-5",
      currentOfficerName: "Kavita Kulkarni",
      currentDeskArrivedAt: daysAgoISO(15),
      isReturned: false,
      returnReason: "",
      paidAt: daysAgoISO(6),
      remarks: "Payment recorded via Treasury Voucher #TV-2026-771.",
      stages: [
        {
          deskIndex: 1,
          deskName: "Invoice Receiving",
          officerName: "Meera Nair",
          allowedDays: 3,
          arrivedAt: sub4,
          departedAt: daysAgoISO(39),
          actualDays: 2,
          remarks: "Complete documentation."
        },
        {
          deskIndex: 2,
          deskName: "Goods Verification",
          officerName: "Rohan Deshmukh",
          allowedDays: 7,
          arrivedAt: daysAgoISO(39),
          departedAt: daysAgoISO(33),
          actualDays: 6,
          remarks: "Stabilizers tested on site."
        },
        {
          deskIndex: 3,
          deskName: "Accounts Verification",
          officerName: "Ananya Iyer",
          allowedDays: 10,
          arrivedAt: daysAgoISO(33),
          departedAt: daysAgoISO(24),
          actualDays: 9,
          remarks: "Audit cleared."
        },
        {
          deskIndex: 4,
          deskName: "Approval Authority",
          officerName: "Vikramaditya Rao",
          allowedDays: 10,
          arrivedAt: daysAgoISO(24),
          departedAt: daysAgoISO(15),
          actualDays: 9,
          remarks: "Approved for treasury release."
        },
        {
          deskIndex: 5,
          deskName: "Treasury and Payment",
          officerName: "Kavita Kulkarni",
          allowedDays: 15,
          arrivedAt: daysAgoISO(15),
          departedAt: daysAgoISO(6),
          actualDays: 9,
          remarks: "Payment recorded via Treasury Voucher #TV-2026-771."
        }
      ],
      history: [
        {
          timestamp: sub4,
          actor: "Aarav Patel (Vendor)",
          action: "Invoice Submitted",
          deskName: "Invoice Receiving",
          remarks: "Submitted invoice INV-KPE-845 for ₹3,12,000."
        },
        {
          timestamp: daysAgoISO(6),
          actor: "Kavita Kulkarni (Desk 5)",
          action: "Marked as Paid",
          deskName: "Treasury and Payment",
          remarks: "Payment recorded via Treasury Voucher #TV-2026-771."
        }
      ]
    }
  ];
}

/* ============================================================================
   2. UTILITIES & THEME MANAGER (LIGHT / DARK / SYSTEM)
   ============================================================================ */

const THEME_STORAGE_KEY = "billtrace_theme_pref";

const SUN_ICON = `
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <circle cx="12" cy="12" r="4"></circle>
    <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"></path>
  </svg>
`;

const MOON_ICON = `
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
  </svg>
`;

const CHAT_ICON = `
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
  </svg>
`;

function escapeHtml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function getInitials(name) {
  const parts = String(name || "U").trim().split(/\s+/).filter(Boolean);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

function formatINR(amount) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0
  }).format(Number(amount) || 0);
}

function formatShortDate(iso) {
  if (!iso) return "—";
  return new Date(iso).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric"
  });
}

function formatDateTime(iso) {
  if (!iso) return "—";
  return new Date(iso).toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit"
  });
}

function formatChatTime(iso) {
  if (!iso) return "";
  return new Date(iso).toLocaleTimeString("en-IN", {
    hour: "2-digit",
    minute: "2-digit"
  });
}

function formatOverdueDuration(overdueMs) {
  if (overdueMs <= 0) return "0d";
  if (overdueMs < MS_PER_DAY) return "< 1d";
  return `${Math.floor(overdueMs / MS_PER_DAY)}d`;
}

function getThemePreference() {
  const saved = localStorage.getItem(THEME_STORAGE_KEY);
  if (saved === "light" || saved === "dark" || saved === "system") return saved;
  return "system";
}

function resolveEffectiveTheme(pref) {
  if (pref === "light" || pref === "dark") return pref;
  return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

function applyThemePreference(pref, persistLocal = true) {
  if (persistLocal) {
    localStorage.setItem(THEME_STORAGE_KEY, pref);
  }
  const effective = resolveEffectiveTheme(pref);
  document.documentElement.setAttribute("data-theme", effective);
  document.querySelectorAll("[data-theme-toggle]").forEach((btn) => {
    const isDark = effective === "dark";
    btn.innerHTML = isDark ? SUN_ICON : MOON_ICON;
    btn.setAttribute("aria-label", isDark ? "Switch to light theme" : "Switch to dark theme");
    btn.setAttribute("title", isDark ? "Switch to light theme" : "Switch to dark theme");
  });
}

function initTheme() {
  applyThemePreference(getThemePreference(), false);

  if (window.matchMedia) {
    window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", () => {
      if (getThemePreference() === "system") {
        applyThemePreference("system", false);
      }
    });
  }

  document.addEventListener("click", (e) => {
    if (!e.target.closest("[data-theme-toggle]")) return;
    const currentEffective = document.documentElement.getAttribute("data-theme") || "light";
    const next = currentEffective === "dark" ? "light" : "dark";
    applyThemePreference(next, true);
    if (AppState.user) {
      saveUserPreferences({ theme: next }, { silent: true });
    }
    if (AppState.activeView === "dashboard" && AppState.dashboardTab === "settings") {
      renderDashboard();
    }
  });
}

function showToast(message, variant = "default") {
  const container = document.getElementById("toast-container");
  if (!container) return;
  const el = document.createElement("div");
  el.className = `toast ${variant === "warn" ? "toast--warn" : ""}`;
  el.textContent = message;
  container.appendChild(el);
  setTimeout(() => el.remove(), 4200);
}

/* ============================================================================
   3. DETERMINISTIC DEADLINE ENGINE (EXACT TIMESTAMP COMPARISONS)
   ============================================================================ */

function getDeskConfig(deskIndex) {
  return (
    WORKFLOW_CONFIG.DESKS.find((d) => d.index === Number(deskIndex)) ||
    WORKFLOW_CONFIG.DESKS[0]
  );
}

function evaluateInvoiceMetrics(invoice, nowDate = new Date()) {
  const submittedMs = new Date(invoice.submittedAt).getTime();
  const overallDeadlineMs = new Date(invoice.overallDeadline).getTime();
  const isPaid = Boolean(invoice.paidAt);

  const referenceMs = isPaid ? new Date(invoice.paidAt).getTime() : nowDate.getTime();

  const overallElapsedMs = Math.max(0, referenceMs - submittedMs);
  const overallRemainingMs = overallDeadlineMs - referenceMs;
  const isOverallOverdue = !isPaid && overallRemainingMs < 0;
  const overallOverdueMs = isOverallOverdue ? Math.abs(overallRemainingMs) : 0;

  const deskConfig = getDeskConfig(invoice.currentDeskIndex);
  const deskArrivedMs = new Date(invoice.currentDeskArrivedAt || invoice.submittedAt).getTime();
  const deskDeadlineMs = deskArrivedMs + deskConfig.allowedDays * MS_PER_DAY;
  const deskHoldingMs = Math.max(0, referenceMs - deskArrivedMs);
  const deskRemainingMs = deskDeadlineMs - referenceMs;
  const isDeskOverdue = !isPaid && deskRemainingMs < 0;
  const deskOverdueMs = isDeskOverdue ? Math.abs(deskRemainingMs) : 0;

  const isOverallAtRisk =
    !isPaid &&
    !isOverallOverdue &&
    overallRemainingMs <= WORKFLOW_CONFIG.OVERALL_WARNING_THRESHOLD_DAYS * MS_PER_DAY;

  const isDeskAtRisk =
    !isPaid &&
    !isDeskOverdue &&
    deskRemainingMs <= WORKFLOW_CONFIG.DESK_WARNING_THRESHOLD_DAYS * MS_PER_DAY;

  const overallElapsedDays = Math.floor(overallElapsedMs / MS_PER_DAY);
  const overallRemainingDays = isOverallOverdue ? 0 : Math.ceil(overallRemainingMs / MS_PER_DAY);
  const overallOverdueLabel = formatOverdueDuration(overallOverdueMs);

  const deskHoldingDays = Math.floor(deskHoldingMs / MS_PER_DAY);
  const deskRemainingDays = isDeskOverdue ? 0 : Math.ceil(deskRemainingMs / MS_PER_DAY);
  const deskOverdueLabel = formatOverdueDuration(deskOverdueMs);

  let status = "On Track";
  let badgeClass = "badge--ontrack";

  if (isPaid) {
    status = "Paid";
    badgeClass = "badge--paid";
  } else if (invoice.isReturned) {
    status = "Returned for Correction";
    badgeClass = "badge--returned";
  } else if (isOverallOverdue || isDeskOverdue) {
    status = "Overdue";
    badgeClass = "badge--overdue";
  } else if (isOverallAtRisk || isDeskAtRisk) {
    status = "At Risk";
    badgeClass = "badge--risk";
  }

  const warnings = [];
  if (isOverallOverdue) {
    warnings.push({
      type: "overall_overdue",
      severity: "overdue",
      message: `45-day payment deadline passed (${overallOverdueLabel} overdue).`
    });
  } else if (isOverallAtRisk) {
    warnings.push({
      type: "overall_risk",
      severity: "risk",
      message: `45-day payment deadline approaching (${overallRemainingDays}d left).`
    });
  }

  if (isDeskOverdue) {
    warnings.push({
      type: "desk_overdue",
      severity: "overdue",
      message: `${deskConfig.name} passed its ${deskConfig.allowedDays}d limit (${deskOverdueLabel} overdue).`
    });
  } else if (isDeskAtRisk) {
    warnings.push({
      type: "desk_risk",
      severity: "risk",
      message: `${deskConfig.name} has ${deskRemainingDays}d left in its ${deskConfig.allowedDays}d limit.`
    });
  }

  const progressPercent = Math.min(
    100,
    Math.round((overallElapsedMs / (WORKFLOW_CONFIG.OVERALL_DEADLINE_DAYS * MS_PER_DAY)) * 100)
  );

  return {
    isPaid,
    status,
    badgeClass,
    overallElapsedDays,
    overallRemainingDays,
    overallOverdueLabel,
    overallDeadlineISO: invoice.overallDeadline,
    deskConfig,
    deskAllowedDays: deskConfig.allowedDays,
    deskHoldingDays,
    deskRemainingDays,
    deskOverdueLabel,
    deskDeadlineISO: new Date(deskDeadlineMs).toISOString(),
    isOverallOverdue,
    isDeskOverdue,
    isOverallAtRisk,
    isDeskAtRisk,
    warnings,
    progressPercent
  };
}

/* ============================================================================
   4. STATE, CENTRALIZED DATA SERVICE & INVOICE CONNECT STORAGE
   ============================================================================ */

const LS_INVOICES_KEY = "billtrace_demo_invoices_v1";
const LS_NOTIFS_KEY = "billtrace_demo_notifications_v1";
const LS_DEMO_USER_KEY = "billtrace_demo_active_user_v1";
const LS_CONNECT_KEY = "billtrace_invoice_connect_v1";

const AppState = {
  firebaseReady: false,
  firebaseError: "",
  mode: IS_FIREBASE_CONFIGURED ? "firebase" : "demo",
  user: null,
  invoices: [],
  publicSamples: createSeedInvoices(),
  notifications: [],
  activeView: "landing",
  dashboardTab: "overview",
  trackedInvoiceId: "BT-2026-4705",
  searchQuery: "",
  statusFilter: "ALL",
  adminDeskFilter: "ALL",
  adminOfficerFilter: "ALL",
  heroSampleIndex: 1,
  presetRole: null,
  isEditingProfile: false,
  activeChatInvoiceId: null,
  mobileChatOpen: false,
  unsubscribers: []
};

let fb = null;

/* --- Invoice Connect (Browser-Local Demo Messaging in localStorage) --- */
function getConversationKey(invoice) {
  return `${invoice.trackingId}__${invoice.vendorId}__${invoice.currentOfficerId}`;
}

function createSeedConversations() {
  const overdueKey = "BT-2026-4705__vendor-1__officer-4";
  const t1 = new Date(Date.now() - 3 * 60 * 60 * 1000).toISOString();
  const t2 = new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString();

  return {
    [overdueKey]: [
      {
        id: "seed-msg-1",
        senderRole: "vendor",
        senderId: "vendor-1",
        senderName: "Aarav Patel",
        text: "Hello sir, my invoice has been pending at your desk for several days. Could you please provide an update?",
        timestamp: t1,
        isSimulated: false
      },
      {
        id: "seed-msg-2",
        senderRole: "officer",
        senderId: "officer-4",
        senderName: "Vikramaditya Rao",
        text: "Your invoice is currently awaiting final approval. Thank you for your patience.",
        timestamp: t2,
        isSimulated: false
      }
    ]
  };
}

function loadConnectStore() {
  try {
    const raw = localStorage.getItem(LS_CONNECT_KEY);
    if (!raw) {
      const seeded = createSeedConversations();
      localStorage.setItem(LS_CONNECT_KEY, JSON.stringify(seeded));
      return seeded;
    }
    return JSON.parse(raw) || {};
  } catch {
    return createSeedConversations();
  }
}

function saveConnectStore(store) {
  localStorage.setItem(LS_CONNECT_KEY, JSON.stringify(store));
}

function getConversationMessages(invoice) {
  if (!invoice) return [];
  const store = loadConnectStore();
  return store[getConversationKey(invoice)] || [];
}

function appendConnectMessage(invoice, msg) {
  const store = loadConnectStore();
  const key = getConversationKey(invoice);
  const existing = store[key] || [];
  store[key] = [...existing, msg];
  saveConnectStore(store);
  return store[key];
}

function scrollChatToLatest() {
  requestAnimationFrame(() => {
    const box = document.getElementById("connect-messages-box");
    if (box) {
      box.scrollTo({ top: box.scrollHeight, behavior: "smooth" });
    }
  });
}

function openInvoiceConnect(invoiceId = null) {
  AppState.dashboardTab = "messages";
  if (invoiceId) {
    AppState.activeChatInvoiceId = invoiceId;
    AppState.mobileChatOpen = true;
  } else {
    AppState.mobileChatOpen = false;
  }
  renderDashboard();
  scrollChatToLatest();
}

/* --- Firebase Init & Core Data Service (Unchanged) --- */
async function initFirebaseIfConfigured() {
  if (!IS_FIREBASE_CONFIGURED) {
    AppState.firebaseReady = false;
    AppState.mode = "demo";
    return false;
  }
  try {
    const [appMod, authMod, fsMod] = await Promise.all([
      import("https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js"),
      import("https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js"),
      import("https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js")
    ]);
    const app = appMod.initializeApp(FIREBASE_CONFIG);
    fb = {
      auth: authMod.getAuth(app),
      db: fsMod.getFirestore(app),
      authMod,
      fsMod
    };
    AppState.firebaseReady = true;
    AppState.firebaseError = "";
    AppState.mode = "firebase";
    return true;
  } catch (err) {
    console.error("Firebase SDK failed to initialize:", err);
    AppState.firebaseReady = false;
    AppState.firebaseError =
      "Unable to connect to Firebase Authentication right now. Check your network or Firebase project settings.";
    return false;
  }
}

function loadDemoInvoices() {
  try {
    const raw = localStorage.getItem(LS_INVOICES_KEY);
    if (!raw) {
      const seeded = createSeedInvoices();
      localStorage.setItem(LS_INVOICES_KEY, JSON.stringify(seeded));
      return seeded;
    }
    return JSON.parse(raw);
  } catch {
    return createSeedInvoices();
  }
}

function saveDemoInvoices(list) {
  localStorage.setItem(LS_INVOICES_KEY, JSON.stringify(list));
  AppState.invoices = list;
  runAutomaticDeadlineWarnings();
  renderCurrentView();
}

function loadDemoNotifications() {
  try {
    const raw = localStorage.getItem(LS_NOTIFS_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveDemoNotifications(list) {
  localStorage.setItem(LS_NOTIFS_KEY, JSON.stringify(list));
  AppState.notifications = list;
  renderNotificationsUI();
}

function clearSubscriptions() {
  AppState.unsubscribers.forEach((unsub) => {
    if (typeof unsub === "function") unsub();
  });
  AppState.unsubscribers = [];
}

function startDataListeners() {
  clearSubscriptions();

  if (AppState.mode === "demo") {
    AppState.invoices = loadDemoInvoices();
    AppState.notifications = loadDemoNotifications();
    runAutomaticDeadlineWarnings();
    renderNotificationsUI();
    renderCurrentView();
    return;
  }

  if (!fb || !AppState.user) return;
  const { db, fsMod } = fb;
  const user = AppState.user;

  const invQuery =
    user.role === "vendor"
      ? fsMod.query(fsMod.collection(db, "invoices"), fsMod.where("vendorId", "==", user.uid))
      : fsMod.query(fsMod.collection(db, "invoices"));

  const unsubInvoices = fsMod.onSnapshot(
    invQuery,
    (snapshot) => {
      AppState.invoices = snapshot.docs
        .map((d) => ({ id: d.id, ...d.data() }))
        .sort((a, b) => new Date(b.submittedAt) - new Date(a.submittedAt));
      runAutomaticDeadlineWarnings();
      renderCurrentView();
    },
    (err) => {
      console.error("Firestore invoice listener error:", err);
      showToast("Unable to sync invoices from Firestore.", "warn");
    }
  );

  const notifQuery = fsMod.query(
    fsMod.collection(db, "notifications"),
    fsMod.where("recipientId", "==", user.uid)
  );

  const unsubNotifs = fsMod.onSnapshot(
    notifQuery,
    (snapshot) => {
      AppState.notifications = snapshot.docs
        .map((d) => ({ id: d.id, ...d.data() }))
        .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
      renderNotificationsUI();
    },
    (err) => {
      console.warn("Notifications listener warning:", err.message);
    }
  );

  AppState.unsubscribers.push(unsubInvoices, unsubNotifs);
}

/* --- Notifications & Deduplication --- */
async function pushNotification({
  recipientId,
  title,
  message,
  invoiceId,
  category = "general",
  dedupeKey = null
}) {
  if (!recipientId) return;

  if (AppState.user && AppState.user.uid === recipientId && category !== "critical") {
    const prefs = AppState.user.preferences || {};
    if (category === "desk_update" && prefs.notifyDeskUpdates === false) return;
    if (category === "payment" && prefs.notifyPayment === false) return;
  }

  if (AppState.mode === "demo") {
    const existing = loadDemoNotifications();
    if (dedupeKey && existing.some((n) => n.dedupeKey === dedupeKey && n.recipientId === recipientId)) {
      return;
    }
    const notif = {
      id: `notif-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      recipientId,
      title,
      message,
      invoiceId,
      category,
      dedupeKey,
      read: false,
      createdAt: new Date().toISOString()
    };
    saveDemoNotifications([notif, ...existing].slice(0, 80));
    return;
  }

  if (!fb) return;
  try {
    const { db, fsMod } = fb;
    if (dedupeKey) {
      const docId = `${recipientId}_${dedupeKey}`.replace(/[^a-zA-Z0-9_-]/g, "_");
      const ref = fsMod.doc(db, "notifications", docId);
      const snap = await fsMod.getDoc(ref);
      if (snap.exists()) return;
      await fsMod.setDoc(ref, {
        recipientId,
        title,
        message,
        invoiceId,
        category,
        dedupeKey,
        read: false,
        createdAt: new Date().toISOString()
      });
    } else {
      await fsMod.addDoc(fsMod.collection(db, "notifications"), {
        recipientId,
        title,
        message,
        invoiceId,
        category,
        read: false,
        createdAt: new Date().toISOString()
      });
    }
  } catch (err) {
    console.warn("Notification write skipped:", err.message);
  }
}

function runAutomaticDeadlineWarnings() {
  if (!AppState.user) return;
  const activeUser = AppState.user;

  AppState.invoices.forEach((inv) => {
    const m = evaluateInvoiceMetrics(inv);
    if (m.isPaid || !m.warnings.length) return;

    const isRelevant =
      activeUser.role === "admin" ||
      (activeUser.role === "vendor" && inv.vendorId === activeUser.uid) ||
      (activeUser.role === "officer" && Number(inv.currentDeskIndex) === Number(activeUser.deskIndex));

    if (!isRelevant) return;

    m.warnings.forEach((w) => {
      pushNotification({
        recipientId: activeUser.uid,
        title: w.severity === "overdue" ? `Overdue: ${inv.trackingId}` : `Warning: ${inv.trackingId}`,
        message: w.message,
        invoiceId: inv.trackingId,
        category: "critical",
        dedupeKey: `warn_${inv.trackingId}_${w.type}_desk${inv.currentDeskIndex}`
      });
    });
  });
}

/* --- Unique Tracking ID & Workflow Transactions --- */
async function generateUniqueTrackingId() {
  const year = new Date().getFullYear();
  const existingIds = new Set(AppState.invoices.map((i) => i.trackingId.toUpperCase()));

  for (let attempt = 0; attempt < 15; attempt++) {
    const rand = Math.floor(1000 + Math.random() * 9000);
    const candidate = `BT-${year}-${rand}`;
    if (existingIds.has(candidate)) continue;

    if (AppState.mode === "firebase" && fb) {
      const snap = await fb.fsMod.getDoc(fb.fsMod.doc(fb.db, "invoices", candidate));
      if (snap.exists()) continue;
    }
    return candidate;
  }
  return `BT-${year}-${Date.now().toString().slice(-6)}`;
}

async function submitNewInvoice(formData) {
  const user = AppState.user;
  if (!user || user.role !== "vendor") {
    throw new Error("Only authenticated vendors can submit invoices.");
  }

  const normalizedNumber = formData.invoiceNumber.trim().toUpperCase();
  const duplicate = AppState.invoices.some(
    (inv) => inv.vendorId === user.uid && inv.invoiceNumber.toUpperCase() === normalizedNumber
  );
  if (duplicate) {
    throw new Error(`Invoice number "${normalizedNumber}" has already been submitted by your account.`);
  }

  const nowISO = new Date().toISOString();
  const deadlineISO = addDaysISO(nowISO, WORKFLOW_CONFIG.OVERALL_DEADLINE_DAYS);
  const desk1 = WORKFLOW_CONFIG.DESKS[0];
  const trackingId = await generateUniqueTrackingId();

  const newInvoice = {
    id: trackingId,
    trackingId,
    vendorId: user.uid,
    vendorName: formData.vendorName.trim(),
    businessName: formData.businessName.trim(),
    invoiceNumber: normalizedNumber,
    department: formData.department.trim(),
    amount: Number(formData.amount),
    poReference: formData.poReference.trim().toUpperCase(),
    goodsDescription: formData.goodsDescription.trim(),
    submittedAt: nowISO,
    overallDeadline: deadlineISO,
    currentDeskIndex: desk1.index,
    currentDeskName: desk1.name,
    currentOfficerId: desk1.defaultOfficerId,
    currentOfficerName: desk1.defaultOfficerName,
    currentDeskArrivedAt: nowISO,
    isReturned: false,
    returnReason: "",
    paidAt: null,
    remarks: "Awaiting initial intake review at Invoice Receiving.",
    stages: [
      {
        deskIndex: desk1.index,
        deskName: desk1.name,
        officerName: desk1.defaultOfficerName,
        allowedDays: desk1.allowedDays,
        arrivedAt: nowISO,
        departedAt: null,
        actualDays: null,
        remarks: "Awaiting initial intake review."
      }
    ],
    history: [
      {
        timestamp: nowISO,
        actor: `${formData.vendorName.trim()} (Vendor)`,
        action: "Invoice Submitted",
        deskName: desk1.name,
        remarks: `Submitted ${normalizedNumber} for ${formatINR(formData.amount)} (${formData.department.trim()}).`
      }
    ]
  };

  if (AppState.mode === "demo") {
    saveDemoInvoices([newInvoice, ...loadDemoInvoices()]);
  } else {
    const { db, fsMod } = fb;
    await fsMod.setDoc(fsMod.doc(db, "invoices", trackingId), newInvoice);
  }

  await pushNotification({
    recipientId: user.uid,
    title: `Submitted: ${trackingId}`,
    message: `Assigned to ${desk1.name} (${desk1.defaultOfficerName}). Due ${formatShortDate(deadlineISO)}.`,
    invoiceId: trackingId,
    category: "desk_update"
  });
  await pushNotification({
    recipientId: desk1.defaultOfficerId,
    title: `New Bill: ${trackingId}`,
    message: `${newInvoice.businessName} submitted ${formatINR(newInvoice.amount)} to ${desk1.name}.`,
    invoiceId: trackingId,
    category: "desk_update"
  });

  return newInvoice;
}

async function performOfficerAction({ invoiceId, actionType, remarks }) {
  const user = AppState.user;
  if (!user || user.role !== "officer") {
    throw new Error("Only authorized desk officers can perform this action.");
  }

  const cleanRemarks = (remarks || "").trim();
  if (actionType === "return" && cleanRemarks.length < 6) {
    throw new Error("Please provide a clear reason (at least 6 characters) when returning an invoice.");
  }
  if (actionType === "remark" && cleanRemarks.length < 3) {
    throw new Error("Please enter a remark before saving.");
  }

  const applyMutation = (inv) => {
    if (!inv) throw new Error("Invoice not found.");
    if (inv.paidAt) throw new Error("This invoice is already marked as Paid.");
    if (Number(inv.currentDeskIndex) !== Number(user.deskIndex)) {
      throw new Error(`Unauthorized: Invoice is currently at Desk ${inv.currentDeskIndex}, not your desk.`);
    }

    const nowISO = new Date().toISOString();
    const currentDesk = getDeskConfig(inv.currentDeskIndex);
    const arrivedMs = new Date(inv.currentDeskArrivedAt || inv.submittedAt).getTime();
    const actualDays = Math.max(0, Math.round((Date.now() - arrivedMs) / MS_PER_DAY));
    const updated = JSON.parse(JSON.stringify(inv));

    if (actionType === "remark") {
      updated.remarks = cleanRemarks;
      const activeStage = updated.stages.find((s) => s.deskIndex === currentDesk.index && !s.departedAt);
      if (activeStage) activeStage.remarks = cleanRemarks;
      updated.history.push({
        timestamp: nowISO,
        actor: `${user.name} (Desk ${currentDesk.index})`,
        action: "Remarks Updated",
        deskName: currentDesk.name,
        remarks: cleanRemarks
      });
      return {
        updated,
        category: "desk_update",
        notifyTitle: `Remarks Added: ${inv.trackingId}`,
        notifyMsg: `${user.name}: ${cleanRemarks}`
      };
    }

    if (actionType === "return") {
      updated.isReturned = true;
      updated.returnReason = cleanRemarks;
      updated.remarks = `Returned for correction: ${cleanRemarks}`;
      updated.history.push({
        timestamp: nowISO,
        actor: `${user.name} (Desk ${currentDesk.index})`,
        action: "Returned for Correction",
        deskName: currentDesk.name,
        remarks: cleanRemarks
      });
      return {
        updated,
        category: "critical",
        notifyTitle: `Correction Needed: ${inv.trackingId}`,
        notifyMsg: `Returned from ${currentDesk.name}: ${cleanRemarks}`
      };
    }

    if (actionType === "approve") {
      if (currentDesk.index >= 5) {
        throw new Error("Desk 5 must use 'Mark Paid' instead of forward.");
      }
      if (inv.isReturned) {
        throw new Error("Awaiting vendor correction before forwarding.");
      }

      const nextDesk = getDeskConfig(currentDesk.index + 1);
      const activeStage = updated.stages.find((s) => s.deskIndex === currentDesk.index && !s.departedAt);
      if (activeStage) {
        activeStage.departedAt = nowISO;
        activeStage.actualDays = actualDays;
        activeStage.remarks = cleanRemarks || "Approved and forwarded.";
      }

      updated.currentDeskIndex = nextDesk.index;
      updated.currentDeskName = nextDesk.name;
      updated.currentOfficerId = nextDesk.defaultOfficerId;
      updated.currentOfficerName = nextDesk.defaultOfficerName;
      updated.currentDeskArrivedAt = nowISO;
      updated.remarks = `Received from ${currentDesk.name}.`;
      updated.stages.push({
        deskIndex: nextDesk.index,
        deskName: nextDesk.name,
        officerName: nextDesk.defaultOfficerName,
        allowedDays: nextDesk.allowedDays,
        arrivedAt: nowISO,
        departedAt: null,
        actualDays: null,
        remarks: "Awaiting review."
      });
      updated.history.push({
        timestamp: nowISO,
        actor: `${user.name} (Desk ${currentDesk.index})`,
        action: "Approved & Forwarded",
        deskName: nextDesk.name,
        remarks: cleanRemarks || `Approved after ${actualDays}d and forwarded to ${nextDesk.name}.`
      });

      return {
        updated,
        nextOfficerId: nextDesk.defaultOfficerId,
        category: "desk_update",
        notifyTitle: `Moved to Desk ${nextDesk.index}: ${inv.trackingId}`,
        notifyMsg: `Forwarded to ${nextDesk.name} (${nextDesk.defaultOfficerName}).`
      };
    }

    if (actionType === "pay") {
      if (currentDesk.index !== 5) {
        throw new Error("Only Treasury (Desk 5) can mark an invoice as Paid.");
      }
      const activeStage = updated.stages.find((s) => s.deskIndex === 5 && !s.departedAt);
      if (activeStage) {
        activeStage.departedAt = nowISO;
        activeStage.actualDays = actualDays;
        activeStage.remarks = cleanRemarks || "Payment completion recorded (no real funds transferred).";
      }
      updated.paidAt = nowISO;
      updated.isReturned = false;
      updated.remarks = cleanRemarks || "Payment completion recorded.";
      updated.history.push({
        timestamp: nowISO,
        actor: `${user.name} (Desk 5 — Treasury)`,
        action: "Marked as Paid",
        deskName: currentDesk.name,
        remarks: cleanRemarks || "Payment completion recorded without transferring actual money."
      });
      return {
        updated,
        category: "payment",
        notifyTitle: `Paid: ${inv.trackingId}`,
        notifyMsg: `${formatINR(inv.amount)} marked as Paid by ${user.name}. Clock stopped.`
      };
    }

    throw new Error("Unsupported officer action.");
  };

  let result;
  if (AppState.mode === "demo") {
    const list = loadDemoInvoices();
    const idx = list.findIndex((i) => i.id === invoiceId);
    result = applyMutation(list[idx]);
    list[idx] = result.updated;
    saveDemoInvoices(list);
  } else {
    const { db, fsMod } = fb;
    const ref = fsMod.doc(db, "invoices", invoiceId);
    result = await fsMod.runTransaction(db, async (tx) => {
      const snap = await tx.get(ref);
      if (!snap.exists()) throw new Error("Invoice not found in Firestore.");
      const mutation = applyMutation({ id: snap.id, ...snap.data() });
      tx.set(ref, mutation.updated);
      return mutation;
    });
  }

  await pushNotification({
    recipientId: result.updated.vendorId,
    title: result.notifyTitle,
    message: result.notifyMsg,
    invoiceId: result.updated.trackingId,
    category: result.category
  });
  if (result.nextOfficerId) {
    await pushNotification({
      recipientId: result.nextOfficerId,
      title: `Assigned: ${result.updated.trackingId}`,
      message: `Forwarded to ${result.updated.currentDeskName} (${formatINR(result.updated.amount)}).`,
      invoiceId: result.updated.trackingId,
      category: "desk_update"
    });
  }
  return result.updated;
}

async function resubmitReturnedInvoice(invoiceId) {
  const user = AppState.user;
  if (!user || user.role !== "vendor") return;

  const nowISO = new Date().toISOString();
  const mutate = (inv) => {
    if (!inv || inv.vendorId !== user.uid || !inv.isReturned) {
      throw new Error("Invoice cannot be resubmitted.");
    }
    const updated = JSON.parse(JSON.stringify(inv));
    updated.isReturned = false;
    updated.remarks = "Vendor submitted corrections. Original 45-day deadline preserved.";
    updated.history.push({
      timestamp: nowISO,
      actor: `${user.name} (Vendor)`,
      action: "Correction Submitted",
      deskName: updated.currentDeskName,
      remarks: "Vendor confirmed corrections and returned invoice to desk queue."
    });
    return updated;
  };

  let updated;
  if (AppState.mode === "demo") {
    const list = loadDemoInvoices();
    const idx = list.findIndex((i) => i.id === invoiceId);
    updated = mutate(list[idx]);
    list[idx] = updated;
    saveDemoInvoices(list);
  } else {
    const { db, fsMod } = fb;
    const ref = fsMod.doc(db, "invoices", invoiceId);
    updated = await fsMod.runTransaction(db, async (tx) => {
      const snap = await tx.get(ref);
      const next = mutate({ id: snap.id, ...snap.data() });
      tx.set(ref, next);
      return next;
    });
  }

  await pushNotification({
    recipientId: updated.currentOfficerId,
    title: `Correction Ready: ${updated.trackingId}`,
    message: `Vendor resubmitted ${updated.trackingId} to ${updated.currentDeskName}.`,
    invoiceId: updated.trackingId,
    category: "desk_update"
  });
  showToast(`Correction submitted for ${updated.trackingId}. Original deadline preserved.`);
}

/* --- Profile & Settings Persistence --- */
async function saveVendorProfileUpdates(updates) {
  const user = AppState.user;
  if (!user) return;

  const cleanUpdates = {
    name: updates.name.trim(),
    businessName: updates.businessName.trim(),
    phone: (updates.phone || "").trim(),
    address: (updates.address || "").trim(),
    gstin: (updates.gstin || "").trim().toUpperCase()
  };

  if (!cleanUpdates.name || !cleanUpdates.businessName) {
    throw new Error("Full name and business name are required.");
  }

  if (AppState.mode === "firebase" && fb) {
    await fb.fsMod.updateDoc(fb.fsMod.doc(fb.db, "users", user.uid), cleanUpdates);
  }

  AppState.user = { ...user, ...cleanUpdates };
  if (AppState.mode === "demo") {
    localStorage.setItem(LS_DEMO_USER_KEY, JSON.stringify(AppState.user));
  }
  AppState.isEditingProfile = false;
  renderDashboard();
  showToast("Profile changes saved.");
}

async function saveUserPreferences(partialPrefs, { silent = false } = {}) {
  const user = AppState.user;
  if (!user) return;

  const nextPrefs = {
    theme: getThemePreference(),
    notifyDeskUpdates: true,
    notifyPayment: true,
    ...(user.preferences || {}),
    ...partialPrefs
  };

  AppState.user = { ...user, preferences: nextPrefs };

  if (AppState.mode === "firebase" && fb) {
    try {
      await fb.fsMod.updateDoc(fb.fsMod.doc(fb.db, "users", user.uid), {
        preferences: nextPrefs
      });
    } catch (err) {
      console.warn("Preference sync warning:", err.message);
    }
  } else {
    localStorage.setItem(LS_DEMO_USER_KEY, JSON.stringify(AppState.user));
  }

  if (!silent) showToast("Settings saved.");
}

/* ============================================================================
   5. AUTHENTICATION (UNCHANGED)
   ============================================================================ */

function mapFirebaseAuthError(err) {
  const code = err?.code || "";
  switch (code) {
    case "auth/invalid-credential":
    case "auth/wrong-password":
    case "auth/user-not-found":
      return "Invalid email or password. Please check your credentials and try again.";
    case "auth/email-already-in-use":
      return "An account with this email already exists. Try signing in instead.";
    case "auth/weak-password":
      return "Password must be at least 6 characters long.";
    case "auth/invalid-email":
      return "Please enter a valid email address.";
    case "auth/too-many-requests":
      return "Too many attempts. Please wait a moment and try again.";
    case "auth/network-request-failed":
      return "Network error. Please check your internet connection.";
    default:
      return err?.message || "Authentication failed. Please try again.";
  }
}

function signInDemoUser(uid) {
  const found = DEMO_USERS.find((u) => u.uid === uid);
  if (!found) return;
  clearSubscriptions();
  AppState.mode = "demo";
  AppState.user = JSON.parse(JSON.stringify(found));
  AppState.dashboardTab = "overview";
  AppState.isEditingProfile = false;
  AppState.activeChatInvoiceId = null;
  AppState.mobileChatOpen = false;
  localStorage.setItem(LS_DEMO_USER_KEY, JSON.stringify(AppState.user));
  startDataListeners();
  navigateTo("dashboard");
  showToast(`Signed in as ${found.name} (Demo).`);
}

async function signOutCurrentUser() {
  clearSubscriptions();
  if (AppState.mode === "firebase" && fb) {
    await fb.authMod.signOut(fb.auth);
  }
  localStorage.removeItem(LS_DEMO_USER_KEY);
  AppState.user = null;
  AppState.isEditingProfile = false;
  AppState.dashboardTab = "overview";
  AppState.activeChatInvoiceId = null;
  AppState.mobileChatOpen = false;
  AppState.mode = AppState.firebaseReady ? "firebase" : "demo";
  if (AppState.mode === "firebase") {
    AppState.invoices = [];
    AppState.notifications = [];
  }
  navigateTo("landing");
  showToast("Signed out.");
}

async function handleFirebaseAuthSubmit(isRegisterMode) {
  const errorEl = document.getElementById("auth-error");
  const successEl = document.getElementById("auth-success");
  const submitBtn = document.getElementById("auth-submit-btn");
  errorEl.textContent = "";
  successEl.textContent = "";

  if (!AppState.firebaseReady || !fb) {
    errorEl.textContent =
      AppState.firebaseError ||
      "Firebase Authentication is not connected yet. Configure FIREBASE_CONFIG in script.js, or choose a fictional demo account below.";
    return;
  }

  const email = document.getElementById("auth-email").value.trim();
  const password = document.getElementById("auth-password").value;

  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errorEl.textContent = "Please enter a valid email address.";
    return;
  }
  if (!password || password.length < 6) {
    errorEl.textContent = "Password must be at least 6 characters.";
    return;
  }

  submitBtn.disabled = true;
  try {
    const { auth, db, authMod, fsMod } = fb;
    if (isRegisterMode) {
      const name = document.getElementById("auth-name").value.trim();
      const businessName = document.getElementById("auth-business").value.trim();
      if (name.length < 2 || businessName.length < 2) {
        errorEl.textContent = "Enter your full name and business name (at least 2 characters each).";
        return;
      }

      const cred = await authMod.createUserWithEmailAndPassword(auth, email, password);
      const profile = {
        uid: cred.user.uid,
        email,
        name,
        businessName,
        phone: "",
        address: "",
        gstin: "",
        role: "vendor",
        deskIndex: null,
        preferences: {
          theme: getThemePreference(),
          notifyDeskUpdates: true,
          notifyPayment: true
        },
        createdAt: new Date().toISOString()
      };

      await fsMod.setDoc(fsMod.doc(db, "users", cred.user.uid), profile);
      localStorage.removeItem(LS_DEMO_USER_KEY);
      AppState.mode = "firebase";
      AppState.user = profile;
      AppState.dashboardTab = "overview";
      startDataListeners();
      navigateTo("dashboard");
      showToast(`Welcome, ${name}. Your vendor account is ready.`);
    } else {
      const cred = await authMod.signInWithEmailAndPassword(auth, email, password);
      const snap = await fsMod.getDoc(fsMod.doc(db, "users", cred.user.uid));
      if (!snap.exists()) {
        await authMod.signOut(auth);
        throw new Error("Account profile not found in Firestore. Please contact an administrator.");
      }

      const profile = { uid: cred.user.uid, ...snap.data() };
      localStorage.removeItem(LS_DEMO_USER_KEY);
      AppState.mode = "firebase";
      AppState.user = profile;
      AppState.dashboardTab = "overview";
      if (profile.preferences?.theme) {
        applyThemePreference(profile.preferences.theme, true);
      }
      startDataListeners();
      navigateTo("dashboard");
      showToast(`Signed in as ${profile.name}.`);
    }
  } catch (err) {
    errorEl.textContent = mapFirebaseAuthError(err);
  } finally {
    submitBtn.disabled = false;
  }
}

async function handlePasswordReset(emailInput) {
  const email = (emailInput || "").trim();
  if (!AppState.firebaseReady || !fb) {
    showToast("Password reset requires a live Firebase connection.", "warn");
    return false;
  }
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    showToast("Enter your registered email address first.", "warn");
    return false;
  }
  try {
    await fb.authMod.sendPasswordResetEmail(fb.auth, email);
    showToast(`Password reset email sent to ${email}.`);
    return true;
  } catch (err) {
    showToast(mapFirebaseAuthError(err), "warn");
    return false;
  }
}

/* ============================================================================
   6. ROUTER, NAVBAR ACTIVE STATE, HERO PREVIEW & BOTTLENECK GRAPH
   ============================================================================ */

function navigateTo(viewName, options = {}) {
  if (viewName === "dashboard" && !AppState.user) {
    viewName = "login";
  }

  AppState.activeView = viewName;
  if (options.trackingId) {
    AppState.trackedInvoiceId = options.trackingId.trim().toUpperCase();
  }
  if (options.presetRole !== undefined) {
    AppState.presetRole = options.presetRole;
  }

  document.querySelectorAll(".view-section").forEach((sec) => {
    sec.classList.toggle("is-active", sec.id === `view-${viewName}`);
  });

  document.getElementById("landing-mobile-nav")?.classList.remove("is-open");
  document.getElementById("landing-menu-btn")?.setAttribute("aria-expanded", "false");
  document.getElementById("notif-panel")?.classList.remove("is-open");
  closeSidebarMobile();

  window.scrollTo({ top: 0, behavior: "instant" });
  renderCurrentView();
}

function renderCurrentView() {
  updateModeIndicators();
  if (AppState.activeView === "landing") {
    renderHeroPreview();
    renderHomepageBottleneckGraph();
  }
  if (AppState.activeView === "login") renderDemoAccountsList();
  if (AppState.activeView === "dashboard") renderDashboard();
  if (AppState.activeView === "track") renderTrackingView();
}

function updateModeIndicators() {
  const footerMode = document.getElementById("footer-mode-indicator");
  const statusCard = document.getElementById("auth-status-card");
  const authNotice = document.getElementById("auth-mode-notice");
  const landingSigninBtn = document.getElementById("landing-signin-btn");

  if (landingSigninBtn) {
    if (AppState.user) {
      landingSigninBtn.textContent = "Dashboard";
      landingSigninBtn.dataset.route = "dashboard";
    } else {
      landingSigninBtn.textContent = "Sign In";
      landingSigninBtn.dataset.route = "login";
    }
  }

  if (AppState.firebaseReady) {
    if (footerMode) footerMode.textContent = "Firebase Connected";
    if (statusCard) statusCard.style.display = "none";
  } else {
    if (footerMode) footerMode.textContent = "Demo Mode Available";
    if (statusCard && authNotice) {
      statusCard.style.display = "block";
      authNotice.textContent =
        AppState.firebaseError ||
        "Firebase Authentication is not connected yet. Add your Firebase project keys in script.js for live accounts, or use a local demo account.";
    }
  }
}

function setupNavbarScrollHighlight() {
  const navLinks = document.querySelectorAll(".site-nav .nav-link[data-nav-section]");
  const sections = ["delay-graph", "how-it-works", "entry-points", "help-center"]
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  if (!("IntersectionObserver" in window) || !sections.length) return;

  const setActive = (id) => {
    navLinks.forEach((link) => {
      const match = link.dataset.navSection === id;
      link.classList.toggle("is-active", match);
      if (match) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    });
  };

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) setActive(entry.target.id);
      });
    },
    { rootMargin: "-35% 0px -55% 0px" }
  );

  sections.forEach((sec) => observer.observe(sec));
}

function getHeroSampleInvoice() {
  const source =
    AppState.mode === "demo" && AppState.invoices.length ? AppState.invoices : AppState.publicSamples;
  return source[AppState.heroSampleIndex] || source[0];
}

function renderHeroPreview() {
  const inv = getHeroSampleInvoice();
  const m = evaluateInvoiceMetrics(inv);
  const bodyEl = document.getElementById("hero-preview-body");
  if (!bodyEl) return;

  document.querySelectorAll("[data-hero-sample]").forEach((btn) => {
    btn.classList.toggle("is-active", Number(btn.dataset.heroSample) === AppState.heroSampleIndex);
  });

  const miniStagesHtml = WORKFLOW_CONFIG.DESKS.map((d) => {
    const isDone = m.isPaid || d.index < inv.currentDeskIndex;
    const isCurrent = !m.isPaid && d.index === inv.currentDeskIndex;
    const cls = isCurrent ? "is-current" : isDone ? "is-done" : "";
    return `
      <div class="mini-stage ${cls}">
        <div>D${d.index}</div>
        <div style="font-size: 0.68rem;">${escapeHtml(d.name.split(" ")[0])}</div>
      </div>
    `;
  }).join("");

  const deadlineText = m.isPaid
    ? `Paid in ${m.overallElapsedDays}d`
    : m.isOverallOverdue
      ? `${m.overallOverdueLabel} overdue`
      : `${m.overallRemainingDays}d left of 45d`;

  bodyEl.innerHTML = `
    <div style="display: flex; justify-content: space-between; align-items: center; gap: 0.75rem; flex-wrap: wrap;">
      <div class="mono" style="font-weight: 800; font-size: 1.15rem;">${escapeHtml(inv.trackingId)}</div>
      <span class="badge ${m.badgeClass}"><span class="badge-dot"></span>${escapeHtml(m.status)}</span>
    </div>

    <div class="divider-line"></div>

    <div class="grid-2" style="gap: 0.9rem; font-size: 0.88rem;">
      <div>
        <div class="stat-label" style="font-size: 0.68rem;">Current Desk</div>
        <strong>Desk ${inv.currentDeskIndex}: ${escapeHtml(inv.currentDeskName)}</strong>
      </div>
      <div>
        <div class="stat-label" style="font-size: 0.68rem;">Responsible Officer</div>
        <strong>${escapeHtml(inv.currentOfficerName)}</strong>
      </div>
      <div>
        <div class="stat-label" style="font-size: 0.68rem;">Holding Duration</div>
        <strong>${m.deskHoldingDays}d</strong> <span class="text-muted">(limit ${m.deskAllowedDays}d)</span>
      </div>
      <div>
        <div class="stat-label" style="font-size: 0.68rem;">Payment Deadline</div>
        <strong class="${m.isOverallOverdue ? "text-terracotta" : ""}">${escapeHtml(deadlineText)}</strong>
      </div>
    </div>

    <div class="mini-stages" aria-label="Five-stage progress indicator">${miniStagesHtml}</div>

    <div style="display: flex; justify-content: flex-end; margin-top: 0.5rem;">
      <button type="button" class="btn btn-ghost btn-sm" data-open-track="${escapeHtml(inv.trackingId)}">
        View full details &rarr;
      </button>
    </div>
  `;
}

function renderHomepageBottleneckGraph() {
  const inv = getHeroSampleInvoice();
  const m = evaluateInvoiceMetrics(inv);
  const chartEl = document.getElementById("bottleneck-chart");
  const calloutEl = document.getElementById("bottleneck-callout");
  const labelEl = document.getElementById("bottleneck-invoice-label");
  const inspectBtn = document.getElementById("bottleneck-inspect-btn");
  if (!chartEl || !calloutEl) return;

  if (labelEl) labelEl.textContent = `${inv.trackingId} · ${formatINR(inv.amount)}`;
  if (inspectBtn) inspectBtn.setAttribute("data-open-track", inv.trackingId);

  const rows = WORKFLOW_CONFIG.DESKS.map((desk) => {
    const stage = (inv.stages || []).find((s) => s.deskIndex === desk.index);
    let actualDays = 0;
    let stateLabel = "Upcoming";

    if (stage) {
      if (stage.departedAt != null && stage.actualDays != null) {
        actualDays = Number(stage.actualDays);
        stateLabel = "Completed";
      } else if (!m.isPaid && Number(inv.currentDeskIndex) === desk.index) {
        actualDays = m.deskHoldingDays;
        stateLabel = "Active";
      }
    }

    const excessDays = Math.max(0, actualDays - desk.allowedDays);
    return {
      desk,
      allowedDays: desk.allowedDays,
      actualDays,
      excessDays,
      isDelayed: excessDays > 0,
      stateLabel
    };
  });

  const maxScale = Math.max(15, ...rows.map((r) => Math.max(r.allowedDays, r.actualDays)));
  const worst = [...rows].sort((a, b) => b.excessDays - a.excessDays)[0];

  if (worst && worst.excessDays > 0) {
    calloutEl.className = "bottleneck-callout";
    calloutEl.innerHTML = `
      <div class="stat-label" style="font-size: 0.68rem;">Largest Bottleneck</div>
      <div style="font-weight: 700; font-size: 1rem; margin-top: 0.2rem;">
        ${escapeHtml(worst.desk.name)} &mdash;
        <span class="text-terracotta">+${worst.excessDays} day(s) over limit</span>
      </div>
      <div class="text-muted" style="font-size: 0.82rem; margin-top: 0.15rem;">
        Took ${worst.actualDays} days against a ${worst.allowedDays}-day prototype allowance.
      </div>
    `;
  } else {
    calloutEl.className = "bottleneck-callout bottleneck-callout--ok";
    calloutEl.innerHTML = `
      <div class="stat-label" style="font-size: 0.68rem;">Bottleneck Check</div>
      <div style="font-weight: 700; font-size: 1rem; margin-top: 0.2rem;">No desk delays on this invoice</div>
      <div class="text-muted" style="font-size: 0.82rem; margin-top: 0.15rem;">
        Every completed and active desk is currently within its allowed processing limit.
      </div>
    `;
  }

  chartEl.innerHTML = rows
    .map((r) => {
      const allowedPct = Math.max(4, Math.round((r.allowedDays / maxScale) * 100));
      const actualPct = r.actualDays > 0 ? Math.max(4, Math.round((r.actualDays / maxScale) * 100)) : 0;
      const barClass = r.isDelayed ? "bchart-bar--delay" : "bchart-bar--ok";
      const valText =
        r.stateLabel === "Upcoming"
          ? `<span class="text-muted">Pending</span>`
          : r.isDelayed
            ? `<strong class="text-terracotta">${r.actualDays}d</strong> <span class="text-muted">(+${r.excessDays}d)</span>`
            : `<strong>${r.actualDays}d</strong>`;

      return `
        <div class="bchart-row">
          <div class="bchart-label">
            <strong>D${r.desk.index}: ${escapeHtml(r.desk.name)}</strong>
            <div class="text-muted" style="font-size: 0.72rem;">${escapeHtml(r.stateLabel)}</div>
          </div>
          <div class="bchart-tracks">
            <div class="bchart-bar-wrap" title="Allowed: ${r.allowedDays} days">
              <div class="bchart-bar bchart-bar--allowed" style="width: ${allowedPct}%;"></div>
            </div>
            <div class="bchart-bar-wrap" title="Actual: ${r.actualDays} days">
              <div class="bchart-bar ${barClass}" style="width: ${actualPct}%;"></div>
            </div>
          </div>
          <div class="bchart-values mono">
            <div class="text-muted">${r.allowedDays}d limit</div>
            <div>${valText}</div>
          </div>
        </div>
      `;
    })
    .join("");
}

function renderDemoAccountsList() {
  const container = document.getElementById("demo-accounts-list");
  if (!container) return;

  container.innerHTML = DEMO_USERS.map((u) => {
    const meta =
      u.role === "officer"
        ? `Desk ${u.deskIndex} — ${u.deskName}`
        : u.role === "vendor"
          ? u.businessName
          : "Oversight & Bottleneck Analytics";
    const highlight = AppState.presetRole && AppState.presetRole === u.role ? "is-highlighted" : "";
    return `
      <button type="button" class="demo-account-btn ${highlight}" data-demo-login="${escapeHtml(u.uid)}">
        <div>
          <div style="font-weight: 700; font-size: 0.9rem;">${escapeHtml(u.name)}</div>
          <div class="text-muted" style="font-size: 0.78rem;">${escapeHtml(meta)}</div>
        </div>
        <span class="role-pill">${escapeHtml(u.role)}</span>
      </button>
    `;
  }).join("");
}

/* ============================================================================
   7. ROLE-BASED DASHBOARDS + INVOICE CONNECT MESSAGING
   ============================================================================ */

function renderDashboard() {
  const user = AppState.user;
  if (!user) return;

  document.getElementById("sidebar-user-role").textContent = user.role;
  document.getElementById("sidebar-user-name").textContent = user.name;
  document.getElementById("sidebar-user-sub").textContent =
    user.role === "officer"
      ? `Desk ${user.deskIndex}: ${user.deskName}`
      : user.businessName || user.email;

  const demoPill = document.getElementById("sidebar-demo-pill");
  if (demoPill) {
    demoPill.style.display = AppState.mode === "demo" ? "inline-flex" : "none";
  }

  const navEl = document.getElementById("sidebar-nav");
  const tabs =
    user.role === "vendor"
      ? [
          { id: "overview", label: "My Invoices" },
          { id: "submit", label: "+ Submit Invoice" },
          { id: "messages", label: "Messages", icon: CHAT_ICON },
          { id: "profile", label: "My Profile" },
          { id: "settings", label: "Settings" }
        ]
      : user.role === "officer"
        ? [
            { id: "overview", label: `Desk ${user.deskIndex} Queue` },
            { id: "messages", label: "Messages", icon: CHAT_ICON },
            { id: "all", label: "All Invoices" }
          ]
        : [
            { id: "overview", label: "Analytics" },
            { id: "all", label: "All Invoices" }
          ];

  navEl.innerHTML = tabs
    .map(
      (t) => `
      <button type="button" class="sidebar-link ${AppState.dashboardTab === t.id ? "is-active" : ""}" data-dash-tab="${t.id}">
        <span class="sidebar-link__label">${t.icon || ""}${escapeHtml(t.label)}</span>
      </button>
    `
    )
    .join("");

  const root = document.getElementById("dashboard-root");
  if (user.role === "vendor") {
    if (AppState.dashboardTab === "messages") {
      document.getElementById("topbar-title").textContent = "Invoice Connect";
      document.getElementById("topbar-subtitle").textContent = "Browser-local demonstration messaging with desk officers";
      renderInvoiceConnectView(root, user);
    } else if (AppState.dashboardTab === "profile") {
      document.getElementById("topbar-title").textContent = "My Profile";
      document.getElementById("topbar-subtitle").textContent = "Vendor account & business information";
      renderVendorProfile(root, user);
    } else if (AppState.dashboardTab === "settings") {
      document.getElementById("topbar-title").textContent = "Settings";
      document.getElementById("topbar-subtitle").textContent = "Appearance, notifications & account security";
      renderVendorSettings(root, user);
    } else {
      document.getElementById("topbar-title").textContent = "Vendor Dashboard";
      document.getElementById("topbar-subtitle").textContent = user.businessName || "Your submitted invoices";
      renderVendorDashboard(root, user);
    }
  } else if (user.role === "officer") {
    if (AppState.dashboardTab === "messages") {
      document.getElementById("topbar-title").textContent = "Invoice Connect";
      document.getElementById("topbar-subtitle").textContent = `Desk ${user.deskIndex} vendor inquiries (Local Demo)`;
      renderInvoiceConnectView(root, user);
    } else {
      document.getElementById("topbar-title").textContent = `Desk ${user.deskIndex}: ${user.deskName}`;
      document.getElementById("topbar-subtitle").textContent = `Officer Queue · ${user.name}`;
      renderOfficerDashboard(root, user);
    }
  } else {
    document.getElementById("topbar-title").textContent =
      AppState.dashboardTab === "all" ? "Admin · All Invoices" : "Admin Oversight";
    document.getElementById("topbar-subtitle").textContent = "Computed directly from live invoice records";
    renderAdminDashboard(root);
  }
}

/* --- INVOICE CONNECT VIEW (VENDOR & OFFICER SHARED LOCALSTORAGE CHAT) --- */
function renderInvoiceConnectView(root, user) {
  // Relevant unpaid invoices for messaging
  const eligibleInvoices =
    user.role === "vendor"
      ? AppState.invoices.filter((inv) => inv.vendorId === user.uid && !inv.paidAt)
      : AppState.invoices.filter(
          (inv) => !inv.paidAt && Number(inv.currentDeskIndex) === Number(user.deskIndex)
        );

  if (!eligibleInvoices.length) {
    root.innerHTML = `
      <div class="connect-notice">
        <span><strong>Invoice Connect (Demo Messaging):</strong> Messages are saved locally in this browser only.</span>
        <button type="button" class="btn btn-secondary btn-sm" data-dash-tab="overview">Back to Invoices</button>
      </div>
      <div class="card empty-state">
        <h2>No Active Unpaid Conversations</h2>
        <p class="text-muted">
          ${
            user.role === "vendor"
              ? "Submit an invoice to start messaging its assigned desk officer."
              : `No unpaid invoices are currently assigned to Desk ${user.deskIndex}.`
          }
        </p>
      </div>
    `;
    return;
  }

  // Default to the active selected invoice, or prioritize an Overdue invoice
  let activeInvoice = eligibleInvoices.find((i) => i.trackingId === AppState.activeChatInvoiceId);
  if (!activeInvoice) {
    const overdueFirst = eligibleInvoices.find((i) => evaluateInvoiceMetrics(i).status === "Overdue");
    activeInvoice = overdueFirst || eligibleInvoices[0];
    AppState.activeChatInvoiceId = activeInvoice.trackingId;
  }

  const activeMetrics = evaluateInvoiceMetrics(activeInvoice);
  const messages = getConversationMessages(activeInvoice);

  const peerName = user.role === "vendor" ? activeInvoice.currentOfficerName : activeInvoice.vendorName;
  const peerSubtitle =
    user.role === "vendor"
      ? `Desk ${activeInvoice.currentDeskIndex}: ${activeInvoice.currentDeskName}`
      : `${activeInvoice.businessName} · Vendor`;

  const threadsHtml = eligibleInvoices
    .map((inv) => {
      const m = evaluateInvoiceMetrics(inv);
      const threadMsgs = getConversationMessages(inv);
      const lastMsg = threadMsgs[threadMsgs.length - 1];
      const isSelected = inv.trackingId === activeInvoice.trackingId;
      const titleName = user.role === "vendor" ? inv.currentOfficerName : inv.vendorName;

      return `
        <button type="button" class="connect-thread-item ${isSelected ? "is-active" : ""}" data-connect-select="${escapeHtml(inv.trackingId)}">
          <div class="connect-thread-item__top">
            <strong class="mono" style="font-size: 0.84rem;">${escapeHtml(inv.trackingId)}</strong>
            <span class="badge ${m.badgeClass}" style="font-size: 0.68rem; padding: 0.14rem 0.45rem;">${escapeHtml(m.status)}</span>
          </div>
          <div style="font-size: 0.83rem; font-weight: 600;">${escapeHtml(titleName)}</div>
          <div class="text-muted" style="font-size: 0.74rem;">D${inv.currentDeskIndex}: ${escapeHtml(inv.currentDeskName)} · ${m.deskHoldingDays}d held</div>
          <div class="connect-thread-item__preview">
            ${lastMsg ? escapeHtml(lastMsg.text) : "No messages yet — start conversation"}
          </div>
        </button>
      `;
    })
    .join("");

  const messagesHtml = messages.length
    ? messages
        .map((msg) => {
          const isOutgoing = msg.senderRole === user.role && !msg.isSimulated;
          const rowClass = isOutgoing
            ? "chat-row--outgoing"
            : msg.isSimulated
              ? "chat-row--incoming chat-row--simulated"
              : "chat-row--incoming";

          return `
            <div class="chat-row ${rowClass}">
              <div class="chat-bubble">${escapeHtml(msg.text)}</div>
              <div class="chat-meta">
                <span>${escapeHtml(msg.senderName)}</span>
                ${msg.isSimulated ? `<span class="chat-sim-tag">Simulated Demo Reply</span>` : ""}
                <span class="mono">${formatChatTime(msg.timestamp)}</span>
              </div>
            </div>
          `;
        })
        .join("")
    : `<div class="empty-state" style="margin: auto; max-width: 380px;">
         No messages yet for <strong class="mono">${escapeHtml(activeInvoice.trackingId)}</strong>.
         ${user.role === "vendor" ? "Pick a quick message below or write a note to the assigned officer." : "Send a demo reply to the vendor below."}
       </div>`;

  const quickRepliesHtml =
    user.role === "vendor"
      ? `<div class="connect-quick-replies" aria-label="Quick message options">
           ${QUICK_MESSAGES.map(
             (q) =>
               `<button type="button" class="quick-chip" data-quick-msg="${escapeHtml(q)}">${escapeHtml(q)}</button>`
           ).join("")}
         </div>`
      : "";

  root.innerHTML = `
    <div class="connect-notice">
      <span>
        <strong>Invoice Connect · Local Demo Messaging:</strong> Conversations are saved in this browser's
        <span class="mono">localStorage</span> only. Messages are not delivered to real government officers or synced across devices.
      </span>
      <span class="demo-pill">Demo Messaging</span>
    </div>

    <div class="connect-shell ${AppState.mobileChatOpen ? "is-mobile-chat-open" : ""}" id="connect-shell">
      <aside class="connect-list" aria-label="Invoice conversations">
        <div class="connect-list__header">
          <strong>Conversations (${eligibleInvoices.length})</strong>
          <button type="button" class="btn btn-ghost btn-sm" data-dash-tab="overview">Back</button>
        </div>
        <div class="connect-list__items">${threadsHtml}</div>
      </aside>

      <section class="connect-chat" aria-label="Active invoice conversation">
        <header class="connect-chat__header">
          <div class="connect-chat__peer">
            <button type="button" class="btn-icon connect-back-mobile" id="connect-mobile-back" aria-label="Back to conversation list">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                <path d="M15 18l-6-6 6-6" />
              </svg>
            </button>
            <div class="avatar-circle avatar-circle--sm" aria-hidden="true">${escapeHtml(getInitials(peerName))}</div>
            <div style="min-width: 0;">
              <div style="font-weight: 700; font-size: 0.95rem;">${escapeHtml(peerName)}</div>
              <div class="text-muted" style="font-size: 0.78rem;">${escapeHtml(peerSubtitle)}</div>
            </div>
          </div>

          <div style="display: flex; align-items: center; gap: 0.45rem; flex-wrap: wrap;">
            <button type="button" class="btn btn-secondary btn-sm" data-open-track="${escapeHtml(activeInvoice.trackingId)}">
              Track <span class="mono">${escapeHtml(activeInvoice.trackingId)}</span>
            </button>
            <button type="button" class="btn btn-ghost btn-sm" data-dash-tab="overview">Close</button>
          </div>
        </header>

        <div class="connect-context-bar">
          <span>Invoice: <strong class="mono">${escapeHtml(activeInvoice.trackingId)}</strong></span>
          <span>Dept: <strong>${escapeHtml(activeInvoice.department)}</strong></span>
          <span>Holding: <strong>${activeMetrics.deskHoldingDays}d / ${activeMetrics.deskAllowedDays}d</strong></span>
          <span class="badge ${activeMetrics.badgeClass}" style="font-size: 0.7rem; padding: 0.14rem 0.48rem;">
            <span class="badge-dot"></span>${escapeHtml(activeMetrics.status)}
          </span>
        </div>

        <div class="connect-messages" id="connect-messages-box" aria-live="polite">
          ${messagesHtml}
        </div>

        ${quickRepliesHtml}

        <form id="connect-composer-form" class="connect-composer" novalidate>
          <label for="connect-message-input" class="sr-only">Type a message</label>
          <input
            type="text"
            id="connect-message-input"
            class="form-control"
            placeholder="Write a message regarding ${escapeHtml(activeInvoice.trackingId)}..."
            autocomplete="off"
            required
          />
          <button type="submit" class="btn btn-primary">Send</button>
        </form>
      </section>
    </div>
  `;

  scrollChatToLatest();
}

function handleSendConnectMessage(rawText) {
  const text = (rawText || "").trim();
  if (!text) {
    showToast("Please type a message before sending.", "warn");
    return;
  }

  const user = AppState.user;
  const inv = AppState.invoices.find((i) => i.trackingId === AppState.activeChatInvoiceId);
  if (!user || !inv || inv.paidAt) return;

  const newMsg = {
    id: `msg-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    senderRole: user.role,
    senderId: user.uid,
    senderName: user.name,
    text,
    timestamp: new Date().toISOString(),
    isSimulated: false
  };

  appendConnectMessage(inv, newMsg);
  renderDashboard();
  scrollChatToLatest();
  showToast("Demo message saved locally.");

  // Optional 2-second simulated demo acknowledgment when vendor sends a message
  if (user.role === "vendor") {
    const targetInvoiceSnapshot = {
      trackingId: inv.trackingId,
      vendorId: inv.vendorId,
      currentOfficerId: inv.currentOfficerId
    };

    setTimeout(() => {
      const ackMsg = {
        id: `ack-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        senderRole: "system",
        senderId: "demo-bot",
        senderName: "Invoice Connect (Automated)",
        text: "Demo acknowledgment: Your request for an invoice update has been recorded.",
        timestamp: new Date().toISOString(),
        isSimulated: true
      };
      appendConnectMessage(targetInvoiceSnapshot, ackMsg);
      if (
        AppState.activeView === "dashboard" &&
        AppState.dashboardTab === "messages" &&
        AppState.activeChatInvoiceId === targetInvoiceSnapshot.trackingId
      ) {
        renderDashboard();
        scrollChatToLatest();
      }
    }, 2000);
  }
}

/* --- VENDOR DASHBOARD --- */
function renderVendorDashboard(root, user) {
  const mine = AppState.invoices.filter((i) => i.vendorId === user.uid);
  const evaluated = mine.map((inv) => ({ inv, m: evaluateInvoiceMetrics(inv) }));

  const pendingAmount = evaluated
    .filter(({ m }) => !m.isPaid)
    .reduce((sum, { inv }) => sum + Number(inv.amount || 0), 0);
  const warningCount = evaluated.filter(({ m }) => m.status === "At Risk" || m.status === "Overdue").length;
  const paidCount = evaluated.filter(({ m }) => m.isPaid).length;

  const filtered = evaluated.filter(({ inv, m }) => {
    const q = AppState.searchQuery.toLowerCase();
    const matchesQ =
      !q ||
      inv.trackingId.toLowerCase().includes(q) ||
      inv.invoiceNumber.toLowerCase().includes(q) ||
      inv.department.toLowerCase().includes(q) ||
      inv.currentOfficerName.toLowerCase().includes(q);
    const matchesStatus = AppState.statusFilter === "ALL" || m.status === AppState.statusFilter;
    return matchesQ && matchesStatus;
  });

  root.innerHTML = `
    <div class="grid-4" style="margin-bottom: 1.25rem;">
      <div class="card stat-card">
        <span class="stat-label">Pending Payments</span>
        <span class="stat-value">${formatINR(pendingAmount)}</span>
        <span class="stat-meta">${mine.length - paidCount} open invoice(s)</span>
      </div>
      <div class="card stat-card">
        <span class="stat-label">Deadline Warnings</span>
        <span class="stat-value text-terracotta">${warningCount}</span>
        <span class="stat-meta">At risk or overdue</span>
      </div>
      <div class="card stat-card">
        <span class="stat-label">Completed Payments</span>
        <span class="stat-value">${paidCount}</span>
        <span class="stat-meta">Paid by Treasury</span>
      </div>
      <div class="card stat-card">
        <span class="stat-label">Total Submitted</span>
        <span class="stat-value">${mine.length}</span>
        <span class="stat-meta">All-time records</span>
      </div>
    </div>

    <div class="card">
      <div class="card-header">
        <h2>My Invoices</h2>
        <button type="button" class="btn btn-primary btn-sm" id="open-submit-modal-btn">+ Submit Invoice</button>
      </div>

      ${renderFilterBarHtml()}

      ${
        filtered.length === 0
          ? `<div class="empty-state">No invoices match your search or filter.</div>`
          : `<div class="table-wrap">
              <table class="data-table">
                <thead>
                  <tr>
                    <th>Invoice</th>
                    <th>Department</th>
                    <th>Amount</th>
                    <th>Current Holder</th>
                    <th>Holding / Deadline</th>
                    <th>Status</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  ${filtered
                    .map(({ inv, m }) => {
                      const isPriority = m.status === "At Risk" || m.status === "Overdue";
                      return `
                      <tr>
                        <td data-label="Invoice">
                          <div class="mono" style="font-weight: 700;">${escapeHtml(inv.trackingId)}</div>
                          <div class="text-muted" style="font-size: 0.76rem;">${escapeHtml(inv.invoiceNumber)}</div>
                        </td>
                        <td data-label="Department">${escapeHtml(inv.department)}</td>
                        <td data-label="Amount"><strong>${formatINR(inv.amount)}</strong></td>
                        <td data-label="Current Holder">
                          <div><strong>${escapeHtml(inv.currentOfficerName)}</strong></div>
                          <div class="text-muted" style="font-size: 0.76rem;">D${inv.currentDeskIndex}: ${escapeHtml(inv.currentDeskName)}</div>
                        </td>
                        <td data-label="Holding / Deadline">
                          <div>${m.deskHoldingDays}d at desk</div>
                          <div class="text-muted" style="font-size: 0.76rem;">
                            ${
                              m.isPaid
                                ? `Paid in ${m.overallElapsedDays}d`
                                : m.isOverallOverdue
                                  ? `<span class="text-terracotta">${m.overallOverdueLabel} overdue</span>`
                                  : `${m.overallRemainingDays}d left`
                            }
                          </div>
                        </td>
                        <td data-label="Status"><span class="badge ${m.badgeClass}"><span class="badge-dot"></span>${escapeHtml(m.status)}</span></td>
                        <td data-label="Action">
                          <div style="display: flex; gap: 0.4rem; justify-content: flex-end; flex-wrap: wrap;">
                            <button type="button" class="btn btn-secondary btn-sm" data-open-track="${escapeHtml(inv.trackingId)}">Details</button>
                            ${
                              !m.isPaid
                                ? `<button type="button" class="btn btn-sm ${isPriority ? "btn-msg-priority" : "btn-secondary"}" data-message-officer="${escapeHtml(inv.trackingId)}">Message Officer</button>`
                                : ""
                            }
                            ${
                              inv.isReturned
                                ? `<button type="button" class="btn btn-primary btn-sm" data-resubmit-invoice="${escapeHtml(inv.id)}">Resubmit</button>`
                                : ""
                            }
                          </div>
                        </td>
                      </tr>
                    `;
                    })
                    .join("")}
                </tbody>
              </table>
            </div>`
      }
    </div>
  `;
}

/* --- VENDOR MY PROFILE PAGE --- */
function renderVendorProfile(root, user) {
  const editing = AppState.isEditingProfile;
  const ro = editing ? "" : "readonly";

  root.innerHTML = `
    <div class="card" style="max-width: 760px;">
      <div class="card-header">
        <div class="profile-header">
          <div class="avatar-circle" aria-hidden="true">${escapeHtml(getInitials(user.name))}</div>
          <div>
            <h2 style="margin-bottom: 0.25rem;">${escapeHtml(user.name)}</h2>
            <div class="text-muted" style="font-size: 0.88rem;">${escapeHtml(user.businessName || "Vendor Account")}</div>
            <div style="display: flex; gap: 0.45rem; margin-top: 0.4rem; flex-wrap: wrap;">
              <span class="role-pill">${escapeHtml(user.role)}</span>
              ${user.createdAt ? `<span class="text-muted" style="font-size: 0.78rem;">Member since ${formatShortDate(user.createdAt)}</span>` : ""}
            </div>
          </div>
        </div>

        ${
          !editing
            ? `<button type="button" class="btn btn-primary btn-sm" id="edit-profile-btn">Edit Profile</button>`
            : ""
        }
      </div>

      <div class="divider-line"></div>

      <form id="vendor-profile-form" novalidate>
        <div class="grid-2" style="gap: 0.9rem;">
          <div class="form-group">
            <label class="form-label" for="prof-name">Full Name</label>
            <input type="text" id="prof-name" class="form-control" value="${escapeHtml(user.name)}" ${ro} required />
          </div>
          <div class="form-group">
            <label class="form-label" for="prof-business">Business Name</label>
            <input type="text" id="prof-business" class="form-control" value="${escapeHtml(user.businessName || "")}" ${ro} required />
          </div>
        </div>

        <div class="grid-2" style="gap: 0.9rem;">
          <div class="form-group">
            <label class="form-label" for="prof-email">Registered Email</label>
            <input type="email" id="prof-email" class="form-control" value="${escapeHtml(user.email || "")}" disabled />
            <span class="form-hint">Email changes require Firebase re-verification.</span>
          </div>
          <div class="form-group">
            <label class="form-label" for="prof-role">Account Role</label>
            <input type="text" id="prof-role" class="form-control" value="${escapeHtml(user.role.toUpperCase())}" disabled />
          </div>
        </div>

        <div class="grid-2" style="gap: 0.9rem;">
          <div class="form-group">
            <label class="form-label" for="prof-phone">Phone Number (Optional)</label>
            <input type="tel" id="prof-phone" class="form-control" value="${escapeHtml(user.phone || "")}" placeholder="+91 98765 43210" ${ro} />
          </div>
          <div class="form-group">
            <label class="form-label" for="prof-gstin">GSTIN (Optional)</label>
            <input type="text" id="prof-gstin" class="form-control mono" maxlength="15" value="${escapeHtml(user.gstin || "")}" placeholder="e.g. 24AABCK1234F1Z5" ${ro} />
          </div>
        </div>

        <div class="form-group">
          <label class="form-label" for="prof-address">Business Address (Optional)</label>
          <textarea id="prof-address" class="form-control" placeholder="Street, City, State, PIN" ${ro}>${escapeHtml(user.address || "")}</textarea>
        </div>

        <div id="profile-error" class="form-error" role="alert" style="margin-bottom: 0.75rem;"></div>

        ${
          editing
            ? `<div class="modal-actions">
                 <button type="button" class="btn btn-secondary" id="cancel-profile-btn">Cancel</button>
                 <button type="submit" class="btn btn-primary">Save Changes</button>
               </div>`
            : ""
        }
      </form>
    </div>
  `;
}

/* --- VENDOR SETTINGS PAGE --- */
function renderVendorSettings(root, user) {
  const currentPref = getThemePreference();
  const prefs = {
    notifyDeskUpdates: true,
    notifyPayment: true,
    ...(user.preferences || {})
  };

  root.innerHTML = `
    <div style="display: flex; flex-direction: column; gap: 1.25rem; max-width: 760px;">
      <section class="card">
        <span class="eyebrow">APPEARANCE</span>
        <h2 style="margin-top: 0.25rem;">Theme Preference</h2>
        <p class="text-muted" style="font-size: 0.85rem; margin-bottom: 1rem;">
          Choose how BillTrace looks on this device and across your account.
        </p>
        <div class="theme-option-grid" role="radiogroup" aria-label="Theme preference">
          <button type="button" class="theme-option ${currentPref === "light" ? "is-active" : ""}" data-set-theme="light">
            Light Mode
          </button>
          <button type="button" class="theme-option ${currentPref === "dark" ? "is-active" : ""}" data-set-theme="dark">
            Dark Mode
          </button>
          <button type="button" class="theme-option ${currentPref === "system" ? "is-active" : ""}" data-set-theme="system">
            System Theme
          </button>
        </div>
      </section>

      <section class="card">
        <span class="eyebrow">NOTIFICATIONS</span>
        <h2 style="margin-top: 0.25rem;">In-App Notification Preferences</h2>

        <div class="toggle-row">
          <div>
            <strong>Critical Deadline &amp; Overdue Warnings</strong>
            <div class="text-muted" style="font-size: 0.8rem;">
              Always active so approaching deadlines and overdue bills are never missed.
            </div>
          </div>
          <input type="checkbox" checked disabled aria-label="Critical deadline warnings always active" />
        </div>

        <label class="toggle-row" for="pref-desk-updates">
          <div>
            <strong>Desk Forwarding Updates</strong>
            <div class="text-muted" style="font-size: 0.8rem;">
              Notify when an officer forwards your invoice or adds remarks.
            </div>
          </div>
          <input type="checkbox" id="pref-desk-updates" ${prefs.notifyDeskUpdates ? "checked" : ""} />
        </label>

        <label class="toggle-row" for="pref-payment-updates">
          <div>
            <strong>Payment Completion Alerts</strong>
            <div class="text-muted" style="font-size: 0.8rem;">
              Notify when Treasury (Desk 5) marks an invoice as Paid.
            </div>
          </div>
          <input type="checkbox" id="pref-payment-updates" ${prefs.notifyPayment ? "checked" : ""} />
        </label>
      </section>

      <section class="card">
        <span class="eyebrow">ACCOUNT &amp; SECURITY</span>
        <h2 style="margin-top: 0.25rem;">Password &amp; Session</h2>
        <div class="toggle-row">
          <div>
            <strong>Password Reset</strong>
            <div class="text-muted" style="font-size: 0.8rem;">
              Send a Firebase password reset link to <span class="mono">${escapeHtml(user.email || "")}</span>.
            </div>
          </div>
          <button type="button" class="btn btn-secondary btn-sm" id="settings-reset-pw-btn">
            Send Reset Email
          </button>
        </div>
        <div class="toggle-row">
          <div>
            <strong>Sign Out</strong>
            <div class="text-muted" style="font-size: 0.8rem;">
              End your active session on this browser.
            </div>
          </div>
          <button type="button" class="btn btn-terracotta btn-sm" id="settings-signout-btn">
            Sign Out
          </button>
        </div>
      </section>
    </div>
  `;
}

/* --- OFFICER DASHBOARD --- */
function renderOfficerDashboard(root, user) {
  const assigned = AppState.invoices.filter(
    (inv) => !inv.paidAt && Number(inv.currentDeskIndex) === Number(user.deskIndex)
  );
  const viewList = AppState.dashboardTab === "all" ? AppState.invoices : assigned;
  const evaluated = viewList.map((inv) => ({ inv, m: evaluateInvoiceMetrics(inv) }));

  const assignedEval = assigned.map((inv) => ({ inv, m: evaluateInvoiceMetrics(inv) }));
  const overdue = assignedEval.filter(({ m }) => m.status === "Overdue").length;
  const atRisk = assignedEval.filter(({ m }) => m.status === "At Risk").length;
  const deskConfig = getDeskConfig(user.deskIndex);

  root.innerHTML = `
    <div class="grid-4" style="margin-bottom: 1.25rem;">
      <div class="card stat-card">
        <span class="stat-label">Action Needed</span>
        <span class="stat-value">${assigned.length}</span>
        <span class="stat-meta">Assigned to Desk ${user.deskIndex}</span>
      </div>
      <div class="card stat-card">
        <span class="stat-label">Overdue</span>
        <span class="stat-value text-terracotta">${overdue}</span>
        <span class="stat-meta">Past desk or 45d limit</span>
      </div>
      <div class="card stat-card">
        <span class="stat-label">Approaching Limit</span>
        <span class="stat-value">${atRisk}</span>
        <span class="stat-meta">Within warning window</span>
      </div>
      <div class="card stat-card">
        <span class="stat-label">Desk Allowance</span>
        <span class="stat-value">${deskConfig.allowedDays}d</span>
        <span class="stat-meta">Prototype rule</span>
      </div>
    </div>

    <div class="card">
      <div class="card-header">
        <h2>${AppState.dashboardTab === "all" ? "All Invoices (Read-Only Outside Your Desk)" : `Desk ${user.deskIndex} Action Queue`}</h2>
      </div>

      ${
        evaluated.length === 0
          ? `<div class="empty-state">No active invoices currently waiting at Desk ${user.deskIndex}.</div>`
          : `<div class="table-wrap">
              <table class="data-table">
                <thead>
                  <tr>
                    <th>Invoice</th>
                    <th>Department</th>
                    <th>Amount</th>
                    <th>Holding</th>
                    <th>Deadline</th>
                    <th>Status</th>
                    <th>Required Action</th>
                  </tr>
                </thead>
                <tbody>
                  ${evaluated
                    .map(({ inv, m }) => {
                      const canAct = !inv.paidAt && Number(inv.currentDeskIndex) === Number(user.deskIndex);
                      return `
                      <tr>
                        <td data-label="Invoice">
                          <div class="mono" style="font-weight: 700;">${escapeHtml(inv.trackingId)}</div>
                          <div class="text-muted" style="font-size: 0.76rem;">${escapeHtml(inv.businessName)}</div>
                        </td>
                        <td data-label="Department">${escapeHtml(inv.department)}</td>
                        <td data-label="Amount"><strong>${formatINR(inv.amount)}</strong></td>
                        <td data-label="Holding">
                          <strong>${m.deskHoldingDays}d</strong> / ${m.deskAllowedDays}d
                          ${m.isDeskOverdue ? `<div class="text-terracotta" style="font-size: 0.74rem;">${m.deskOverdueLabel} over</div>` : ""}
                        </td>
                        <td data-label="Deadline">
                          ${
                            m.isPaid
                              ? "Paid"
                              : m.isOverallOverdue
                                ? `<span class="text-terracotta">${m.overallOverdueLabel} overdue</span>`
                                : `${m.overallRemainingDays}d left`
                          }
                        </td>
                        <td data-label="Status"><span class="badge ${m.badgeClass}"><span class="badge-dot"></span>${escapeHtml(m.status)}</span></td>
                        <td data-label="Required Action">
                          <div style="display: flex; gap: 0.35rem; justify-content: flex-end; flex-wrap: wrap;">
                            <button type="button" class="btn btn-ghost btn-sm" data-open-track="${escapeHtml(inv.trackingId)}">Details</button>
                            ${
                              canAct
                                ? `
                                  <button type="button" class="btn btn-secondary btn-sm" data-message-officer="${escapeHtml(inv.trackingId)}">Chat</button>
                                  <button type="button" class="btn btn-secondary btn-sm" data-officer-action="remark" data-invoice-id="${escapeHtml(inv.id)}">Remark</button>
                                  ${
                                    !inv.isReturned
                                      ? `<button type="button" class="btn btn-terracotta btn-sm" data-officer-action="return" data-invoice-id="${escapeHtml(inv.id)}">Return</button>`
                                      : ""
                                  }
                                  ${
                                    user.deskIndex === 5
                                      ? `<button type="button" class="btn btn-primary btn-sm" data-officer-action="pay" data-invoice-id="${escapeHtml(inv.id)}">Mark Paid</button>`
                                      : !inv.isReturned
                                        ? `<button type="button" class="btn btn-primary btn-sm" data-officer-action="approve" data-invoice-id="${escapeHtml(inv.id)}">Forward &rarr; D${user.deskIndex + 1}</button>`
                                        : ""
                                  }
                                `
                                : `<span class="text-muted" style="font-size: 0.76rem; align-self: center;">At D${inv.currentDeskIndex}</span>`
                            }
                          </div>
                        </td>
                      </tr>
                    `;
                    })
                    .join("")}
                </tbody>
              </table>
            </div>`
      }
    </div>
  `;
}
/* --- ADMIN DASHBOARD --- */
function renderAdminDashboard(root) {
  const all = AppState.invoices.map((inv) => ({ inv, m: evaluateInvoiceMetrics(inv) }));
  const totalCount = all.length;
  const pendingAmount = all
    .filter(({ m }) => !m.isPaid)
    .reduce((sum, { inv }) => sum + Number(inv.amount || 0), 0);
  const onTrackCount = all.filter(({ m }) => m.status === "On Track").length;
  const atRiskCount = all.filter(({ m }) => m.status === "At Risk").length;
  const paidCount = all.filter(({ m }) => m.status === "Paid").length;
  const overdueCount = all.filter(({ m }) => m.status === "Overdue").length;

  const avgProcessing = totalCount
    ? (all.reduce((sum, { m }) => sum + m.overallElapsedDays, 0) / totalCount).toFixed(1)
    : "0.0";

  if (AppState.dashboardTab === "all") {
    const officers = Array.from(
      new Set([
        ...WORKFLOW_CONFIG.DESKS.map((d) => d.defaultOfficerName),
        ...all.map(({ inv }) => inv.currentOfficerName).filter(Boolean)
      ])
    );

    const filtered = all.filter(({ inv, m }) => {
      const q = AppState.searchQuery.toLowerCase();
      const matchesQ =
        !q ||
        inv.trackingId.toLowerCase().includes(q) ||
        inv.vendorName.toLowerCase().includes(q) ||
        inv.businessName.toLowerCase().includes(q) ||
        inv.department.toLowerCase().includes(q) ||
        inv.currentOfficerName.toLowerCase().includes(q);
      const matchesStatus = AppState.statusFilter === "ALL" || m.status === AppState.statusFilter;
      const matchesDesk =
        AppState.adminDeskFilter === "ALL" || Number(inv.currentDeskIndex) === Number(AppState.adminDeskFilter);
      const matchesOfficer =
        AppState.adminOfficerFilter === "ALL" || inv.currentOfficerName === AppState.adminOfficerFilter;
      return matchesQ && matchesStatus && matchesDesk && matchesOfficer;
    });

    const statuses = [
      { value: "ALL", label: "All Invoices" },
      { value: "On Track", label: "On Track" },
      { value: "At Risk", label: "At Risk" },
      { value: "Paid", label: "Paid" },
      { value: "Overdue", label: "Overdue" },
      { value: "Returned for Correction", label: "Returned for Correction" }
    ];

    root.innerHTML = `
      <div class="grid-4" style="margin-bottom: 1.25rem;">
        <button type="button" class="card stat-card stat-card--clickable ${AppState.statusFilter === "On Track" ? "is-selected" : ""}" data-admin-status-card="On Track">
          <span class="stat-label">On Track</span>
          <span class="stat-value">${onTrackCount}</span>
          <span class="stat-meta">Click to filter</span>
        </button>
        <button type="button" class="card stat-card stat-card--clickable ${AppState.statusFilter === "At Risk" ? "is-selected" : ""}" data-admin-status-card="At Risk">
          <span class="stat-label">At Risk</span>
          <span class="stat-value">${atRiskCount}</span>
          <span class="stat-meta">Click to filter</span>
        </button>
        <button type="button" class="card stat-card stat-card--clickable ${AppState.statusFilter === "Paid" ? "is-selected" : ""}" data-admin-status-card="Paid">
          <span class="stat-label">Paid</span>
          <span class="stat-value">${paidCount}</span>
          <span class="stat-meta">Click to filter</span>
        </button>
        <button type="button" class="card stat-card stat-card--clickable ${AppState.statusFilter === "Overdue" ? "is-selected" : ""}" data-admin-status-card="Overdue">
          <span class="stat-label">Overdue</span>
          <span class="stat-value text-terracotta">${overdueCount}</span>
          <span class="stat-meta">Click to filter</span>
        </button>
      </div>

      <div class="card">
        <div class="card-header">
          <div>
            <h2>All Invoices (${filtered.length})</h2>
            <p class="text-muted" style="font-size: 0.8rem; margin: 0;">
              Status indicators reflect processing timelines and do not alone measure individual officer performance.
            </p>
          </div>
          ${
            AppState.statusFilter !== "ALL" ||
            AppState.adminDeskFilter !== "ALL" ||
            AppState.adminOfficerFilter !== "ALL" ||
            AppState.searchQuery
              ? `<button type="button" class="btn btn-ghost btn-sm" id="admin-clear-filters-btn">Clear Filters</button>`
              : ""
          }
        </div>

        <div class="filter-bar">
          <input
            type="search"
            id="dash-search-input"
            class="form-control"
            placeholder="Search ID, vendor, department, officer..."
            value="${escapeHtml(AppState.searchQuery)}"
          />
          <select id="dash-status-filter" class="form-control" aria-label="Filter by invoice status">
            ${statuses
              .map(
                (st) =>
                  `<option value="${st.value}" ${AppState.statusFilter === st.value ? "selected" : ""}>${st.label}</option>`
              )
              .join("")}
          </select>
          <select id="admin-desk-filter" class="form-control" aria-label="Filter by processing desk">
            <option value="ALL" ${AppState.adminDeskFilter === "ALL" ? "selected" : ""}>All Desks</option>
            ${WORKFLOW_CONFIG.DESKS.map(
              (d) =>
                `<option value="${d.index}" ${String(AppState.adminDeskFilter) === String(d.index) ? "selected" : ""}>D${d.index}: ${escapeHtml(d.name)}</option>`
            ).join("")}
          </select>
          <select id="admin-officer-filter" class="form-control" aria-label="Filter by responsible officer">
            <option value="ALL" ${AppState.adminOfficerFilter === "ALL" ? "selected" : ""}>All Officers</option>
            ${officers
              .map(
                (name) =>
                  `<option value="${escapeHtml(name)}" ${AppState.adminOfficerFilter === name ? "selected" : ""}>${escapeHtml(name)}</option>`
              )
              .join("")}
          </select>
        </div>

        ${
          filtered.length === 0
            ? `<div class="empty-state">No invoices match the selected filters.</div>`
            : `<div class="table-wrap">
                <table class="data-table">
                  <thead>
                    <tr>
                      <th>Invoice ID</th>
                      <th>Vendor</th>
                      <th>Amount</th>
                      <th>Officer</th>
                      <th>Desk</th>
                      <th>Holding</th>
                      <th>Deadline</th>
                      <th>Status</th>
                      <th>Details</th>
                    </tr>
                  </thead>
                  <tbody>
                    ${filtered
                      .map(({ inv, m }) => `
                      <tr>
                        <td data-label="Invoice ID" class="mono"><strong>${escapeHtml(inv.trackingId)}</strong></td>
                        <td data-label="Vendor">
                          <div>${escapeHtml(inv.businessName)}</div>
                          <div class="text-muted" style="font-size: 0.74rem;">${escapeHtml(inv.department)}</div>
                        </td>
                        <td data-label="Amount"><strong>${formatINR(inv.amount)}</strong></td>
                        <td data-label="Officer">${escapeHtml(inv.currentOfficerName)}</td>
                        <td data-label="Desk">D${inv.currentDeskIndex}: ${escapeHtml(inv.currentDeskName)}</td>
                        <td data-label="Holding">${m.deskHoldingDays}d / ${m.deskAllowedDays}d</td>
                        <td data-label="Deadline">
                          <div>${formatShortDate(m.overallDeadlineISO)}</div>
                          <div class="text-muted" style="font-size: 0.74rem;">
                            ${
                              m.isPaid
                                ? `Paid (${m.overallElapsedDays}d)`
                                : m.isOverallOverdue
                                  ? `<span class="text-terracotta">${m.overallOverdueLabel} overdue</span>`
                                  : `${m.overallRemainingDays}d left`
                            }
                          </div>
                        </td>
                        <td data-label="Status"><span class="badge ${m.badgeClass}"><span class="badge-dot"></span>${escapeHtml(m.status)}</span></td>
                        <td data-label="Details">
                          <button type="button" class="btn btn-secondary btn-sm" data-open-track="${escapeHtml(inv.trackingId)}">View</button>
                        </td>
                      </tr>
                    `)
                      .join("")}
                  </tbody>
                </table>
              </div>`
        }
      </div>
    `;
    return;
  }

  const deskStats = WORKFLOW_CONFIG.DESKS.map((desk) => {
    const durations = [];
    let activeLoad = 0;

    all.forEach(({ inv, m }) => {
      if (!m.isPaid && Number(inv.currentDeskIndex) === desk.index) {
        activeLoad += 1;
        durations.push(m.deskHoldingDays);
      } else {
        const completed = (inv.stages || []).find((s) => s.deskIndex === desk.index && s.actualDays != null);
        if (completed) durations.push(Number(completed.actualDays));
      }
    });

    const avgDays = durations.length
      ? Number((durations.reduce((a, b) => a + b, 0) / durations.length).toFixed(1))
      : 0;

    return { desk, activeLoad, avgDays };
  });

  const maxAvgDays = Math.max(15, ...deskStats.map((d) => d.avgDays));
  const maxLoad = Math.max(1, ...deskStats.map((d) => d.activeLoad));

  root.innerHTML = `
    <div class="grid-4" style="margin-bottom: 1.25rem;">
      <div class="card stat-card">
        <span class="stat-label">Pending Payments</span>
        <span class="stat-value">${formatINR(pendingAmount)}</span>
        <span class="stat-meta">Across unpaid bills</span>
      </div>
      <div class="card stat-card">
        <span class="stat-label">Overdue Invoices</span>
        <span class="stat-value text-terracotta">${overdueCount}</span>
        <span class="stat-meta">Immediate attention</span>
      </div>
      <div class="card stat-card">
        <span class="stat-label">Avg. Processing</span>
        <span class="stat-value">${avgProcessing}d</span>
        <span class="stat-meta">vs. 45-day target</span>
      </div>
      <div class="card stat-card">
        <span class="stat-label">Total Invoices</span>
        <span class="stat-value">${totalCount}</span>
        <span class="stat-meta">Recorded in ledger</span>
      </div>
    </div>

    <div class="grid-2">
      <section class="card">
        <div class="card-header">
          <div>
            <h3>Desk Bottlenecks (Avg. Days)</h3>
            <p class="text-muted" style="font-size: 0.8rem; margin: 0;">Terracotta bars exceed prototype desk limits.</p>
          </div>
        </div>
        <div class="chart-bars">
          ${deskStats
            .map(({ desk, avgDays }) => {
              const pct = Math.min(100, Math.round((avgDays / maxAvgDays) * 100));
              const isOver = avgDays > desk.allowedDays;
              return `
              <div class="chart-row">
                <div>
                  <strong>D${desk.index}: ${escapeHtml(desk.name)}</strong>
                  <div class="text-muted" style="font-size: 0.72rem;">Limit ${desk.allowedDays}d</div>
                </div>
                <div class="chart-bar-bg">
                  <div class="chart-bar-fill ${isOver ? "chart-bar-fill--warn" : ""}" style="width: ${pct}%;"></div>
                </div>
                <div class="mono" style="text-align: right;">${avgDays}d</div>
              </div>
            `;
            })
            .join("")}
        </div>
      </section>

      <section class="card">
        <div class="card-header">
          <div>
            <h3>Active Officer Workload</h3>
            <p class="text-muted" style="font-size: 0.8rem; margin: 0;">Unpaid invoices currently held at each desk.</p>
          </div>
        </div>
        <div class="chart-bars">
          ${deskStats
            .map(({ desk, activeLoad }) => {
              const pct = Math.round((activeLoad / maxLoad) * 100);
              return `
              <div class="chart-row">
                <div>
                  <strong>${escapeHtml(desk.defaultOfficerName)}</strong>
                  <div class="text-muted" style="font-size: 0.72rem;">Desk ${desk.index}</div>
                </div>
                <div class="chart-bar-bg">
                  <div class="chart-bar-fill" style="width: ${pct}%;"></div>
                </div>
                <div class="mono" style="text-align: right;">${activeLoad} active</div>
              </div>
            `;
            })
            .join("")}
        </div>
      </section>
    </div>
  `;
}

function renderFilterBarHtml() {
  const statuses = ["ALL", "On Track", "At Risk", "Overdue", "Returned for Correction", "Paid"];
  return `
    <div class="filter-bar">
      <input
        type="search"
        id="dash-search-input"
        class="form-control"
        placeholder="Search Tracking ID, Invoice #, Department, or Officer..."
        value="${escapeHtml(AppState.searchQuery)}"
      />
      <select id="dash-status-filter" class="form-control" style="max-width: 210px;">
        ${statuses
          .map(
            (st) =>
              `<option value="${st}" ${AppState.statusFilter === st ? "selected" : ""}>${st === "ALL" ? "All Statuses" : st}</option>`
          )
          .join("")}
      </select>
    </div>
  `;
}

/* ============================================================================
   8. SIGNATURE FIVE-DESK TRACKING PAGE
   ============================================================================ */

function renderTrackingView() {
  const root = document.getElementById("track-root");
  const searchInput = document.getElementById("track-search-input");
  if (!root) return;

  if (searchInput) searchInput.value = AppState.trackedInvoiceId;

  const isPrivateFirebaseGuest = AppState.firebaseReady && !AppState.user;
  const searchPool = isPrivateFirebaseGuest
    ? AppState.publicSamples
    : AppState.invoices.length
      ? AppState.invoices
      : AppState.publicSamples;

  const inv = searchPool.find((i) => i.trackingId.toUpperCase() === AppState.trackedInvoiceId.toUpperCase());

  if (!inv) {
    root.innerHTML = `
      <div class="card empty-state">
        <h2>Invoice "${escapeHtml(AppState.trackedInvoiceId)}" Not Available</h2>
        <p class="text-muted">
          ${
            isPrivateFirebaseGuest
              ? "Private invoices require signing in. Sign in to view your authorized invoices, or inspect fictional sample <strong class='mono'>BT-2026-4705</strong>."
              : "Check the Tracking ID and try again, or try sample <strong class='mono'>BT-2026-4705</strong>."
          }
        </p>
        ${isPrivateFirebaseGuest ? `<button type="button" class="btn btn-primary btn-sm" data-route="login" style="margin-top: 0.75rem;">Sign In</button>` : ""}
      </div>
    `;
    return;
  }

  const m = evaluateInvoiceMetrics(inv);
  const fillClass =
    m.isOverallOverdue || m.isDeskOverdue
      ? "progress-fill--overdue"
      : m.isOverallAtRisk || m.isDeskAtRisk
        ? "progress-fill--risk"
        : "";

  const warningsHtml = m.warnings
    .map(
      (w) => `
      <div class="alert-box ${w.severity === "overdue" ? "alert-box--overdue" : ""}">
        <strong>${w.severity === "overdue" ? "Overdue:" : "Warning:"}</strong> ${escapeHtml(w.message)}
      </div>
    `
    )
    .join("");

  const timelineHtml = WORKFLOW_CONFIG.DESKS.map((desk) => {
    const stageRecord = (inv.stages || []).find((s) => s.deskIndex === desk.index);
    const isCompleted = m.isPaid || desk.index < inv.currentDeskIndex;
    const isActive = !m.isPaid && desk.index === inv.currentDeskIndex;
    const cls = isActive
      ? `is-active ${m.isDeskOverdue ? "is-overdue" : ""}`
      : isCompleted
        ? "is-completed"
        : "";

    const durationText = stageRecord
      ? stageRecord.departedAt
        ? `${stageRecord.actualDays}d actual / ${desk.allowedDays}d limit`
        : `${m.deskHoldingDays}d held / ${desk.allowedDays}d limit`
      : `Limit: ${desk.allowedDays}d`;

    return `
      <article class="timeline-step ${cls}" aria-current="${isActive ? "step" : "false"}">
        <div class="timeline-step__top">
          <span class="timeline-node">${isCompleted ? "&#10003;" : desk.index}</span>
          <span class="eyebrow">${isActive ? "Active" : isCompleted ? "Done" : "Next"}</span>
        </div>
        <div class="timeline-step__title">${escapeHtml(desk.name)}</div>
        <div class="timeline-step__meta">
          <div><strong>Officer:</strong> ${escapeHtml(stageRecord?.officerName || desk.defaultOfficerName)}</div>
          <div><strong>Arrived:</strong> ${stageRecord ? formatShortDate(stageRecord.arrivedAt) : "—"}</div>
          <div><strong>Departed:</strong> ${stageRecord?.departedAt ? formatShortDate(stageRecord.departedAt) : isActive ? "In progress" : "—"}</div>
          <div><strong>Duration:</strong> ${escapeHtml(durationText)}</div>
          ${stageRecord?.remarks ? `<div style="margin-top: 0.2rem; font-style: italic;">"${escapeHtml(stageRecord.remarks)}"</div>` : ""}
        </div>
      </article>
    `;
  }).join("");

  const historyHtml = [...(inv.history || [])]
    .reverse()
    .map(
      (h) => `
      <li class="activity-item">
        <div class="mono text-muted" style="font-size: 0.78rem;">${formatDateTime(h.timestamp)}</div>
        <div>
          <div><strong>${escapeHtml(h.action)}</strong> &middot; <span class="text-muted">${escapeHtml(h.deskName)}</span></div>
          <div style="font-size: 0.84rem;">${escapeHtml(h.actor)}</div>
          <div class="text-muted" style="font-size: 0.83rem; margin-top: 0.15rem;">${escapeHtml(h.remarks)}</div>
        </div>
      </li>
    `
    )
    .join("");

  root.innerHTML = `
    ${isPrivateFirebaseGuest ? `<div class="alert-box">Showing fictional sample data. Sign in to view private live invoices.</div>` : ""}
    ${warningsHtml}

    <section class="card" style="margin-bottom: 1.5rem;">
      <div class="card-header">
        <div>
          <span class="eyebrow">${escapeHtml(inv.department)}</span>
          <h1 style="font-size: clamp(1.55rem, 3vw, 2.25rem); margin-top: 0.3rem;">
            <span class="mono">${escapeHtml(inv.trackingId)}</span> &mdash; ${formatINR(inv.amount)}
          </h1>
          <div class="text-muted" style="font-size: 0.88rem;">
            ${escapeHtml(inv.businessName)} &middot; #${escapeHtml(inv.invoiceNumber)} &middot; PO ${escapeHtml(inv.poReference)}
          </div>
        </div>
        <span class="badge ${m.badgeClass}" style="font-size: 0.84rem; padding: 0.38rem 0.8rem;">
          <span class="badge-dot"></span>${escapeHtml(m.status)}
        </span>
      </div>

      <div class="grid-4" style="margin: 1.15rem 0;">
        <div class="card card-compact" style="background: var(--bg-page);">
          <span class="stat-label">Current Holder</span>
          <div style="font-weight: 700; margin-top: 0.25rem;">${escapeHtml(inv.currentOfficerName)}</div>
          <div class="text-muted" style="font-size: 0.78rem;">D${inv.currentDeskIndex}: ${escapeHtml(inv.currentDeskName)}</div>
        </div>
        <div class="card card-compact" style="background: var(--bg-page);">
          <span class="stat-label">Desk Holding</span>
          <div style="font-weight: 700; margin-top: 0.25rem;">${m.deskHoldingDays}d / ${m.deskAllowedDays}d</div>
          <div class="text-muted" style="font-size: 0.78rem;">Due ${formatShortDate(m.deskDeadlineISO)}</div>
        </div>
        <div class="card card-compact" style="background: var(--bg-page);">
          <span class="stat-label">Overall Deadline</span>
          <div style="font-weight: 700; margin-top: 0.25rem;">${formatShortDate(m.overallDeadlineISO)}</div>
          <div class="text-muted" style="font-size: 0.78rem;">Submitted ${formatShortDate(inv.submittedAt)}</div>
        </div>
        <div class="card card-compact" style="background: var(--bg-page);">
          <span class="stat-label">Remaining Time</span>
          <div style="font-weight: 700; margin-top: 0.25rem;" class="${m.isOverallOverdue ? "text-terracotta" : ""}">
            ${
              m.isPaid
                ? `Paid in ${m.overallElapsedDays}d`
                : m.isOverallOverdue
                  ? `${m.overallOverdueLabel} overdue`
                  : `${m.overallRemainingDays}d left`
            }
          </div>
          <div class="text-muted" style="font-size: 0.78rem;">${m.isPaid ? `Paid ${formatShortDate(inv.paidAt)}` : `${m.overallElapsedDays} of 45d elapsed`}</div>
        </div>
      </div>

      <div style="display: flex; justify-content: space-between; font-size: 0.78rem; margin-bottom: 0.35rem;">
        <span>45-Day Window</span>
        <span class="mono">${m.progressPercent}%</span>
      </div>
      <div class="progress-track">
        <div class="progress-fill ${fillClass}" style="width: ${m.progressPercent}%;"></div>
      </div>

      <h2 style="margin-top: 1.75rem; font-size: 1.15rem;">Five-Desk Timeline</h2>
      <div class="timeline">${timelineHtml}</div>
    </section>

    <section class="card">
      <h2 style="font-size: 1.15rem;">Activity History</h2>
      <p class="text-muted" style="font-size: 0.84rem; margin: 0 0 0.85rem;">
        Goods: ${escapeHtml(inv.goodsDescription)}
      </p>
      <ul class="activity-list">${historyHtml}</ul>
    </section>
  `;
}

/* ============================================================================
   9. NOTIFICATIONS, CUSTOM DEPARTMENT MODAL & OFFICER MODAL
   ============================================================================ */

function renderNotificationsUI() {
  const user = AppState.user;
  const badge = document.getElementById("notif-unread-badge");
  const listEl = document.getElementById("notif-list");
  if (!badge || !listEl || !user) return;

  const mine = AppState.notifications.filter((n) => n.recipientId === user.uid);
  const unread = mine.filter((n) => !n.read).length;

  badge.style.display = unread > 0 ? "inline-flex" : "none";
  badge.textContent = unread > 9 ? "9+" : String(unread);

  if (!mine.length) {
    listEl.innerHTML = `<div style="padding: 1.25rem; text-align: center;" class="text-muted">No notifications yet.</div>`;
    return;
  }

  listEl.innerHTML = mine
    .map(
      (n) => `
      <div class="notif-item ${n.read ? "" : "is-unread"}" data-notif-id="${escapeHtml(n.id)}" data-notif-invoice="${escapeHtml(n.invoiceId || "")}">
        <div style="display: flex; justify-content: space-between; gap: 0.5rem;">
          <strong style="font-size: 0.84rem;">${escapeHtml(n.title)}</strong>
          <span class="text-muted" style="font-size: 0.72rem;">${formatShortDate(n.createdAt)}</span>
        </div>
        <div class="text-muted" style="font-size: 0.79rem;">${escapeHtml(n.message)}</div>
      </div>
    `
    )
    .join("");
}

async function markNotificationRead(notifId) {
  if (AppState.mode === "demo") {
    const list = loadDemoNotifications().map((n) => (n.id === notifId ? { ...n, read: true } : n));
    saveDemoNotifications(list);
  } else if (fb) {
    await fb.fsMod.updateDoc(fb.fsMod.doc(fb.db, "notifications", notifId), { read: true });
  }
}

async function markAllNotificationsRead() {
  if (!AppState.user) return;
  if (AppState.mode === "demo") {
    const list = loadDemoNotifications().map((n) =>
      n.recipientId === AppState.user.uid ? { ...n, read: true } : n
    );
    saveDemoNotifications(list);
  } else if (fb) {
    const mine = AppState.notifications.filter((n) => !n.read);
    await Promise.all(
      mine.map((n) => fb.fsMod.updateDoc(fb.fsMod.doc(fb.db, "notifications", n.id), { read: true }))
    );
  }
}

function resetCustomDepartmentField() {
  const group = document.getElementById("custom-dept-group");
  const input = document.getElementById("inv-custom-department");
  if (group) group.style.display = "none";
  if (input) {
    input.value = "";
    input.required = false;
  }
}

function openSubmitModal() {
  const modal = document.getElementById("modal-submit-invoice");
  const deptSelect = document.getElementById("inv-department");
  deptSelect.innerHTML = DEPARTMENTS.map((d) => `<option value="${escapeHtml(d)}">${escapeHtml(d)}</option>`).join("");
  resetCustomDepartmentField();

  if (AppState.user) {
    document.getElementById("inv-vendor-name").value = AppState.user.name || "";
    document.getElementById("inv-business-name").value = AppState.user.businessName || "";
  }
  document.getElementById("submit-invoice-error").textContent = "";
  modal.classList.add("is-open");
}

function closeSubmitModal() {
  document.getElementById("modal-submit-invoice")?.classList.remove("is-open");
  document.getElementById("submit-invoice-form")?.reset();
  resetCustomDepartmentField();
}

function openOfficerActionModal(invoiceId, actionType) {
  const inv = AppState.invoices.find((i) => i.id === invoiceId);
  if (!inv) return;

  const modal = document.getElementById("modal-officer-action");
  document.getElementById("officer-action-invoice-id").value = invoiceId;
  document.getElementById("officer-action-type").value = actionType;
  document.getElementById("officer-action-remarks").value = "";
  document.getElementById("officer-action-error").textContent = "";

  const titles = {
    approve: `Forward to Desk ${inv.currentDeskIndex + 1}`,
    return: "Return for Correction",
    remark: "Add Remarks",
    pay: "Record Payment Completion"
  };

  const hints = {
    approve: "Optional verification notes. Stages cannot be skipped.",
    return: "Mandatory reason. Returning an invoice does not reset its 45-day deadline.",
    remark: "Recorded in the chronological activity log.",
    pay: "Stops the 45-day clock. Does not transfer real money."
  };

  document.getElementById("officer-modal-eyebrow").textContent = `DESK ${inv.currentDeskIndex} ACTION`;
  document.getElementById("officer-modal-title").textContent = titles[actionType] || "Process Invoice";
  document.getElementById("officer-remarks-hint").textContent = hints[actionType] || "";
  document.getElementById("officer-action-submit-btn").textContent =
    actionType === "pay" ? "Confirm Paid" : actionType === "return" ? "Return Invoice" : "Confirm";

  document.getElementById("officer-modal-summary").innerHTML = `
    <div style="display: flex; justify-content: space-between; gap: 0.75rem; flex-wrap: wrap;">
      <div>
        <strong class="mono">${escapeHtml(inv.trackingId)}</strong> &middot; ${escapeHtml(inv.businessName)}
      </div>
      <strong>${formatINR(inv.amount)}</strong>
    </div>
  `;

  modal.classList.add("is-open");
}

function closeSidebarMobile() {
  document.getElementById("app-sidebar")?.classList.remove("is-open");
  document.getElementById("sidebar-backdrop")?.classList.remove("is-visible");
}

/* ============================================================================
   10. BOOTSTRAP & GLOBAL EVENT HANDLERS
   ============================================================================ */

async function bootstrap() {
  initTheme();
  setupNavbarScrollHighlight();
  await initFirebaseIfConfigured();

  // Seed Invoice Connect demo conversation if not present
  loadConnectStore();

  if (AppState.firebaseReady && fb) {
    fb.authMod.onAuthStateChanged(fb.auth, async (firebaseUser) => {
      if (firebaseUser) {
        try {
          const snap = await fb.fsMod.getDoc(fb.fsMod.doc(fb.db, "users", firebaseUser.uid));
          if (snap.exists()) {
            AppState.mode = "firebase";
            AppState.user = { uid: firebaseUser.uid, ...snap.data() };
            if (AppState.user.preferences?.theme) {
              applyThemePreference(AppState.user.preferences.theme, true);
            }
            startDataListeners();
            renderCurrentView();
          }
        } catch (err) {
          console.error("Failed to restore user profile:", err);
        }
      }
    });
  } else {
    AppState.invoices = loadDemoInvoices();
    AppState.notifications = loadDemoNotifications();
    try {
      const savedDemoUser = localStorage.getItem(LS_DEMO_USER_KEY);
      if (savedDemoUser) {
        AppState.user = JSON.parse(savedDemoUser);
        runAutomaticDeadlineWarnings();
        renderNotificationsUI();
      }
    } catch {
      AppState.user = null;
    }
  }

  let isRegisterTab = false;

  document.addEventListener("click", async (e) => {
    const notifPanel = document.getElementById("notif-panel");
    if (
      notifPanel?.classList.contains("is-open") &&
      !e.target.closest("#notif-panel") &&
      !e.target.closest("#notif-toggle-btn")
    ) {
      notifPanel.classList.remove("is-open");
    }

    if (e.target.closest("[data-close-mobile-nav]")) {
      document.getElementById("landing-mobile-nav")?.classList.remove("is-open");
      document.getElementById("landing-menu-btn")?.setAttribute("aria-expanded", "false");
    }

    // FAQ Accordion
    const faqTrigger = e.target.closest(".faq-trigger");
    if (faqTrigger) {
      const item = faqTrigger.closest(".faq-item");
      const isOpen = item.classList.toggle("is-open");
      faqTrigger.setAttribute("aria-expanded", String(isOpen));
      return;
    }

    // Route navigation
    const routeBtn = e.target.closest("[data-route]");
    if (routeBtn) {
      e.preventDefault();
      navigateTo(routeBtn.dataset.route, { presetRole: routeBtn.dataset.presetRole || null });
      return;
    }

    // Hero sample switcher
    const sampleBtn = e.target.closest("[data-hero-sample]");
    if (sampleBtn) {
      AppState.heroSampleIndex = Number(sampleBtn.dataset.heroSample);
      renderHeroPreview();
      renderHomepageBottleneckGraph();
      return;
    }

    // Open invoice tracker
    const trackBtn = e.target.closest("[data-open-track]");
    if (trackBtn) {
      navigateTo("track", { trackingId: trackBtn.dataset.openTrack });
      return;
    }

    // Invoice Connect: Open chat from "Message Officer" / "Chat" button
    const msgBtn = e.target.closest("[data-message-officer]");
    if (msgBtn) {
      openInvoiceConnect(msgBtn.dataset.messageOfficer);
      return;
    }

    // Invoice Connect: Select conversation thread
    const threadBtn = e.target.closest("[data-connect-select]");
    if (threadBtn) {
      AppState.activeChatInvoiceId = threadBtn.dataset.connectSelect;
      AppState.mobileChatOpen = true;
      renderDashboard();
      scrollChatToLatest();
      return;
    }

    // Invoice Connect: Mobile back to thread list
    if (e.target.closest("#connect-mobile-back")) {
      AppState.mobileChatOpen = false;
      renderDashboard();
      return;
    }

    // Invoice Connect: Quick message chip populates input field
    const quickChip = e.target.closest("[data-quick-msg]");
    if (quickChip) {
      const input = document.getElementById("connect-message-input");
      if (input) {
        input.value = quickChip.dataset.quickMsg;
        input.focus();
      }
      return;
    }

    // Demo login
    const demoLoginBtn = e.target.closest("[data-demo-login]");
    if (demoLoginBtn) {
      signInDemoUser(demoLoginBtn.dataset.demoLogin);
      return;
    }

    // Sidebar tabs
    const dashTabBtn = e.target.closest("[data-dash-tab]");
    if (dashTabBtn) {
      const tab = dashTabBtn.dataset.dashTab;
      if (tab === "submit") {
        openSubmitModal();
      } else if (tab === "messages") {
        openInvoiceConnect(null);
      } else {
        AppState.dashboardTab = tab;
        AppState.isEditingProfile = false;
        renderDashboard();
      }
      closeSidebarMobile();
      return;
    }

    if (e.target.closest("#open-submit-modal-btn")) {
      openSubmitModal();
      return;
    }

    if (e.target.closest("#edit-profile-btn")) {
      AppState.isEditingProfile = true;
      renderDashboard();
      return;
    }
    if (e.target.closest("#cancel-profile-btn")) {
      AppState.isEditingProfile = false;
      renderDashboard();
      return;
    }

    const themeChoice = e.target.closest("[data-set-theme]");
    if (themeChoice) {
      const pref = themeChoice.dataset.setTheme;
      applyThemePreference(pref, true);
      await saveUserPreferences({ theme: pref });
      renderDashboard();
      return;
    }

    if (e.target.closest("#settings-reset-pw-btn")) {
      await handlePasswordReset(AppState.user?.email);
      return;
    }
    if (e.target.closest("#settings-signout-btn")) {
      await signOutCurrentUser();
      return;
    }

    const statusCard = e.target.closest("[data-admin-status-card]");
    if (statusCard) {
      const clickedStatus = statusCard.dataset.adminStatusCard;
      AppState.statusFilter = AppState.statusFilter === clickedStatus ? "ALL" : clickedStatus;
      renderDashboard();
      return;
    }
    if (e.target.closest("#admin-clear-filters-btn")) {
      AppState.searchQuery = "";
      AppState.statusFilter = "ALL";
      AppState.adminDeskFilter = "ALL";
      AppState.adminOfficerFilter = "ALL";
      renderDashboard();
      return;
    }

    const resubmitBtn = e.target.closest("[data-resubmit-invoice]");
    if (resubmitBtn) {
      try {
        await resubmitReturnedInvoice(resubmitBtn.dataset.resubmitInvoice);
      } catch (err) {
        showToast(err.message, "warn");
      }
      return;
    }

    const offBtn = e.target.closest("[data-officer-action]");
    if (offBtn) {
      openOfficerActionModal(offBtn.dataset.invoiceId, offBtn.dataset.officerAction);
      return;
    }

    const closeModalBtn = e.target.closest("[data-close-modal]");
    if (closeModalBtn) {
      const modalId = closeModalBtn.dataset.closeModal;
      if (modalId === "modal-submit-invoice") closeSubmitModal();
      else document.getElementById(modalId)?.classList.remove("is-open");
      return;
    }

    const notifItem = e.target.closest("[data-notif-id]");
    if (notifItem) {
      await markNotificationRead(notifItem.dataset.notifId);
      if (notifItem.dataset.notifInvoice) {
        navigateTo("track", { trackingId: notifItem.dataset.notifInvoice });
      }
      return;
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    if (document.getElementById("modal-submit-invoice")?.classList.contains("is-open")) {
      closeSubmitModal();
    }
    document.getElementById("modal-officer-action")?.classList.remove("is-open");
    document.getElementById("notif-panel")?.classList.remove("is-open");
    closeSidebarMobile();
  });

  document.addEventListener("input", (e) => {
    if (e.target.id === "dash-search-input") {
      AppState.searchQuery = e.target.value;
      renderDashboard();
      const input = document.getElementById("dash-search-input");
      if (input) {
        input.focus();
        input.setSelectionRange(input.value.length, input.value.length);
      }
      return;
    }

    if (e.target.id === "faq-search-input") {
      const q = e.target.value.trim().toLowerCase();
      let visibleCount = 0;
      document.querySelectorAll("#faq-list .faq-item").forEach((item) => {
        const text = item.textContent.toLowerCase();
        const match = !q || text.includes(q);
        item.style.display = match ? "" : "none";
        if (match) visibleCount += 1;
      });
      const emptyMsg = document.getElementById("faq-empty-msg");
      if (emptyMsg) emptyMsg.style.display = visibleCount === 0 ? "block" : "none";
    }
  });

  document.addEventListener("change", async (e) => {
    if (e.target.id === "dash-status-filter") {
      AppState.statusFilter = e.target.value;
      renderDashboard();
      return;
    }
    if (e.target.id === "admin-desk-filter") {
      AppState.adminDeskFilter = e.target.value;
      renderDashboard();
      return;
    }
    if (e.target.id === "admin-officer-filter") {
      AppState.adminOfficerFilter = e.target.value;
      renderDashboard();
      return;
    }
    if (e.target.id === "inv-department") {
      const isOther = e.target.value === "Other";
      const group = document.getElementById("custom-dept-group");
      const input = document.getElementById("inv-custom-department");
      if (group && input) {
        group.style.display = isOther ? "flex" : "none";
        input.required = isOther;
        if (!isOther) input.value = "";
        else input.focus();
      }
      return;
    }
    if (e.target.id === "pref-desk-updates") {
      await saveUserPreferences({ notifyDeskUpdates: e.target.checked });
      return;
    }
    if (e.target.id === "pref-payment-updates") {
      await saveUserPreferences({ notifyPayment: e.target.checked });
    }
  });

  // Delegated form submissions (Profile + Invoice Connect Composer)
  document.addEventListener("submit", async (e) => {
    if (e.target.id === "connect-composer-form") {
      e.preventDefault();
      const input = document.getElementById("connect-message-input");
      if (!input) return;
      handleSendConnectMessage(input.value);
      return;
    }

    if (e.target.id === "vendor-profile-form") {
      e.preventDefault();
      const errEl = document.getElementById("profile-error");
      if (errEl) errEl.textContent = "";
      try {
        await saveVendorProfileUpdates({
          name: document.getElementById("prof-name").value,
          businessName: document.getElementById("prof-business").value,
          phone: document.getElementById("prof-phone").value,
          address: document.getElementById("prof-address").value,
          gstin: document.getElementById("prof-gstin").value
        });
      } catch (err) {
        if (errEl) errEl.textContent = err.message;
      }
    }
  });

  document.getElementById("toggle-password-btn")?.addEventListener("click", () => {
    const pw = document.getElementById("auth-password");
    const btn = document.getElementById("toggle-password-btn");
    const showing = pw.type === "text";
    pw.type = showing ? "password" : "text";
    btn.textContent = showing ? "Show" : "Hide";
    btn.setAttribute("aria-pressed", String(!showing));
    btn.setAttribute("aria-label", showing ? "Show password" : "Hide password");
  });

  document.getElementById("forgot-password-btn")?.addEventListener("click", async () => {
    const email = document.getElementById("auth-email").value.trim();
    const errEl = document.getElementById("auth-error");
    const okEl = document.getElementById("auth-success");
    errEl.textContent = "";
    okEl.textContent = "";
    const sent = await handlePasswordReset(email);
    if (sent) okEl.textContent = `Password reset link sent to ${email}. Check your inbox.`;
  });

  document.getElementById("landing-menu-btn")?.addEventListener("click", () => {
    const drawer = document.getElementById("landing-mobile-nav");
    const open = drawer.classList.toggle("is-open");
    document.getElementById("landing-menu-btn").setAttribute("aria-expanded", String(open));
  });

  document.getElementById("open-sidebar-btn")?.addEventListener("click", () => {
    document.getElementById("app-sidebar").classList.add("is-open");
    document.getElementById("sidebar-backdrop").classList.add("is-visible");
  });
  document.getElementById("close-sidebar-btn")?.addEventListener("click", closeSidebarMobile);
  document.getElementById("sidebar-backdrop")?.addEventListener("click", closeSidebarMobile);

  document.getElementById("notif-toggle-btn")?.addEventListener("click", () => {
    document.getElementById("notif-panel").classList.toggle("is-open");
  });
  document.getElementById("notif-mark-all-btn")?.addEventListener("click", markAllNotificationsRead);

  document.getElementById("signout-btn")?.addEventListener("click", signOutCurrentUser);

  document.getElementById("track-back-btn")?.addEventListener("click", () => {
    navigateTo(AppState.user ? "dashboard" : "landing");
  });

  document.getElementById("tab-signin")?.addEventListener("click", () => {
    isRegisterTab = false;
    document.getElementById("tab-signin").classList.add("is-active");
    document.getElementById("tab-register").classList.remove("is-active");
    document.getElementById("register-only-fields").style.display = "none";
    document.getElementById("auth-password").setAttribute("autocomplete", "current-password");
    document.getElementById("auth-submit-btn").textContent = "Sign In";
    document.getElementById("auth-error").textContent = "";
    document.getElementById("auth-success").textContent = "";
  });

  document.getElementById("tab-register")?.addEventListener("click", () => {
    isRegisterTab = true;
    document.getElementById("tab-register").classList.add("is-active");
    document.getElementById("tab-signin").classList.remove("is-active");
    document.getElementById("register-only-fields").style.display = "block";
    document.getElementById("auth-password").setAttribute("autocomplete", "new-password");
    document.getElementById("auth-submit-btn").textContent = "Create Vendor Account";
    document.getElementById("auth-error").textContent = "";
    document.getElementById("auth-success").textContent = "";
  });

  document.getElementById("auth-form")?.addEventListener("submit", (e) => {
    e.preventDefault();
    handleFirebaseAuthSubmit(isRegisterTab);
  });

  document.getElementById("track-search-form")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const id = document.getElementById("track-search-input").value.trim();
    if (id) {
      AppState.trackedInvoiceId = id.toUpperCase();
      renderTrackingView();
    }
  });

  document.getElementById("submit-invoice-form")?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const errEl = document.getElementById("submit-invoice-error");
    errEl.textContent = "";

    const selectedDept = document.getElementById("inv-department").value;
    const customDept = document.getElementById("inv-custom-department").value.trim();
    const finalDepartment = selectedDept === "Other" ? customDept : selectedDept;

    const data = {
      vendorName: document.getElementById("inv-vendor-name").value,
      businessName: document.getElementById("inv-business-name").value,
      invoiceNumber: document.getElementById("inv-number").value,
      amount: document.getElementById("inv-amount").value,
      department: finalDepartment,
      poReference: document.getElementById("inv-po").value,
      goodsDescription: document.getElementById("inv-goods").value
    };

    if (selectedDept === "Other" && customDept.length < 2) {
      errEl.textContent = "Please enter a valid Department Name (at least 2 characters).";
      document.getElementById("inv-custom-department")?.focus();
      return;
    }

    if (
      !data.vendorName.trim() ||
      !data.businessName.trim() ||
      !data.invoiceNumber.trim() ||
      !data.department.trim() ||
      !data.poReference.trim() ||
      !data.goodsDescription.trim() ||
      Number(data.amount) <= 0
    ) {
      errEl.textContent = "Complete all required fields and enter a valid INR amount greater than 0.";
      return;
    }

    try {
      const created = await submitNewInvoice(data);
      closeSubmitModal();
      showToast(`Invoice ${created.trackingId} submitted to Desk 1.`);
    } catch (err) {
      errEl.textContent = err.message;
    }
  });

  document.getElementById("officer-action-form")?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const errEl = document.getElementById("officer-action-error");
    errEl.textContent = "";

    const invoiceId = document.getElementById("officer-action-invoice-id").value;
    const actionType = document.getElementById("officer-action-type").value;
    const remarks = document.getElementById("officer-action-remarks").value;

    try {
      await performOfficerAction({ invoiceId, actionType, remarks });
      document.getElementById("modal-officer-action").classList.remove("is-open");
      showToast(`Action recorded for ${invoiceId}.`);
    } catch (err) {
      errEl.textContent = err.message;
    }
  });

  renderCurrentView();
}

bootstrap();