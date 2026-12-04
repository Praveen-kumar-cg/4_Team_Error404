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