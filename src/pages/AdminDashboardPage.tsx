import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  Layers,
  MessageSquareText,
  FileText,
  Image as ImageIcon,
  Globe,
  Settings,
  LogOut,
  ExternalLink,
  Plus,
  Pencil,
  Trash2,
  ArrowUp,
  ArrowDown,
  Download,
  Search,
  CheckCircle2,
  AlertCircle,
  Upload,
  X,
  ShieldCheck,
  Clock,
  Loader2,
} from "lucide-react";
import type {
  AdminOverviewStats,
  BannerItem,
  EnquiryItem,
  EnquiryStatus,
  SeoSettings,
  ServiceCategory,
  ServiceCategoryId,
  ServiceItem,
  SiteContent,
} from "../types";

type AdminTab =
  | "overview"
  | "services"
  | "enquiries"
  | "content"
  | "banners"
  | "seo"
  | "settings";

const INACTIVITY_LIMIT_MS = 15 * 60 * 1000; // 15 minutes
const WARNING_BEFORE_MS = 60 * 1000; // Show warning 60s before auto-logout

const ICON_OPTIONS = [
  "Store",
  "Factory",
  "UtensilsCrossed",
  "Briefcase",
  "Building2",
  "Receipt",
  "CreditCard",
  "Plane",
  "ScrollText",
  "ShieldCheck",
  "FileSignature",
  "FileCheck2",
  "Laptop",
  "Landmark",
  "Globe",
  "MapPinned",
  "Award",
  "MonitorCheck",
  "SearchCheck",
  "Layers",
  "Zap",
  "Building",
  "FileSpreadsheet",
  "Users",
  "ClipboardCheck",
  "Handshake",
  "FileEdit",
  "ScanLine",
  "Printer",
  "FileText",
  "MousePointerClick",
  "FolderCheck",
  "Sparkles",
];

function broadcastLiveSiteUpdate() {
  if (typeof BroadcastChannel !== "undefined") {
    const ch = new BroadcastChannel("csc_site_updates");
    ch.postMessage("updated");
    ch.close();
  }
}

