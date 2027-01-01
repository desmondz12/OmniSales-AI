"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Bell,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Home,
  Link2,
  LogOut,
  Menu,
  MoreHorizontal,
  PanelLeftClose,
  PanelLeftOpen,
  Plus,
  Search,
  ShieldCheck,
  Sparkles,
  Sun,
  Users,
  X,
} from "lucide-react";
import { KairoziLogo } from "@/components/shared/kairozi-logo";
import { ADMIN_URL } from "@/lib/constants";
import { cn } from "@/lib/utils";

export interface DashboardUser {
  email: string;
  displayName: string;
  businessName: string;
  isAdmin: boolean;
}

const PRIMARY_NAV = [
  { label: "Home", href: "/dashboard", icon: Home },
  { label: "Your Crew", href: "/dashboard/crew", icon: Users },
  { label: "Business Memory", href: "/dashboard/memory", icon: BookOpen },
  { label: "Connect Accounts", href: "/dashboard/connect", icon: Link2 },
  { label: "Approvals", href: "/dashboard/approvals", icon: CheckCircle2 },
] as const;

const MEMORY_SUB_NAV = [
  { label: "Knowledge", href: "/dashboard/memory" },
  { label: "Brand Kit", href: "/dashboard/memory/brand-kit" },
  { label: "Business Profile", href: "/dashboard/memory/profile" },
] as const;

const ACTIVE_AUTOMATIONS = [
  {
    id: "auto-wa",
    title: "Watti · WhatsApp 24/7 Replies",
    agent: "watti",
    status: "active" as const,
  },
  {
    id: "auto-ig",
    title: "Isla · Weekly IG Carousels",
    agent: "isla",
    status: "active" as const,
  },
  {
    id: "auto-dan",
    title: "Dan · 7 AM Morning Brief",
    agent: "dan",
    status: "active" as const,
  },
];

const RECENT_CONVERSATIONS = [
  {
    id: "conv-1",
    title: "Morning Brief overview",
    agent: "dan",
  },
  {
    id: "conv-2",
    title: "WhatsApp price reply rules",
    agent: "watti",
  },
  {
    id: "conv-3",
    title: "Weekly Instagram offer carousel",
    agent: "isla",
  },
  {
    id: "conv-4",
    title: "TikTok product launch hook",
    agent: "tikka",
  },
  {
    id: "conv-5",
    title: "LinkedIn founder update",
    agent: "lynn",
  },
];