export const AdminDashboardPage: React.FC = () => {
  const navigate = useNavigate();
  const [authChecking, setAuthChecking] = useState(true);
  const [adminEmail, setAdminEmail] = useState("");
  const [activeTab, setActiveTab] = useState<AdminTab>("overview");
  const [saving, setSaving] = useState(false);
  const [inactivityWarning, setInactivityWarning] = useState(false);
  const [toast, setToast] = useState<{ type: "success" | "error"; text: string } | null>(
    null
  );

  // Custom delete confirmation modal state
  const [confirmDelete, setConfirmDelete] = useState<{
    title: string;
    message: string;
    onConfirm: () => Promise<void>;
  } | null>(null);

  // Data state
  const [overview, setOverview] = useState<AdminOverviewStats | null>(null);
  const [categories, setCategories] = useState<ServiceCategory[]>([]);
  const [services, setServices] = useState<ServiceItem[]>([]);
  const [enquiries, setEnquiries] = useState<EnquiryItem[]>([]);
  const [siteContent, setSiteContent] = useState<SiteContent | null>(null);
  const [banners, setBanners] = useState<BannerItem[]>([]);
  const [seo, setSeo] = useState<SeoSettings | null>(null);

  // Service modal state
  const [editingService, setEditingService] = useState<Partial<ServiceItem> | null>(
    null
  );
  const [serviceFilterCat, setServiceFilterCat] = useState<string>("all");

  // Enquiry filter state
  const [enquirySearch, setEnquirySearch] = useState("");
  const [enquiryStatusFilter, setEnquiryStatusFilter] = useState<string>("all");

  // Password change state
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");

  const lastActivityRef = useRef<number>(Date.now());

  const notify = (type: "success" | "error", text: string) => {
    setToast({ type, text });
    setTimeout(() => setToast(null), 4500);
  };

  const handleLogout = useCallback(
    async (reason?: "inactive") => {
      try {
        await fetch("/api/auth/logout", { method: "POST" });
      } finally {
        navigate(reason === "inactive" ? "/admin/login?reason=inactive" : "/admin/login", {
          replace: true,
        });
      }
    },
    [navigate]
  );

  // Automatic logout after inactivity
  useEffect(() => {
    if (authChecking) return;

    const resetActivity = () => {
      lastActivityRef.current = Date.now();
      setInactivityWarning(false);
    };

    const events = ["mousemove", "keydown", "click", "scroll", "touchstart"];
    events.forEach((ev) => window.addEventListener(ev, resetActivity, { passive: true }));

    const timer = window.setInterval(() => {
      const elapsed = Date.now() - lastActivityRef.current;
      if (elapsed >= INACTIVITY_LIMIT_MS) {
        void handleLogout("inactive");
      } else if (elapsed >= INACTIVITY_LIMIT_MS - WARNING_BEFORE_MS) {
        setInactivityWarning(true);
      }
    }, 5000);

    return () => {
      events.forEach((ev) => window.removeEventListener(ev, resetActivity));
      window.clearInterval(timer);
    };
  }, [authChecking, handleLogout]);

  const loadAllAdminData = async () => {
    const [ovRes, srvRes, enqRes, cntRes] = await Promise.all([
      fetch("/api/admin/overview"),
      fetch("/api/admin/services"),
      fetch("/api/enquiries"),
      fetch("/api/admin/content"),
    ]);

    if (ovRes.ok) setOverview(await ovRes.json());
    if (srvRes.ok) {
      const sData = (await srvRes.json()) as {
        categories: ServiceCategory[];
        services: ServiceItem[];
      };
      setCategories(sData.categories);
      setServices(sData.services);
    }
    if (enqRes.ok) {
      const eData = (await enqRes.json()) as { enquiries: EnquiryItem[] };
      setEnquiries(eData.enquiries);
    }
    if (cntRes.ok) {
      const cData = (await cntRes.json()) as {
        siteContent: SiteContent;
        banners: BannerItem[];
        seo: SeoSettings;
      };
      setSiteContent(cData.siteContent);
      setBanners(cData.banners);
      setSeo(cData.seo);
    }
  };

  useEffect(() => {
    fetch("/api/auth/me")
      .then(async (res) => {
        if (!res.ok) {
          navigate("/admin/login", { replace: true });
          return;
        }
        const data = (await res.json()) as { email: string };
        setAdminEmail(data.email);
        await loadAllAdminData();
      })
      .catch(() => navigate("/admin/login", { replace: true }))
      .finally(() => setAuthChecking(false));
  }, [navigate]);

  const handleFileUpload = async (file: File): Promise<string | null> => {
    setSaving(true);
    try {
      const formData = new FormData();
      formData.append("file", file);
      const res = await fetch("/api/media", { method: "POST", body: formData });
      const data = (await res.json()) as { url?: string; error?: string };
      if (!res.ok || !data.url) {
        notify("error", data.error || "Upload failed");
        return null;
      }
      notify("success", "Image uploaded successfully.");
      return data.url;
    } finally {
      setSaving(false);
    }
  };

  // Service CRUD
  const handleSaveService = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingService) return;
    setSaving(true);
    try {
      const isNew = !editingService.id;
      const res = await fetch("/api/admin/services", {
        method: isNew ? "POST" : "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(editingService),
      });
      if (!res.ok) {
        const err = (await res.json()) as { error?: string };
        notify("error", err.error || "Failed to save service");
        return;
      }
      setEditingService(null);
      await loadAllAdminData();
      broadcastLiveSiteUpdate();
      notify("success", isNew ? "Service added & live on site!" : "Service updated & live on site!");
    } finally {
      setSaving(false);
    }
  };

  const handleToggleServiceActive = async (srv: ServiceItem) => {
    setSaving(true);
    try {
      const res = await fetch("/api/admin/services", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: srv.id, isActive: !srv.isActive }),
      });
      if (res.ok) {
        await loadAllAdminData();
        broadcastLiveSiteUpdate();
        notify("success", `Service ${!srv.isActive ? "activated" : "hidden"} on live site.`);
      }
    } finally {
      setSaving(false);
    }
  };

  const requestDeleteService = (srv: ServiceItem) => {
    setConfirmDelete({
      title: "Delete Service",
      message: `Are you sure you want to permanently delete "${srv.nameMr} (${srv.nameEn})"? This action cannot be undone.`,
      onConfirm: async () => {
        const res = await fetch(`/api/admin/services?id=${encodeURIComponent(srv.id)}`, {
          method: "DELETE",
        });
        if (res.ok) {
          await loadAllAdminData();
          broadcastLiveSiteUpdate();
          notify("success", "Service deleted.");
        } else {
          notify("error", "Failed to delete service.");
        }
      },
    });
  };

  const handleMoveService = async (index: number, direction: -1 | 1) => {
    const targetIdx = index + direction;
    if (targetIdx < 0 || targetIdx >= services.length) return;
    const copy = [...services];
    const [moved] = copy.splice(index, 1);
    copy.splice(targetIdx, 0, moved);
    const reorder = copy.map((s, idx) => ({ id: s.id, order: idx + 1 }));
    setSaving(true);
    try {
      const res = await fetch("/api/admin/services", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ reorder }),
      });
      if (res.ok) {
        await loadAllAdminData();
        broadcastLiveSiteUpdate();
      }
    } finally {
      setSaving(false);
    }
  };

  // Enquiries
  const filteredEnquiries = useMemo(() => {
    const q = enquirySearch.trim().toLowerCase();
    return enquiries
      .filter((e) =>
        enquiryStatusFilter === "all" ? true : e.status === enquiryStatusFilter
      )
      .filter((e) => {
        if (!q) return true;
        return (
          e.customerName.toLowerCase().includes(q) ||
          e.mobileNumber.toLowerCase().includes(q) ||
          e.serviceName.toLowerCase().includes(q) ||
          e.message.toLowerCase().includes(q)
        );
      });
  }, [enquiries, enquirySearch, enquiryStatusFilter]);

  const handleEnquiryStatus = async (id: string, status: EnquiryStatus) => {
    setSaving(true);
    try {
      const res = await fetch("/api/enquiries", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, status }),
      });
      if (res.ok) {
        await loadAllAdminData();
        notify("success", `Enquiry marked as ${status}.`);
      }
    } finally {
      setSaving(false);
    }
  };

  const requestDeleteEnquiry = (enq: EnquiryItem) => {
    setConfirmDelete({
      title: "Delete Customer Enquiry",
      message: `Are you sure you want to delete the enquiry from "${enq.customerName}" (${enq.mobileNumber})?`,
      onConfirm: async () => {
        const res = await fetch(`/api/enquiries?id=${encodeURIComponent(enq.id)}`, {
          method: "DELETE",
        });
        if (res.ok) {
          await loadAllAdminData();
          notify("success", "Enquiry deleted.");
        } else {
          notify("error", "Failed to delete enquiry.");
        }
      },
    });
  };

  const handleExportCsv = () => {
    const headers = ["ID", "Customer Name", "Mobile", "Service", "Message", "Status", "Date"];
    const rows = filteredEnquiries.map((e) => [
      e.id,
      `"${e.customerName.replace(/"/g, '""')}"`,
      `"${e.mobileNumber}"`,
      `"${e.serviceName.replace(/"/g, '""')}"`,
      `"${e.message.replace(/"/g, '""')}"`,
      e.status,
      e.createdAt,
    ]);
    const csv = [headers.join(","), ...rows.map((r) => r.join(","))].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `csc-enquiries-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  // Save content / banners / seo
  const handleSaveContent = async (payload: {
    siteContent?: SiteContent;
    banners?: BannerItem[];
    seo?: SeoSettings;
  }) => {
    setSaving(true);
    try {
      const res = await fetch("/api/admin/content", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (res.ok) {
        await loadAllAdminData();
        broadcastLiveSiteUpdate();
        notify("success", "Changes saved & reflected on live website!");
      } else {
        notify("error", "Failed to save changes.");
      }
    } finally {
      setSaving(false);
    }
  };

  const handleCancelContentEdits = async () => {
    setSaving(true);
    try {
      await loadAllAdminData();
      notify("success", "Unsaved edits discarded.");
    } finally {
      setSaving(false);
    }
  };

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await fetch("/api/admin/settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ currentPassword, newPassword }),
      });
      const data = (await res.json()) as { error?: string; message?: string };
      if (!res.ok) {
        notify("error", data.error || "Password update failed");
        return;
      }
      setCurrentPassword("");
      setNewPassword("");
      notify("success", data.message || "Owner password updated!");
    } finally {
      setSaving(false);
    }
  };

  if (authChecking) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-100">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-blue-200 border-t-[#1D63ED]" />
      </div>
    );
  }

  const TABS: Array<{ id: AdminTab; label: string; icon: React.FC<{ className?: string }> }> = [
    { id: "overview", label: "Overview", icon: LayoutDashboard },
    { id: "services", label: "Services", icon: Layers },
    { id: "enquiries", label: "Enquiries", icon: MessageSquareText },
    { id: "content", label: "Website Content", icon: FileText },
    { id: "banners", label: "Banners", icon: ImageIcon },
    { id: "seo", label: "SEO Settings", icon: Globe },
    { id: "settings", label: "Owner Security", icon: Settings },
  ];

  return (
    <div className="min-h-screen bg-slate-100">
      {/* Top Bar */}
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white px-4 py-3 shadow-sm sm:px-6">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#0B2545] text-amber-300">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <div>
              <h1 className="text-base font-extrabold text-[#0B2545] sm:text-lg">
                CSC CENTRE — Private Owner Dashboard
              </h1>
              <p className="text-xs text-slate-500">
                Owner: {adminEmail} • Auto-logout after 15m inactivity
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2.5">
            {saving && (
              <span className="inline-flex items-center gap-1.5 rounded-lg bg-blue-50 px-2.5 py-1.5 text-xs font-bold text-[#1D63ED]">
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
                <span>Saving...</span>
              </span>
            )}
            <Link
              to="/"
              target="_blank"
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-bold text-slate-700 hover:bg-slate-100"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">View Live Website</span>
            </Link>
            <button
              type="button"
              onClick={() => handleLogout()}
              className="inline-flex items-center gap-1.5 rounded-xl bg-red-50 px-3 py-2 text-xs font-bold text-red-700 hover:bg-red-100"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </header>

      {/* Inactivity Warning Banner */}
      {inactivityWarning && (
        <div className="border-b border-amber-300 bg-amber-50 px-4 py-2.5 text-center text-xs font-bold text-amber-900">
          <Clock className="mr-1.5 inline h-4 w-4 text-amber-600" />
          You have been inactive. You will be automatically logged out within 60 seconds for security. Move your mouse or click to stay signed in.
        </div>
      )}

      {/* Toast */}
      {toast && (
        <div
          className={`fixed right-5 bottom-5 z-50 flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-bold text-white shadow-xl ${
            toast.type === "success" ? "bg-emerald-600" : "bg-red-600"
          }`}
        >
          {toast.type === "success" ? (
            <CheckCircle2 className="h-4 w-4" />
          ) : (
            <AlertCircle className="h-4 w-4" />
          )}
          <span>{toast.text}</span>
        </div>
      )}

      <div className="mx-auto grid max-w-7xl gap-6 px-4 py-6 sm:px-6 lg:grid-cols-12">
        {/* Sidebar Navigation */}
        <aside className="lg:col-span-3">
          <nav className="flex flex-wrap gap-1.5 rounded-2xl border border-slate-200 bg-white p-2.5 shadow-sm lg:flex-col">
            {TABS.map((tab) => {
              const Icon = tab.icon;
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-left text-sm font-bold transition ${
                    active
                      ? "bg-[#0B2545] text-white shadow-sm"
                      : "text-slate-600 hover:bg-slate-50 hover:text-[#0B2545]"
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </nav>
        </aside>

        {/* Main Panel */}
        <main className="lg:col-span-9">
          {/* OVERVIEW TAB */}
          {activeTab === "overview" && overview && (
            <div className="space-y-6">
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {[
                  { label: "Total Enquiries", value: overview.totalEnquiries, color: "text-blue-600 bg-blue-50" },
                  { label: "New Enquiries", value: overview.newEnquiries, color: "text-orange-600 bg-orange-50" },
                  { label: "Total Services", value: overview.totalServices, color: "text-slate-700 bg-slate-100" },
                  { label: "Active Services", value: overview.activeServices, color: "text-emerald-600 bg-emerald-50" },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
                  >
                    <p className="text-xs font-bold uppercase text-slate-400">{stat.label}</p>
                    <p className={`mt-2 inline-block rounded-xl px-3 py-1 text-3xl font-black ${stat.color}`}>
                      {stat.value}
                    </p>
                  </div>
                ))}
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <div className="mb-4 flex items-center justify-between">
                  <h2 className="text-lg font-extrabold text-[#0B2545]">
                    Recently Received Enquiries
                  </h2>
                  <button
                    type="button"
                    onClick={() => setActiveTab("enquiries")}
                    className="text-xs font-bold text-[#1D63ED] hover:underline"
                  >
                    View All →
                  </button>
                </div>
                {overview.recentEnquiries.length === 0 ? (
                  <p className="text-sm text-slate-500">No enquiries received yet.</p>
                ) : (
                  <div className="divide-y divide-slate-100">
                    {overview.recentEnquiries.map((e) => (
                      <div key={e.id} className="flex flex-wrap items-center justify-between gap-2 py-3">
                        <div>
                          <div className="text-sm font-bold text-[#0B2545]">
                            {e.customerName} — {e.mobileNumber}
                          </div>
                          <div className="text-xs text-slate-500">{e.serviceName}</div>
                        </div>
                        <span
                          className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${
                            e.status === "New"
                              ? "bg-orange-100 text-orange-700"
                              : e.status === "Contacted"
                              ? "bg-blue-100 text-blue-700"
                              : "bg-emerald-100 text-emerald-700"
                          }`}
                        >
                          {e.status}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* SERVICES TAB */}
          {activeTab === "services" && (
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h2 className="text-lg font-extrabold text-[#0B2545]">
                    Service Management ({services.length})
                  </h2>
                  <p className="text-xs text-slate-500">
                    All saves reflect immediately on the live website without redeployment.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    setEditingService({
                      categoryId: "business",
                      nameEn: "",
                      nameMr: "",
                      descriptionMr: "",
                      descriptionEn: "",
                      documentsRequired: [],
                      iconName: "FileText",
                      whatsappMessage: "",
                      isActive: true,
                      isPopular: false,
                    })
                  }
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#1D63ED] px-4 py-2.5 text-xs font-bold text-white shadow hover:bg-blue-700"
                >
                  <Plus className="h-4 w-4" />
                  <span>Add New Service</span>
                </button>
              </div>

              <div className="mb-4 flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setServiceFilterCat("all")}
                  className={`rounded-lg px-3 py-1.5 text-xs font-bold ${
                    serviceFilterCat === "all"
                      ? "bg-[#0B2545] text-white"
                      : "bg-slate-100 text-slate-600"
                  }`}
                >
                  All
                </button>
                {categories.map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setServiceFilterCat(cat.id)}
                    className={`rounded-lg px-3 py-1.5 text-xs font-bold ${
                      serviceFilterCat === cat.id
                        ? "bg-[#1D63ED] text-white"
                        : "bg-slate-100 text-slate-600"
                    }`}
                  >
                    {cat.code}. {cat.nameEn}
                  </button>
                ))}
              </div>

              <div className="divide-y divide-slate-100">
                {services
                  .filter((s) =>
                    serviceFilterCat === "all" ? true : s.categoryId === serviceFilterCat
                  )
                  .map((srv, idx) => (
                    <div
                      key={srv.id}
                      className="flex flex-wrap items-center justify-between gap-3 py-3.5"
                    >
                      <div className="flex min-w-0 flex-1 items-center gap-3">
                        {srv.imageUrl && (
                          <img
                            src={srv.imageUrl}
                            alt={srv.nameEn}
                            className="h-11 w-16 shrink-0 rounded-lg object-cover ring-1 ring-slate-200"
                          />
                        )}
                        <div className="min-w-0">
                          <div className="flex items-center gap-2">
                            <span className="truncate text-sm font-extrabold text-[#0B2545]">
                              {srv.nameMr}
                            </span>
                            <span
                              className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                                srv.isActive
                                  ? "bg-emerald-100 text-emerald-700"
                                  : "bg-slate-200 text-slate-600"
                              }`}
                            >
                              {srv.isActive ? "Active" : "Hidden"}
                            </span>
                          </div>
                          <div className="truncate text-xs text-slate-500">
                            {srv.nameEn} • Category: {srv.categoryId}
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-1.5">
                        {serviceFilterCat === "all" && (
                          <>
                            <button
                              type="button"
                              onClick={() => handleMoveService(idx, -1)}
                              title="Move Up"
                              className="rounded-lg border border-slate-200 p-1.5 text-slate-500 hover:bg-slate-50"
                            >
                              <ArrowUp className="h-3.5 w-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={() => handleMoveService(idx, 1)}
                              title="Move Down"
                              className="rounded-lg border border-slate-200 p-1.5 text-slate-500 hover:bg-slate-50"
                            >
                              <ArrowDown className="h-3.5 w-3.5" />
                            </button>
                          </>
                        )}
                        <button
                          type="button"
                          onClick={() => handleToggleServiceActive(srv)}
                          className="rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-bold text-slate-600 hover:bg-slate-50"
                        >
                          {srv.isActive ? "Hide" : "Show"}
                        </button>
                        <button
                          type="button"
                          onClick={() => setEditingService(srv)}
                          className="rounded-lg border border-blue-200 bg-blue-50 p-1.5 text-[#1D63ED] hover:bg-blue-100"
                        >
                          <Pencil className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => requestDeleteService(srv)}
                          className="rounded-lg border border-red-200 bg-red-50 p-1.5 text-red-600 hover:bg-red-100"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
              </div>
            </div>
          )}

          {/* ENQUIRIES TAB */}
          {activeTab === "enquiries" && (
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                <h2 className="text-lg font-extrabold text-[#0B2545]">
                  Enquiry Management ({filteredEnquiries.length})
                </h2>
                <button
                  type="button"
                  onClick={handleExportCsv}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-bold text-white hover:bg-emerald-700"
                >
                  <Download className="h-4 w-4" />
                  <span>Export CSV</span>
                </button>
              </div>

              <div className="mb-5 flex flex-wrap gap-3">
                <div className="relative min-w-[200px] flex-1">
                  <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <input
                    type="text"
                    value={enquirySearch}
                    onChange={(e) => setEnquirySearch(e.target.value)}
                    placeholder="Search name, phone, service..."
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pr-3 pl-9 text-sm"
                  />
                </div>
                <select
                  value={enquiryStatusFilter}
                  onChange={(e) => setEnquiryStatusFilter(e.target.value)}
                  className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-semibold"
                >
                  <option value="all">All Statuses</option>
                  <option value="New">New</option>
                  <option value="Contacted">Contacted</option>
                  <option value="Completed">Completed</option>
                </select>
              </div>

              {filteredEnquiries.length === 0 ? (
                <p className="py-8 text-center text-sm text-slate-500">
                  No enquiries found.
                </p>
              ) : (
                <div className="space-y-3">
                  {filteredEnquiries.map((enq) => (
                    <div
                      key={enq.id}
                      className="rounded-2xl border border-slate-200 bg-slate-50/60 p-4"
                    >
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div>
                          <div className="text-sm font-extrabold text-[#0B2545]">
                            {enq.customerName}{" "}
                            <span className="font-semibold text-[#1D63ED]">
                              ({enq.mobileNumber})
                            </span>
                          </div>
                          <div className="mt-0.5 text-xs font-semibold text-[#0D9488]">
                            Service: {enq.serviceName}
                          </div>
                          {enq.message && (
                            <p className="mt-2 text-sm text-slate-700">{enq.message}</p>
                          )}
                          <div className="mt-2 text-[11px] text-slate-400">
                            {new Date(enq.createdAt).toLocaleString()}
                          </div>
                        </div>

                        <div className="flex items-center gap-2">
                          <select
                            value={enq.status}
                            onChange={(e) =>
                              handleEnquiryStatus(enq.id, e.target.value as EnquiryStatus)
                            }
                            className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-bold"
                          >
                            <option value="New">New</option>
                            <option value="Contacted">Contacted</option>
                            <option value="Completed">Completed</option>
                          </select>
                          <button
                            type="button"
                            onClick={() => requestDeleteEnquiry(enq)}
                            className="rounded-lg border border-red-200 bg-red-50 p-1.5 text-red-600 hover:bg-red-100"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* WEBSITE CONTENT TAB */}
          {activeTab === "content" && siteContent && (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                void handleSaveContent({ siteContent });
              }}
              className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
            >
              <h2 className="text-lg font-extrabold text-[#0B2545]">
                Website Content Management
              </h2>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-bold text-slate-600">
                    Business Name
                  </label>
                  <input
                    type="text"
                    value={siteContent.businessName}
                    onChange={(e) =>
                      setSiteContent({ ...siteContent, businessName: e.target.value })
                    }
                    className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold text-slate-600">
                    Marathi Name
                  </label>
                  <input
                    type="text"
                    value={siteContent.marathiName}
                    onChange={(e) =>
                      setSiteContent({ ...siteContent, marathiName: e.target.value })
                    }
                    className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1 block text-xs font-bold text-slate-600">
                  Logo Upload (Optional)
                </label>
                <div className="flex items-center gap-3">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={async (e) => {
                      const file = e.target.files?.[0];
                      if (!file) return;
                      const url = await handleFileUpload(file);
                      if (url) setSiteContent({ ...siteContent, logoUrl: url });
                    }}
                    className="text-xs"
                  />
                  {siteContent.logoUrl && (
                    <button
                      type="button"
                      onClick={() => setSiteContent({ ...siteContent, logoUrl: "" })}
                      className="text-xs font-bold text-red-600"
                    >
                      Reset Default Logo
                    </button>
                  )}
                </div>
              </div>

              <div>
                <label className="mb-1 block text-xs font-bold text-slate-600">
                  Hero Headline (Marathi)
                </label>
                <input
                  type="text"
                  value={siteContent.heroHeadlineMr}
                  onChange={(e) =>
                    setSiteContent({ ...siteContent, heroHeadlineMr: e.target.value })
                  }
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-bold text-slate-600">
                  Hero Supporting Headline (English)
                </label>
                <input
                  type="text"
                  value={siteContent.heroHeadlineEn}
                  onChange={(e) =>
                    setSiteContent({ ...siteContent, heroHeadlineEn: e.target.value })
                  }
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-bold text-slate-600">
                  Hero Description (Marathi)
                </label>
                <textarea
                  rows={2}
                  value={siteContent.heroDescriptionMr}
                  onChange={(e) =>
                    setSiteContent({ ...siteContent, heroDescriptionMr: e.target.value })
                  }
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-bold text-slate-600">
                  About Description (Marathi)
                </label>
                <textarea
                  rows={3}
                  value={siteContent.aboutDescriptionMr}
                  onChange={(e) =>
                    setSiteContent({ ...siteContent, aboutDescriptionMr: e.target.value })
                  }
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-bold text-slate-600">
                  About Description (English)
                </label>
                <textarea
                  rows={3}
                  value={siteContent.aboutDescriptionEn}
                  onChange={(e) =>
                    setSiteContent({ ...siteContent, aboutDescriptionEn: e.target.value })
                  }
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                <div>
                  <label className="mb-1 block text-xs font-bold text-slate-600">
                    Contact Number
                  </label>
                  <input
                    type="text"
                    value={siteContent.contactNumber}
                    onChange={(e) =>
                      setSiteContent({ ...siteContent, contactNumber: e.target.value })
                    }
                    className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold text-slate-600">
                    WhatsApp Number
                  </label>
                  <input
                    type="text"
                    value={siteContent.whatsappNumber}
                    onChange={(e) =>
                      setSiteContent({ ...siteContent, whatsappNumber: e.target.value })
                    }
                    className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold text-slate-600">
                    Email Address
                  </label>
                  <input
                    type="email"
                    value={siteContent.email}
                    onChange={(e) =>
                      setSiteContent({ ...siteContent, email: e.target.value })
                    }
                    className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1 block text-xs font-bold text-slate-600">
                  Business Address (Marathi)
                </label>
                <input
                  type="text"
                  value={siteContent.addressMr}
                  onChange={(e) =>
                    setSiteContent({ ...siteContent, addressMr: e.target.value })
                  }
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-bold text-slate-600">
                    Business Timings
                  </label>
                  <input
                    type="text"
                    value={siteContent.businessTimings}
                    onChange={(e) =>
                      setSiteContent({ ...siteContent, businessTimings: e.target.value })
                    }
                    className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold text-slate-600">
                    Footer Tagline
                  </label>
                  <input
                    type="text"
                    value={siteContent.footerTaglineMr}
                    onChange={(e) =>
                      setSiteContent({ ...siteContent, footerTaglineMr: e.target.value })
                    }
                    className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                  />
                </div>
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <button
                  type="submit"
                  disabled={saving}
                  className="rounded-xl bg-[#1D63ED] px-6 py-3 text-sm font-bold text-white shadow hover:bg-blue-700 disabled:opacity-60"
                >
                  {saving ? "Saving..." : "Save Website Content"}
                </button>
                <button
                  type="button"
                  onClick={handleCancelContentEdits}
                  disabled={saving}
                  className="rounded-xl border border-slate-200 bg-slate-50 px-5 py-3 text-sm font-bold text-slate-700 hover:bg-slate-100"
                >
                  Cancel Changes
                </button>
              </div>
            </form>
          )}

          {/* BANNERS TAB */}
          {activeTab === "banners" && (
            <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-extrabold text-[#0B2545]">
                  Banner Management
                </h2>
                <button
                  type="button"
                  onClick={() =>
                    setBanners([
                      ...banners,
                      {
                        id: `banner-${Date.now()}`,
                        titleMr: "नवीन सूचना / ऑफर",
                        titleEn: "New Announcement",
                        subtitleMr: "अधिक माहितीसाठी WhatsApp करा.",
                        ctaText: "WhatsApp वर विचारा",
                        ctaLink: "https://wa.me/919823889924",
                        isEnabled: true,
                        accentColor: "navy",
                      },
                    ])
                  }
                  className="inline-flex items-center gap-1 rounded-xl bg-[#1D63ED] px-3 py-2 text-xs font-bold text-white"
                >
                  <Plus className="h-4 w-4" /> Add Banner
                </button>
              </div>

              {banners.map((banner, idx) => (
                <div
                  key={banner.id}
                  className="space-y-3 rounded-2xl border border-slate-200 bg-slate-50 p-4"
                >
                  <div className="flex items-center justify-between">
                    <label className="flex items-center gap-2 text-sm font-bold">
                      <input
                        type="checkbox"
                        checked={banner.isEnabled}
                        onChange={(e) => {
                          const next = [...banners];
                          next[idx] = { ...banner, isEnabled: e.target.checked };
                          setBanners(next);
                        }}
                      />
                      <span>Enable Banner</span>
                    </label>
                    <button
                      type="button"
                      onClick={() =>
                        setConfirmDelete({
                          title: "Remove Banner",
                          message: "Are you sure you want to remove this banner?",
                          onConfirm: async () => {
                            const next = banners.filter((b) => b.id !== banner.id);
                            setBanners(next);
                            await handleSaveContent({ banners: next });
                          },
                        })
                      }
                      className="text-xs font-bold text-red-600"
                    >
                      Remove
                    </button>
                  </div>
                  <input
                    type="text"
                    value={banner.titleMr}
                    onChange={(e) => {
                      const next = [...banners];
                      next[idx] = { ...banner, titleMr: e.target.value };
                      setBanners(next);
                    }}
                    placeholder="Banner Headline (Marathi)"
                    className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm"
                  />
                  <input
                    type="text"
                    value={banner.subtitleMr}
                    onChange={(e) => {
                      const next = [...banners];
                      next[idx] = { ...banner, subtitleMr: e.target.value };
                      setBanners(next);
                    }}
                    placeholder="Banner Subtitle"
                    className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm"
                  />
                  <div className="grid gap-3 sm:grid-cols-2">
                    <input
                      type="text"
                      value={banner.ctaText}
                      onChange={(e) => {
                        const next = [...banners];
                        next[idx] = { ...banner, ctaText: e.target.value };
                        setBanners(next);
                      }}
                      placeholder="CTA Button Text"
                      className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm"
                    />
                    <input
                      type="text"
                      value={banner.ctaLink}
                      onChange={(e) => {
                        const next = [...banners];
                        next[idx] = { ...banner, ctaLink: e.target.value };
                        setBanners(next);
                      }}
                      placeholder="CTA Link"
                      className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm"
                    />
                  </div>
                </div>
              ))}

              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  disabled={saving}
                  onClick={() => handleSaveContent({ banners })}
                  className="rounded-xl bg-[#1D63ED] px-6 py-3 text-sm font-bold text-white shadow hover:bg-blue-700 disabled:opacity-60"
                >
                  {saving ? "Saving..." : "Save Banners"}
                </button>
                <button
                  type="button"
                  onClick={handleCancelContentEdits}
                  disabled={saving}
                  className="rounded-xl border border-slate-200 bg-slate-50 px-5 py-3 text-sm font-bold text-slate-700 hover:bg-slate-100"
                >
                  Cancel
                </button>
              </div>
            </div>
          )}

          {/* SEO TAB */}
          {activeTab === "seo" && seo && (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                void handleSaveContent({ seo });
              }}
              className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
            >
              <h2 className="text-lg font-extrabold text-[#0B2545]">
                SEO & Social Sharing Management
              </h2>
              <div>
                <label className="mb-1 block text-xs font-bold text-slate-600">
                  Website Title
                </label>
                <input
                  type="text"
                  value={seo.title}
                  onChange={(e) => setSeo({ ...seo, title: e.target.value })}
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-bold text-slate-600">
                  Meta Description
                </label>
                <textarea
                  rows={3}
                  value={seo.metaDescription}
                  onChange={(e) => setSeo({ ...seo, metaDescription: e.target.value })}
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-bold text-slate-600">
                  Keywords (comma separated)
                </label>
                <textarea
                  rows={3}
                  value={seo.keywords}
                  onChange={(e) => setSeo({ ...seo, keywords: e.target.value })}
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                />
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-bold text-slate-600">
                    Google Analytics 4 Measurement ID (Optional)
                  </label>
                  <input
                    type="text"
                    value={seo.gaMeasurementId || ""}
                    onChange={(e) =>
                      setSeo({ ...seo, gaMeasurementId: e.target.value })
                    }
                    placeholder="G-XXXXXXXXXX"
                    className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold text-slate-600">
                    Google Search Console Verification Code (Optional)
                  </label>
                  <input
                    type="text"
                    value={seo.googleSiteVerification || ""}
                    onChange={(e) =>
                      setSeo({ ...seo, googleSiteVerification: e.target.value })
                    }
                    placeholder="Verification meta content"
                    className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                  />
                </div>
              </div>
              <div className="flex flex-wrap gap-3">
                <button
                  type="submit"
                  disabled={saving}
                  className="rounded-xl bg-[#1D63ED] px-6 py-3 text-sm font-bold text-white shadow hover:bg-blue-700 disabled:opacity-60"
                >
                  {saving ? "Saving..." : "Save SEO Settings"}
                </button>
                <button
                  type="button"
                  onClick={handleCancelContentEdits}
                  disabled={saving}
                  className="rounded-xl border border-slate-200 bg-slate-50 px-5 py-3 text-sm font-bold text-slate-700 hover:bg-slate-100"
                >
                  Cancel
                </button>
              </div>
            </form>
          )}

          {/* OWNER SECURITY TAB */}
          {activeTab === "settings" && (
            <div className="space-y-6">
              <form
                onSubmit={handleChangePassword}
                className="max-w-lg space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <h2 className="text-lg font-extrabold text-[#0B2545]">
                  Change Owner Password
                </h2>
                <div>
                  <label className="mb-1 block text-xs font-bold text-slate-600">
                    Current Password
                  </label>
                  <input
                    type="password"
                    required
                    value={currentPassword}
                    onChange={(e) => setCurrentPassword(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold text-slate-600">
                    New Password (min 8 characters)
                  </label>
                  <input
                    type="password"
                    required
                    minLength={8}
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm"
                  />
                </div>
                <button
                  type="submit"
                  disabled={saving}
                  className="rounded-xl bg-[#0B2545] px-6 py-3 text-sm font-bold text-white hover:bg-slate-800 disabled:opacity-60"
                >
                  {saving ? "Updating..." : "Update Owner Password"}
                </button>
              </form>

              <div className="max-w-lg rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <h3 className="text-base font-extrabold text-[#0B2545]">
                  Single Owner Access & Security Status
                </h3>
                <ul className="mt-3 space-y-2 text-xs text-slate-600">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                    <span>Public registration & additional admin accounts are disabled.</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                    <span>Automatic logout enforced after 15 minutes of inactivity.</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                    <span>HttpOnly signed session cookies & server-side owner verification active.</span>
                  </li>
                </ul>
              </div>
            </div>
          )}
        </main>
      </div>

      {/* Add / Edit Service Modal */}
      {editingService && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm">
          <form
            onSubmit={handleSaveService}
            className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl bg-white p-6 shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setEditingService(null)}
              className="absolute top-4 right-4 rounded-full bg-slate-100 p-2 text-slate-500"
            >
              <X className="h-5 w-5" />
            </button>

            <h3 className="text-xl font-extrabold text-[#0B2545]">
              {editingService.id ? "Edit Service" : "Add New Service"}
            </h3>

            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-bold text-slate-600">
                  Category *
                </label>
                <select
                  value={editingService.categoryId || "business"}
                  onChange={(e) =>
                    setEditingService({
                      ...editingService,
                      categoryId: e.target.value as ServiceCategoryId,
                    })
                  }
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                >
                  {categories.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.code}. {c.nameEn}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-1 block text-xs font-bold text-slate-600">
                  Icon
                </label>
                <select
                  value={editingService.iconName || "FileText"}
                  onChange={(e) =>
                    setEditingService({ ...editingService, iconName: e.target.value })
                  }
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                >
                  {ICON_OPTIONS.map((ic) => (
                    <option key={ic} value={ic}>
                      {ic}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-1 block text-xs font-bold text-slate-600">
                  Service Name (Marathi) *
                </label>
                <input
                  type="text"
                  required
                  value={editingService.nameMr || ""}
                  onChange={(e) =>
                    setEditingService({ ...editingService, nameMr: e.target.value })
                  }
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-bold text-slate-600">
                  Service Name (English) *
                </label>
                <input
                  type="text"
                  required
                  value={editingService.nameEn || ""}
                  onChange={(e) =>
                    setEditingService({ ...editingService, nameEn: e.target.value })
                  }
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                />
              </div>
            </div>

            <div className="mt-4">
              <label className="mb-1 block text-xs font-bold text-slate-600">
                Description (Marathi)
              </label>
              <textarea
                rows={2}
                value={editingService.descriptionMr || ""}
                onChange={(e) =>
                  setEditingService({ ...editingService, descriptionMr: e.target.value })
                }
                className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
              />
            </div>

            <div className="mt-4">
              <label className="mb-1 block text-xs font-bold text-slate-600">
                Pre-filled WhatsApp Message
              </label>
              <textarea
                rows={2}
                value={editingService.whatsappMessage || ""}
                onChange={(e) =>
                  setEditingService({ ...editingService, whatsappMessage: e.target.value })
                }
                placeholder="नमस्कार, मला ... या सेवेसंबंधी अधिक माहिती जाणून घ्यायची आहे."
                className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
              />
            </div>

            <div className="mt-4">
              <label className="mb-1 block text-xs font-bold text-slate-600">
                Service Image / Icon Upload
              </label>
              <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-bold text-slate-700 hover:bg-slate-100">
                <Upload className="h-4 w-4" />
                <span>Choose Image</span>
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={async (e) => {
                    const file = e.target.files?.[0];
                    if (!file) return;
                    const url = await handleFileUpload(file);
                    if (url) setEditingService({ ...editingService, imageUrl: url });
                  }}
                />
              </label>
              {editingService.imageUrl && (
                <span className="ml-3 text-xs text-emerald-600">Image ready ✓</span>
              )}
            </div>

            <div className="mt-4 flex items-center gap-6">
              <label className="flex items-center gap-2 text-sm font-bold">
                <input
                  type="checkbox"
                  checked={editingService.isActive ?? true}
                  onChange={(e) =>
                    setEditingService({ ...editingService, isActive: e.target.checked })
                  }
                />
                <span>Active (Visible on site)</span>
              </label>
              <label className="flex items-center gap-2 text-sm font-bold">
                <input
                  type="checkbox"
                  checked={Boolean(editingService.isPopular)}
                  onChange={(e) =>
                    setEditingService({ ...editingService, isPopular: e.target.checked })
                  }
                />
                <span>Popular Badge</span>
              </label>
            </div>

            <div className="mt-6 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setEditingService(null)}
                className="rounded-xl border border-slate-200 px-4 py-2.5 text-xs font-bold text-slate-600"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={saving}
                className="rounded-xl bg-[#1D63ED] px-5 py-2.5 text-xs font-bold text-white disabled:opacity-60"
              >
                {saving ? "Saving..." : "Save Service"}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Custom Delete Confirmation Modal */}
      {confirmDelete && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-3xl bg-white p-6 shadow-2xl">
            <h3 className="text-lg font-extrabold text-[#0B2545]">
              {confirmDelete.title}
            </h3>
            <p className="mt-2 text-sm text-slate-600">{confirmDelete.message}</p>
            <div className="mt-6 flex justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setConfirmDelete(null)}
                className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={saving}
                onClick={async () => {
                  setSaving(true);
                  try {
                    await confirmDelete.onConfirm();
                  } finally {
                    setSaving(false);
                    setConfirmDelete(null);
                  }
                }}
                className="rounded-xl bg-red-600 px-4 py-2 text-xs font-bold text-white hover:bg-red-700 disabled:opacity-60"
              >
                {saving ? "Deleting..." : "Confirm Delete"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