export function DashboardShell({
  user,
  children,
}: {
  user: DashboardUser;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();

  const [collapsed, setCollapsed] = React.useState(false);
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const [workspaceOpen, setWorkspaceOpen] = React.useState(false);
  const [notifOpen, setNotifOpen] = React.useState(false);
  const [memoryOpen, setMemoryOpen] = React.useState(() =>
    pathname.startsWith("/dashboard/memory") || pathname.startsWith("/memory")
  );
  const [autoOpen, setAutoOpen] = React.useState(true);
  const [recentOpen, setRecentOpen] = React.useState(true);
  const [searchQuery, setSearchQuery] = React.useState("");
  const [signingOut, setSigningOut] = React.useState(false);

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const filteredAutomations = ACTIVE_AUTOMATIONS.filter((item) =>
    item.title.toLowerCase().includes(normalizedQuery)
  );
  const filteredConversations = RECENT_CONVERSATIONS.filter((item) =>
    item.title.toLowerCase().includes(normalizedQuery)
  );

  const initial = (user.businessName || user.displayName || "K")
    .charAt(0)
    .toUpperCase();

  const handleSignOut = async () => {
    setSigningOut(true);
    try {
      await fetch("/api/auth/logout", { method: "POST" });
    } catch {
      // Redirect to login regardless.
    }
    router.replace("/login");
    router.refresh();
  };

  const isRouteActive = (href: string) => {
    if (href === "/dashboard") {
      return pathname === "/dashboard" || pathname === "/";
    }
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const renderSidebarBody = (isMobileDrawer = false) => {
    const isNarrow = !isMobileDrawer && collapsed;

    return (
      <div className="flex h-full flex-col bg-white">
        {/* Top Header: Workspace Switcher + Notifications */}
        <div
          className={cn(
            "relative flex h-14 shrink-0 items-center border-b border-slate-100 px-3",
            isNarrow ? "justify-center" : "justify-between gap-2"
          )}
        >
          {!isNarrow ? (
            <button
              type="button"
              onClick={() => {
                setWorkspaceOpen((v) => !v);
                setNotifOpen(false);
              }}
              className="flex min-w-0 flex-1 items-center gap-2.5 rounded-xl px-1.5 py-1.5 text-left transition-colors hover:bg-[#F8FAFC] cursor-pointer"
            >
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#0F172A] text-xs font-bold text-white">
                {initial}
              </span>
              <span className="truncate text-sm font-semibold text-[#0F172A]">
                {user.businessName}
              </span>
              <ChevronDown
                className={cn(
                  "h-3.5 w-3.5 shrink-0 text-slate-400 transition-transform",
                  workspaceOpen && "rotate-180"
                )}
              />
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setCollapsed(false)}
              title={user.businessName}
              className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#0F172A] text-xs font-bold text-white cursor-pointer"
            >
              {initial}
            </button>
          )}

          {!isNarrow && (
            <div className="flex items-center gap-1 shrink-0">
              <button
                type="button"
                onClick={() => {
                  setNotifOpen((v) => !v);
                  setWorkspaceOpen(false);
                }}
                aria-label="Notifications"
                className="relative flex h-8 w-8 items-center justify-center rounded-lg text-slate-500 transition-colors hover:bg-[#F8FAFC] hover:text-[#0F172A] cursor-pointer"
              >
                <Bell className="h-4 w-4" />
                <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-[#10B981] ring-2 ring-white" />
              </button>
              {isMobileDrawer && (
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close navigation"
                  className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-500 hover:bg-[#F8FAFC] cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>
          )}

          {/* Workspace Switcher Dropdown */}
          {workspaceOpen && !isNarrow && (
            <div className="absolute left-3 right-3 top-[58px] z-40 rounded-2xl border border-slate-200 bg-white p-2 shadow-[0_18px_45px_rgba(15,23,42,0.12)]">
              <div className="flex items-center gap-2.5 rounded-xl bg-[#F8FAFC] px-2.5 py-2">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#0F172A] text-xs font-bold text-white">
                  {initial}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-xs font-semibold text-[#0F172A]">
                    {user.businessName}
                  </p>
                  <p className="truncate text-[11px] text-slate-500">
                    Active workspace
                  </p>
                </div>
                <span className="h-2 w-2 rounded-full bg-[#10B981]" />
              </div>
              <div className="mt-1.5 border-t border-slate-100 pt-1.5">
                <div className="flex items-center justify-between rounded-xl px-2.5 py-2 text-xs text-slate-500">
                  <span className="inline-flex items-center gap-1.5 font-medium">
                    <Plus className="h-3.5 w-3.5" />
                    Add workspace
                  </span>
                  <span className="rounded-full bg-[#0071E3]/10 px-2 py-0.5 text-[10px] font-semibold text-[#0071E3]">
                    Soon
                  </span>
                </div>
              </div>
            </div>
          )}

          {/* Notifications Popover */}
          {notifOpen && !isNarrow && (
            <div className="absolute left-3 right-3 top-[58px] z-40 rounded-2xl border border-slate-200 bg-white p-3 shadow-[0_18px_45px_rgba(15,23,42,0.12)]">
              <div className="flex items-center justify-between pb-2 border-b border-slate-100">
                <span className="text-xs font-semibold text-[#0F172A]">
                  Notifications
                </span>
                <span className="text-[10px] font-semibold text-[#10B981]">
                  Live
                </span>
              </div>
              <div className="mt-2.5 space-y-2.5">
                <div className="flex items-start gap-2.5 rounded-xl bg-[#F8FAFC] p-2.5">
                  <Sun className="mt-0.5 h-4 w-4 shrink-0 text-[#F5B841]" />
                  <div>
                    <p className="text-xs font-semibold text-[#0F172A]">
                      Dan&apos;s 7 AM Brief ready
                    </p>
                    <p className="mt-0.5 text-[11px] text-slate-500">
                      Connect your accounts to start receiving live daily summaries.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Scrollable Navigation Body */}
        <div className="flex-1 overflow-y-auto px-2.5 py-3">
          {/* Primary Nav Links */}
          <nav className="space-y-0.5">
            {PRIMARY_NAV.map((item) => {
              const Icon = item.icon;
              const active = isRouteActive(item.href);

              if (item.href === "/dashboard/memory" && !isNarrow) {
                return (
                  <div key={item.href}>
                    <div className="flex items-center">
                      <Link
                        href={item.href}
                        onClick={() => {
                          setMemoryOpen(true);
                          if (isMobileDrawer) setMobileOpen(false);
                        }}
                        className={cn(
                          "flex flex-1 items-center gap-2.5 rounded-xl px-3 py-2 text-sm font-medium transition-colors",
                          active
                            ? "bg-[#EEF4FB] text-[#0071E3] font-semibold"
                            : "text-slate-600 hover:bg-[#F8FAFC] hover:text-[#0F172A]"
                        )}
                      >
                        <Icon
                          className={cn(
                            "h-4 w-4 shrink-0",
                            active ? "text-[#0071E3]" : "text-slate-400"
                          )}
                        />
                        <span className="truncate">{item.label}</span>
                      </Link>
                      <button
                        type="button"
                        onClick={() => setMemoryOpen((v) => !v)}
                        aria-label="Toggle Business Memory menu"
                        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-slate-400 hover:bg-[#F8FAFC] hover:text-[#0F172A] cursor-pointer"
                      >
                        <ChevronDown
                          className={cn(
                            "h-3.5 w-3.5 transition-transform duration-200",
                            memoryOpen && "rotate-180"
                          )}
                        />
                      </button>
                    </div>

                    {memoryOpen && (
                      <div className="mt-0.5 ml-4 border-l border-slate-200/80 pl-3 space-y-0.5">
                        {MEMORY_SUB_NAV.map((sub) => {
                          const subActive =
                            sub.href === "/dashboard/memory"
                              ? pathname === "/dashboard/memory" ||
                                pathname === "/memory"
                              : pathname === sub.href ||
                                pathname === sub.href.replace("/dashboard", "");
                          return (
                            <Link
                              key={sub.href}
                              href={sub.href}
                              onClick={() =>
                                isMobileDrawer && setMobileOpen(false)
                              }
                              className={cn(
                                "block rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors",
                                subActive
                                  ? "bg-[#EEF4FB] text-[#0071E3] font-semibold"
                                  : "text-slate-500 hover:bg-[#F8FAFC] hover:text-[#0F172A]"
                              )}
                            >
                              {sub.label}
                            </Link>
                          );
                        })}
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  title={isNarrow ? item.label : undefined}
                  onClick={() => isMobileDrawer && setMobileOpen(false)}
                  className={cn(
                    "flex items-center rounded-xl text-sm font-medium transition-colors",
                    isNarrow
                      ? "h-10 w-10 mx-auto justify-center"
                      : "gap-2.5 px-3 py-2",
                    active
                      ? "bg-[#EEF4FB] text-[#0071E3] font-semibold"
                      : "text-slate-600 hover:bg-[#F8FAFC] hover:text-[#0F172A]"
                  )}
                >
                  <Icon
                    className={cn(
                      "h-4 w-4 shrink-0",
                      active ? "text-[#0071E3]" : "text-slate-400"
                    )}
                  />
                  {!isNarrow && <span className="truncate">{item.label}</span>}
                </Link>
              );
            })}

            {user.isAdmin && (
              <a
                href={ADMIN_URL}
                title={isNarrow ? "Admin Portal" : undefined}
                className={cn(
                  "flex items-center rounded-xl text-sm font-medium text-slate-600 transition-colors hover:bg-[#0F172A]/5 hover:text-[#0F172A]",
                  isNarrow
                    ? "h-10 w-10 mx-auto justify-center"
                    : "gap-2.5 px-3 py-2"
                )}
              >
                <ShieldCheck className="h-4 w-4 shrink-0 text-[#0F172A]" />
                {!isNarrow && <span className="truncate">Admin Portal</span>}
              </a>
            )}
          </nav>

          {/* Search Input */}
          {!isNarrow && (
            <div className="mt-4 px-0.5">
              <div className="relative">
                <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search..."
                  className="h-9 w-full rounded-xl border border-slate-200/80 bg-[#F8FAFC] pl-8 pr-3 text-xs text-[#0F172A] placeholder:text-slate-400 outline-none transition-colors focus:border-[#0071E3] focus:bg-white"
                />
              </div>
            </div>
          )}

          {/* Active Automations Group */}
          {!isNarrow && (
            <div className="mt-5">
              <button
                type="button"
                onClick={() => setAutoOpen((v) => !v)}
                className="flex w-full items-center justify-between px-2 py-1 text-[11px] font-semibold uppercase tracking-wider text-slate-400 hover:text-slate-600 cursor-pointer"
              >
                <span>Active Automations</span>
                {autoOpen ? (
                  <ChevronDown className="h-3.5 w-3.5" />
                ) : (
                  <ChevronRight className="h-3.5 w-3.5" />
                )}
              </button>
              {autoOpen && (
                <div className="mt-1 space-y-0.5">
                  {filteredAutomations.length > 0 ? (
                    filteredAutomations.map((auto) => (
                      <Link
                        key={auto.id}
                        href={`/dashboard?agent=${auto.agent}`}
                        onClick={() => isMobileDrawer && setMobileOpen(false)}
                        className="group flex items-center justify-between gap-2 rounded-xl px-2.5 py-1.5 text-xs text-slate-600 transition-colors hover:bg-[#F8FAFC] hover:text-[#0F172A]"
                      >
                        <span className="truncate">{auto.title}</span>
                        <span className="h-2 w-2 shrink-0 rounded-full bg-[#10B981]" />
                      </Link>
                    ))
                  ) : (
                    <p className="px-2.5 py-1.5 text-xs text-slate-400">
                      No matching automations
                    </p>
                  )}
                </div>
              )}
            </div>
          )}

          {/* Recent Conversations Group */}
          {!isNarrow && (
            <div className="mt-5">
              <button
                type="button"
                onClick={() => setRecentOpen((v) => !v)}
                className="flex w-full items-center justify-between px-2 py-1 text-[11px] font-semibold uppercase tracking-wider text-slate-400 hover:text-slate-600 cursor-pointer"
              >
                <span>Recent Conversations</span>
                {recentOpen ? (
                  <ChevronDown className="h-3.5 w-3.5" />
                ) : (
                  <ChevronRight className="h-3.5 w-3.5" />
                )}
              </button>
              {recentOpen && (
                <div className="mt-1 space-y-0.5">
                  {filteredConversations.length > 0 ? (
                    filteredConversations.map((conv) => (
                      <Link
                        key={conv.id}
                        href={`/dashboard?agent=${conv.agent}`}
                        onClick={() => isMobileDrawer && setMobileOpen(false)}
                        className="group flex items-center justify-between gap-2 rounded-xl px-2.5 py-1.5 text-xs text-slate-600 transition-colors hover:bg-[#F8FAFC] hover:text-[#0F172A]"
                      >
                        <span className="truncate">{conv.title}</span>
                        <MoreHorizontal className="h-3.5 w-3.5 shrink-0 text-slate-400 opacity-0 transition-opacity group-hover:opacity-100" />
                      </Link>
                    ))
                  ) : (
                    <p className="px-2.5 py-1.5 text-xs text-slate-400">
                      No matching chats
                    </p>
                  )}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Bottom Promo Card */}
        {!isNarrow && (
          <div className="px-2.5 pb-2.5">
            <div className="rounded-2xl border border-[#0071E3]/15 bg-gradient-to-br from-[#EEF4FB] to-white p-3">
              <div className="flex items-center gap-2">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#0071E3]/10 text-[#0071E3]">
                  <Sparkles className="h-3.5 w-3.5" />
                </span>
                <div className="min-w-0">
                  <p className="truncate text-xs font-semibold text-[#0F172A]">
                    Dan&apos;s 7 AM Brief · Ready
                  </p>
                  <p className="truncate text-[11px] text-slate-500">
                    All 7 Kairozi agents online
                  </p>
                </div>
              </div>
              <Link
                href="/dashboard/crew"
                onClick={() => isMobileDrawer && setMobileOpen(false)}
                className="mt-2.5 inline-flex h-8 w-full items-center justify-center rounded-full bg-[#0F172A] text-xs font-semibold text-white transition-colors hover:bg-[#1E293B]"
              >
                View Crew
              </Link>
            </div>
          </div>
        )}

        {/* Footer Row: Profile + Sign Out + Collapse */}
        <div
          className={cn(
            "flex shrink-0 items-center border-t border-slate-100 px-2.5 py-2.5",
            isNarrow ? "flex-col gap-2" : "justify-between gap-2"
          )}
        >
          <div
            className={cn(
              "flex items-center gap-2 min-w-0",
              isNarrow && "justify-center"
            )}
          >
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#0071E3] text-xs font-bold text-white">
              {user.displayName.charAt(0).toUpperCase()}
            </span>
            {!isNarrow && (
              <div className="min-w-0">
                <p className="truncate text-xs font-semibold text-[#0F172A]">
                  {user.displayName}
                </p>
                <p className="truncate text-[10px] text-slate-500">
                  {user.email}
                </p>
              </div>
            )}
          </div>

          <div
            className={cn(
              "flex items-center gap-1 shrink-0",
              isNarrow && "flex-col"
            )}
          >
            <button
              type="button"
              onClick={handleSignOut}
              disabled={signingOut}
              title="Sign out"
              aria-label="Sign out"
              className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 transition-colors hover:bg-red-50 hover:text-red-600 disabled:opacity-50 cursor-pointer"
            >
              <LogOut className="h-4 w-4" />
            </button>
            {!isMobileDrawer && (
              <button
                type="button"
                onClick={() => setCollapsed((v) => !v)}
                title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
                aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
                className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 transition-colors hover:bg-[#F8FAFC] hover:text-[#0F172A] cursor-pointer"
              >
                {collapsed ? (
                  <PanelLeftOpen className="h-4 w-4" />
                ) : (
                  <PanelLeftClose className="h-4 w-4" />
                )}
              </button>
            )}
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A] flex">
      {/* Desktop Sidebar */}
      <aside
        className={cn(
          "hidden lg:block sticky top-0 h-screen shrink-0 border-r border-slate-200/80 bg-white transition-[width] duration-200",
          collapsed ? "w-[70px]" : "w-[252px]"
        )}
      >
        {renderSidebarBody(false)}
      </aside>

      {/* Mobile Drawer Overlay */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-[#0F172A]/40 backdrop-blur-[1px]"
            onClick={() => setMobileOpen(false)}
            aria-hidden="true"
          />
          <aside className="relative z-10 h-full w-[280px] max-w-[85vw] border-r border-slate-200 bg-white shadow-2xl">
            {renderSidebarBody(true)}
          </aside>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Mobile Top Bar */}
        <header className="sticky top-0 z-30 flex h-14 items-center justify-between border-b border-slate-200/80 bg-white/95 px-4 backdrop-blur-md lg:hidden">
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Open navigation"
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white text-[#0F172A] cursor-pointer"
          >
            <Menu className="h-4 w-4" />
          </button>

          <Link href="/dashboard" aria-label="Kairozi Dashboard">
            <KairoziLogo variant="full" size="sm" />
          </Link>

          <Link
            href="/dashboard/approvals"
            aria-label="Morning Brief and Approvals"
            className="relative flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600"
          >
            <Bell className="h-4 w-4" />
            <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-[#10B981] ring-2 ring-white" />
          </Link>
        </header>

        <main className="flex-1 min-w-0">{children}</main>
      </div>
    </div>
  );
}
