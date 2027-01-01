"use client";

import * as React from "react";
import Link from "next/link";
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  ChevronDown,
  ExternalLink,
  FileSpreadsheet,
  FileText,
  Folder,
  Globe,
  Image as ImageIcon,
  LayoutGrid,
  List,
  Loader2,
  Lock,
  Palette,
  Plus,
  Search,
  Sparkles,
  Trash2,
  Upload,
  X,
} from "lucide-react";
import {
  DAILY_QUESTIONS_POOL,
  type BusinessMemoryData,
  type KnowledgeItem,
  type KnowledgeItemType,
} from "@/lib/workspace/types";
import { cn } from "@/lib/utils";

type FilterKind = "all" | KnowledgeItemType;

const FILTER_TABS: Array<{ id: FilterKind; label: string }> = [
  { id: "all", label: "All" },
  { id: "document", label: "Document" },
  { id: "image", label: "Image" },
  { id: "pdf", label: "PDF" },
  { id: "sheet", label: "Sheet" },
  { id: "url", label: "URL" },
  { id: "folder", label: "Folder" },
];

function formatBytes(bytes: number): string {
  if (!bytes || bytes <= 0) return "";
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function ItemTypeIcon({ type }: { type: KnowledgeItemType }) {
  switch (type) {
    case "image":
      return <ImageIcon className="h-4 w-4 text-[#0071E3]" />;
    case "pdf":
      return <FileText className="h-4 w-4 text-rose-600" />;
    case "sheet":
      return <FileSpreadsheet className="h-4 w-4 text-[#10B981]" />;
    case "url":
      return <Globe className="h-4 w-4 text-[#0071E3]" />;
    case "folder":
      return <Folder className="h-4 w-4 text-[#F5B841]" />;
    default:
      return <FileText className="h-4 w-4 text-slate-600" />;
  }
}

export function KnowledgeClient({
  initialMemory,
  initialCompletion,
}: {
  initialMemory: BusinessMemoryData;
  initialCompletion: number;
}) {
  const [memory, setMemory] = React.useState<BusinessMemoryData>(initialMemory);
  const [completion, setCompletion] = React.useState(initialCompletion);
  const [viewMode, setViewMode] = React.useState<"grid" | "list">("grid");
  const [filter, setFilter] = React.useState<FilterKind>("all");
  const [search, setSearch] = React.useState("");
  const [addMenuOpen, setAddMenuOpen] = React.useState(false);

  // Modals
  const [ownerModalOpen, setOwnerModalOpen] = React.useState(false);
  const [ownerNote, setOwnerNote] = React.useState("");
  const [savingOwnerNote, setSavingOwnerNote] = React.useState(false);

  const [docModalOpen, setDocModalOpen] = React.useState(false);
  const [docTitle, setDocTitle] = React.useState("");
  const [docContent, setDocContent] = React.useState("");

  const [linkModalOpen, setLinkModalOpen] = React.useState(false);
  const [linkUrl, setLinkUrl] = React.useState("");
  const [linkTitle, setLinkTitle] = React.useState("");

  const [folderModalOpen, setFolderModalOpen] = React.useState(false);
  const [folderTitle, setFolderTitle] = React.useState("");

  const [busyAction, setBusyAction] = React.useState(false);
  const [toast, setToast] = React.useState<string | null>(null);

  // Daily question state
  const answeredIds = new Set(memory.dailyAnswers.map((a) => a.questionId));
  const unanswered = DAILY_QUESTIONS_POOL.filter((q) => !answeredIds.has(q.id));
  const [skippedIds, setSkippedIds] = React.useState<string[]>([]);
  const activeQuestion =
    unanswered.find((q) => !skippedIds.includes(q.id)) || unanswered[0] || null;
  const [dqAnswer, setDqAnswer] = React.useState("");
  const [savingDq, setSavingDq] = React.useState(false);

  const fileInputRef = React.useRef<HTMLInputElement>(null);

  const notify = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast(null), 3200);
  };

  const filteredItems = memory.items.filter((item) => {
    const matchesType = filter === "all" || item.itemType === filter;
    const q = search.trim().toLowerCase();
    const matchesSearch =
      !q ||
      item.title.toLowerCase().includes(q) ||
      item.contentText.toLowerCase().includes(q);
    return matchesType && matchesSearch;
  });

  const handleSaveOwnerNote = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!ownerNote.trim()) return;
    setSavingOwnerNote(true);
    try {
      const resp = await fetch("/api/memory", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ownerMemoryNote: ownerNote.trim() }),
      });
      const json = await resp.json();
      if (resp.ok && json.memory) {
        setMemory(json.memory);
        setCompletion(json.completion ?? completion);
        setOwnerNote("");
        notify("Dan saved your note to Owner Memory.");
      }
    } finally {
      setSavingOwnerNote(false);
    }
  };

  const handleRemoveOwnerBullet = async (
    bucket: "currentFocus" | "preferences" | "promoRules",
    idx: number
  ) => {
    const updated = {
      ...memory.ownerMemory,
      [bucket]: memory.ownerMemory[bucket].filter((_, i) => i !== idx),
    };
    const resp = await fetch("/api/memory", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ownerMemory: updated }),
    });
    const json = await resp.json();
    if (resp.ok && json.memory) {
      setMemory(json.memory);
    }
  };

  const handleSaveDailyQuestion = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeQuestion || !dqAnswer.trim()) return;
    setSavingDq(true);
    try {
      const resp = await fetch("/api/memory", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          dailyAnswer: {
            questionId: activeQuestion.id,
            question: activeQuestion.question,
            answer: dqAnswer.trim(),
          },
        }),
      });
      const json = await resp.json();
      if (resp.ok && json.memory) {
        setMemory(json.memory);
        setCompletion(json.completion ?? completion);
        setDqAnswer("");
        notify("Answer saved and shared with all 7 agents.");
      }
    } finally {
      setSavingDq(false);
    }
  };

  const handleCreateItem = async (payload: {
    itemType: KnowledgeItemType;
    title: string;
    contentText?: string;
    fileUrl?: string;
  }) => {
    setBusyAction(true);
    try {
      const resp = await fetch("/api/memory/items", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const json = await resp.json();
      if (resp.ok && Array.isArray(json.items)) {
        setMemory((prev) => ({ ...prev, items: json.items }));
        notify(`Added "${json.item?.title || payload.title}" to Knowledge.`);
        return true;
      }
      return false;
    } finally {
      setBusyAction(false);
    }
  };

  const handleUploadFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setBusyAction(true);
    setAddMenuOpen(false);
    try {
      const fd = new FormData();
      fd.append("file", file);
      fd.append("purpose", "knowledge");
      const resp = await fetch("/api/memory/upload", {
        method: "POST",
        body: fd,
      });
      const json = await resp.json();
      if (resp.ok && Array.isArray(json.items)) {
        setMemory((prev) => ({ ...prev, items: json.items }));
        notify(`Uploaded "${file.name}" to Business Memory.`);
      } else {
        notify(json.error || "Upload failed.");
      }
    } finally {
      setBusyAction(false);
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  };

  const handleDeleteItem = async (item: KnowledgeItem) => {
    const resp = await fetch(
      `/api/memory/items?id=${encodeURIComponent(item.id)}`,
      { method: "DELETE" }
    );
    const json = await resp.json();
    if (resp.ok && Array.isArray(json.items)) {
      setMemory((prev) => ({ ...prev, items: json.items }));
      notify(`Removed "${item.title}".`);
    }
  };

  const totalOwnerNotes =
    memory.ownerMemory.currentFocus.length +
    memory.ownerMemory.preferences.length +
    memory.ownerMemory.promoRules.length;

  return (
    <div className="mx-auto w-full max-w-[1120px] px-4 sm:px-8 py-6 sm:py-8 pb-28">
      {/* Hidden file input for real uploads */}
      <input
        ref={fileInputRef}
        type="file"
        onChange={handleUploadFile}
        accept=".pdf,.png,.jpg,.jpeg,.webp,.txt,.md,.csv,.xlsx,.doc,.docx"
        className="hidden"
      />

      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[#0F172A]">
            Knowledge
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Tell Dan once. Every file, price, and rule here powers all 7 Kairozi agents.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <div className="inline-flex items-center rounded-xl border border-slate-200 bg-white p-0.5">
            <button
              type="button"
              onClick={() => setViewMode("grid")}
              aria-label="Grid view"
              className={cn(
                "flex h-8 w-8 items-center justify-center rounded-lg transition-colors cursor-pointer",
                viewMode === "grid"
                  ? "bg-[#EEF4FB] text-[#0071E3]"
                  : "text-slate-400 hover:text-[#0F172A]"
              )}
            >
              <LayoutGrid className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => setViewMode("list")}
              aria-label="List view"
              className={cn(
                "flex h-8 w-8 items-center justify-center rounded-lg transition-colors cursor-pointer",
                viewMode === "list"
                  ? "bg-[#EEF4FB] text-[#0071E3]"
                  : "text-slate-400 hover:text-[#0F172A]"
              )}
            >
              <List className="h-4 w-4" />
            </button>
          </div>

          <div className="relative">
            <button
              type="button"
              disabled={busyAction}
              onClick={() => setAddMenuOpen((v) => !v)}
              className="inline-flex h-10 items-center gap-1.5 rounded-full bg-[#0071E3] px-4 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-[#0062C4] disabled:opacity-60 cursor-pointer"
            >
              {busyAction ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
              ) : (
                <Plus className="h-4 w-4" />
              )}
              <span>Add</span>
              <ChevronDown className="h-3.5 w-3.5 opacity-80" />
            </button>

            {addMenuOpen && (
              <div className="absolute right-0 top-12 z-30 w-52 rounded-2xl border border-slate-200 bg-white p-1.5 shadow-[0_20px_50px_rgba(15,23,42,0.14)]">
                <button
                  type="button"
                  onClick={() => {
                    setAddMenuOpen(false);
                    setDocModalOpen(true);
                  }}
                  className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-left text-xs font-medium text-[#0F172A] hover:bg-[#F8FAFC] cursor-pointer"
                >
                  <FileText className="h-4 w-4 text-[#0071E3]" />
                  <span>Write Document</span>
                </button>
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-left text-xs font-medium text-[#0F172A] hover:bg-[#F8FAFC] cursor-pointer"
                >
                  <Upload className="h-4 w-4 text-[#10B981]" />
                  <span>Upload File / PDF / Image</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setAddMenuOpen(false);
                    setLinkModalOpen(true);
                  }}
                  className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-left text-xs font-medium text-[#0F172A] hover:bg-[#F8FAFC] cursor-pointer"
                >
                  <Globe className="h-4 w-4 text-[#0071E3]" />
                  <span>Add Website / Social Link</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setAddMenuOpen(false);
                    setFolderModalOpen(true);
                  }}
                  className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-left text-xs font-medium text-[#0F172A] hover:bg-[#F8FAFC] cursor-pointer"
                >
                  <Folder className="h-4 w-4 text-[#F5B841]" />
                  <span>New Folder</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Top 3 Sintra-Inspired Summary Cards */}
      <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Card 1: Business Profile */}
        <Link
          href="/dashboard/memory/profile"
          className="group flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-5 shadow-[0_4px_18px_rgba(15,23,42,0.03)] transition-all hover:border-[#0071E3]/40 hover:-translate-y-0.5"
        >
          <div className="flex items-start justify-between gap-2">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EEF4FB] text-[#0071E3]">
              <Building2 className="h-5 w-5" />
            </span>
            <span className="rounded-full bg-[#10B981]/15 px-2.5 py-0.5 text-[11px] font-bold text-[#047857]">
              {completion}% ready
            </span>
          </div>
          <div className="mt-4">
            <h2 className="font-display text-base font-semibold text-[#0F172A] group-hover:text-[#0071E3]">
              Business Profile
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              {memory.profile.catalog.length > 0
                ? `${memory.profile.catalog.length} products in XAF · ${memory.profile.deliveryZones.length} delivery zones`
                : "Add your products, XAF prices, delivery zones, and MoMo info."}
            </p>
          </div>
          <div className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#0071E3]">
            <span>{completion < 50 ? "Set up profile" : "Edit profile"}</span>
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
          </div>
        </Link>

        {/* Card 2: Brand Kit */}
        <Link
          href="/dashboard/memory/brand-kit"
          className="group flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-5 shadow-[0_4px_18px_rgba(15,23,42,0.03)] transition-all hover:border-[#0071E3]/40 hover:-translate-y-0.5"
        >
          <div className="flex items-start justify-between gap-2">
            {memory.brandKit.logoUrl ? (
              <img
                src={memory.brandKit.logoUrl}
                alt="Brand logo"
                className="h-10 w-10 rounded-xl border border-slate-200 object-contain bg-white p-1"
              />
            ) : (
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EEF4FB] text-[#0071E3]">
                <Palette className="h-5 w-5" />
              </span>
            )}
            <div className="flex items-center gap-1">
              {memory.brandKit.colors.slice(0, 4).map((hex) => (
                <span
                  key={hex}
                  className="h-4 w-4 rounded-full border border-black/10"
                  style={{ backgroundColor: hex }}
                />
              ))}
            </div>
          </div>
          <div className="mt-4">
            <h2 className="font-display text-base font-semibold text-[#0F172A] group-hover:text-[#0071E3]">
              Brand Kit
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              {memory.brandKit.voiceGuide
                ? "Logo, colors, and brand voice saved for your crew."
                : "Upload your logo, colors, and EN/FR brand voice."}
            </p>
          </div>
          <div className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#0071E3]">
            <span>Open Brand Kit</span>
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
          </div>
        </Link>

        {/* Card 3: Owner Memory (Private) */}
        <button
          type="button"
          onClick={() => setOwnerModalOpen(true)}
          className="group flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-5 text-left shadow-[0_4px_18px_rgba(15,23,42,0.03)] transition-all hover:border-[#0071E3]/40 hover:-translate-y-0.5 cursor-pointer"
        >
          <div className="flex items-start justify-between gap-2">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FEF3C7] text-[#B45309]">
              <Lock className="h-5 w-5" />
            </span>
            <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[10px] font-semibold text-slate-600">
              Only you see this
            </span>
          </div>
          <div className="mt-4">
            <h2 className="font-display text-base font-semibold text-[#0F172A] group-hover:text-[#0071E3]">
              Owner Memory
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              {totalOwnerNotes > 0
                ? `${totalOwnerNotes} saved focus items, preferences, and promo rules.`
                : "Save private preferences, weekly focus, and promo guardrails for Dan."}
            </p>
          </div>
          <div className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#0071E3]">
            <span>Manage notes</span>
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
          </div>
        </button>
      </div>

      {/* Daily Question Card (Sintra Brain AI inspired) */}
      {activeQuestion && (
        <div className="mt-6 rounded-2xl border border-[#0071E3]/20 bg-gradient-to-r from-[#EEF4FB]/70 via-white to-white p-5 shadow-2xs">
          <div className="flex items-start gap-3">
            <img
              src="/agents/dan.png"
              alt="Dan"
              className="h-10 w-10 shrink-0 rounded-full border border-[#F5B841]/40 object-cover object-[center_20%]"
            />
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-[#0071E3]">
                  <Sparkles className="h-3 w-3" />
                  Daily Question from Dan ({memory.dailyAnswers.length}/
                  {DAILY_QUESTIONS_POOL.length} answered)
                </span>
                <button
                  type="button"
                  onClick={() =>
                    setSkippedIds((prev) => [...prev, activeQuestion.id])
                  }
                  className="text-xs font-medium text-slate-400 hover:text-slate-600 cursor-pointer"
                >
                  Skip
                </button>
              </div>
              <p className="mt-1 font-display text-sm sm:text-base font-semibold text-[#0F172A]">
                {activeQuestion.question}
              </p>
              <form
                onSubmit={handleSaveDailyQuestion}
                className="mt-3 flex flex-col sm:flex-row gap-2"
              >
                <input
                  type="text"
                  value={dqAnswer}
                  onChange={(e) => setDqAnswer(e.target.value)}
                  placeholder={activeQuestion.placeholder}
                  className="h-10 flex-1 rounded-xl border border-slate-200 bg-white px-3.5 text-sm text-[#0F172A] placeholder:text-slate-400 outline-none focus:border-[#0071E3]"
                />
                <button
                  type="submit"
                  disabled={savingDq || !dqAnswer.trim()}
                  className="inline-flex h-10 shrink-0 items-center justify-center rounded-xl bg-[#0F172A] px-5 text-xs font-semibold text-white hover:bg-[#1E293B] disabled:opacity-50 cursor-pointer"
                >
                  {savingDq ? "Saving..." : "Answer & Save"}
                </button>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* Business Files & Assets Library */}
      <div className="mt-8">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-display text-base font-semibold text-[#0F172A]">
            Your Business Files ({filteredItems.length})
          </h2>
        </div>

        {filteredItems.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-slate-300 bg-white px-6 py-14 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#EEF4FB] text-[#0071E3]">
              <Upload className="h-5 w-5" />
            </div>
            <h3 className="mt-4 font-display text-base font-semibold text-[#0F172A]">
              No knowledge items here yet
            </h3>
            <p className="mx-auto mt-1.5 max-w-md text-xs sm:text-sm text-slate-500">
              Upload price lists, product photos, FAQs, or your website link so Watti, Isla, and the rest of your crew never guess.
            </p>
            <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5">
              <button
                type="button"
                onClick={() => setDocModalOpen(true)}
                className="inline-flex h-9 items-center gap-1.5 rounded-full bg-[#0071E3] px-4 text-xs font-semibold text-white hover:bg-[#0062C4] cursor-pointer"
              >
                <FileText className="h-3.5 w-3.5" />
                Write Document
              </button>
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="inline-flex h-9 items-center gap-1.5 rounded-full border border-slate-200 bg-white px-4 text-xs font-semibold text-[#0F172A] hover:bg-[#F8FAFC] cursor-pointer"
              >
                <Upload className="h-3.5 w-3.5" />
                Upload File
              </button>
              <button
                type="button"
                onClick={() => setLinkModalOpen(true)}
                className="inline-flex h-9 items-center gap-1.5 rounded-full border border-slate-200 bg-white px-4 text-xs font-semibold text-[#0F172A] hover:bg-[#F8FAFC] cursor-pointer"
              >
                <Globe className="h-3.5 w-3.5" />
                Add Link
              </button>
            </div>
          </div>
        ) : viewMode === "grid" ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredItems.map((item) => (
              <div
                key={item.id}
                className="group flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-4 shadow-2xs transition-all hover:border-[#0071E3]/35"
              >
                <div>
                  {item.itemType === "image" && item.fileUrl ? (
                    <div className="mb-3 h-36 w-full overflow-hidden rounded-xl bg-[#F8FAFC] border border-slate-100">
                      <img
                        src={item.fileUrl}
                        alt={item.title}
                        className="h-full w-full object-cover"
                      />
                    </div>
                  ) : null}
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2 min-w-0">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#F8FAFC] border border-slate-100">
                        <ItemTypeIcon type={item.itemType} />
                      </span>
                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold text-[#0F172A]">
                          {item.title}
                        </p>
                        <p className="text-[11px] uppercase tracking-wider text-slate-400">
                          {item.itemType}
                          {item.fileSizeBytes
                            ? ` · ${formatBytes(item.fileSizeBytes)}`
                            : ""}
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleDeleteItem(item)}
                      aria-label={`Delete ${item.title}`}
                      className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-slate-300 transition-colors hover:bg-red-50 hover:text-red-600 cursor-pointer"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  {item.contentText && (
                    <p className="mt-2.5 line-clamp-3 text-xs text-slate-500 leading-relaxed">
                      {item.contentText}
                    </p>
                  )}
                </div>

                {item.fileUrl && (
                  <a
                    href={item.fileUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[#0071E3] hover:underline"
                  >
                    <span>Open file</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                )}
              </div>
            ))}
          </div>
        ) : (
          <div className="divide-y divide-slate-100 rounded-2xl border border-slate-200/90 bg-white overflow-hidden">
            {filteredItems.map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between gap-3 px-4 py-3 hover:bg-[#F8FAFC]"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <ItemTypeIcon type={item.itemType} />
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium text-[#0F172A]">
                      {item.title}
                    </p>
                    <p className="truncate text-xs text-slate-400">
                      {item.itemType.toUpperCase()}
                      {item.fileSizeBytes
                        ? ` · ${formatBytes(item.fileSizeBytes)}`
                        : ""}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  {item.fileUrl && (
                    <a
                      href={item.fileUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="text-xs font-semibold text-[#0071E3] hover:underline"
                    >
                      Open
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => handleDeleteItem(item)}
                    aria-label={`Delete ${item.title}`}
                    className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 hover:bg-red-50 hover:text-red-600 cursor-pointer"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Floating Bottom Filter Bar (Sintra Brain AI inspired) */}
      <div className="fixed bottom-5 left-1/2 z-30 w-[calc(100%-2rem)] max-w-[680px] -translate-x-1/2 rounded-full border border-slate-200/90 bg-white/95 px-2.5 py-1.5 shadow-[0_14px_40px_rgba(15,23,42,0.12)] backdrop-blur-md">
        <div className="flex items-center gap-2">
          <div className="relative flex-1 min-w-[120px] max-w-[200px]">
            <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search..."
              className="h-8 w-full rounded-full bg-[#F8FAFC] pl-8 pr-3 text-xs text-[#0F172A] placeholder:text-slate-400 outline-none focus:ring-1 focus:ring-[#0071E3]"
            />
          </div>
          <div className="flex items-center gap-1 overflow-x-auto no-scrollbar">
            {FILTER_TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                className={cn(
                  "shrink-0 rounded-full px-3 py-1 text-xs font-medium transition-colors cursor-pointer",
                  filter === tab.id
                    ? "bg-[#0F172A] text-white"
                    : "text-slate-600 hover:bg-[#F8FAFC]"
                )}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Owner Memory Modal */}
      {ownerModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F172A]/45 p-4 backdrop-blur-[1px]">
          <div className="w-full max-w-lg rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl max-h-[85vh] flex flex-col">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div>
                <h2 className="font-display text-lg font-semibold text-[#0F172A]">
                  Owner Memory
                </h2>
                <p className="text-xs text-slate-500">
                  Private context Dan uses to guide all six specialists.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setOwnerModalOpen(false)}
                className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 hover:bg-[#F8FAFC] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-4 flex-1 overflow-y-auto space-y-4 pr-1">
              {(
                [
                  { key: "currentFocus", label: "Current Focus" },
                  { key: "preferences", label: "Preferences" },
                  { key: "promoRules", label: "Promo & Sales Rules" },
                ] as const
              ).map((section) => (
                <div key={section.key}>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    {section.label}
                  </h3>
                  {memory.ownerMemory[section.key].length === 0 ? (
                    <p className="mt-1.5 text-xs text-slate-400">
                      Nothing saved yet. Add a note below.
                    </p>
                  ) : (
                    <ul className="mt-2 space-y-1.5">
                      {memory.ownerMemory[section.key].map((note, idx) => (
                        <li
                          key={`${section.key}-${idx}`}
                          className="flex items-start justify-between gap-2 rounded-xl bg-[#F8FAFC] px-3 py-2 text-xs text-[#0F172A]"
                        >
                          <span>{note}</span>
                          <button
                            type="button"
                            onClick={() =>
                              handleRemoveOwnerBullet(section.key, idx)
                            }
                            className="text-slate-400 hover:text-red-600 cursor-pointer shrink-0"
                          >
                            <X className="h-3.5 w-3.5" />
                          </button>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>

            <form
              onSubmit={handleSaveOwnerNote}
              className="mt-4 border-t border-slate-100 pt-4"
            >
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Tell Dan what to remember
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={ownerNote}
                  onChange={(e) => setOwnerNote(e.target.value)}
                  placeholder="e.g. Always mention 10% weekend promo on WhatsApp"
                  className="h-10 flex-1 rounded-xl border border-slate-300 px-3 text-xs text-[#0F172A] outline-none focus:border-[#0071E3]"
                />
                <button
                  type="submit"
                  disabled={savingOwnerNote || !ownerNote.trim()}
                  className="inline-flex h-10 items-center justify-center rounded-xl bg-[#0071E3] px-4 text-xs font-semibold text-white hover:bg-[#0062C4] disabled:opacity-50 cursor-pointer"
                >
                  {savingOwnerNote ? "Saving..." : "Save"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Write Document Modal */}
      {docModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F172A]/45 p-4 backdrop-blur-[1px]">
          <form
            onSubmit={async (e) => {
              e.preventDefault();
              if (!docTitle.trim()) return;
              const ok = await handleCreateItem({
                itemType: "document",
                title: docTitle.trim(),
                contentText: docContent.trim(),
              });
              if (ok) {
                setDocTitle("");
                setDocContent("");
                setDocModalOpen(false);
              }
            }}
            className="w-full max-w-lg rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl"
          >
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-display text-lg font-semibold text-[#0F172A]">
                Write Knowledge Document
              </h2>
              <button
                type="button"
                onClick={() => setDocModalOpen(false)}
                className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 hover:bg-[#F8FAFC] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="space-y-3">
              <input
                type="text"
                required
                value={docTitle}
                onChange={(e) => setDocTitle(e.target.value)}
                placeholder="Document title (e.g. Return & Refund Policy)"
                className="h-10 w-full rounded-xl border border-slate-300 px-3.5 text-sm text-[#0F172A] outline-none focus:border-[#0071E3]"
              />
              <textarea
                rows={6}
                required
                value={docContent}
                onChange={(e) => setDocContent(e.target.value)}
                placeholder="Paste FAQs, product details, or sales scripts here..."
                className="w-full rounded-xl border border-slate-300 p-3.5 text-sm text-[#0F172A] outline-none focus:border-[#0071E3]"
              />
            </div>
            <div className="mt-5 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setDocModalOpen(false)}
                className="h-10 rounded-full border border-slate-200 px-4 text-xs font-semibold text-slate-600 cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={busyAction}
                className="h-10 rounded-full bg-[#0071E3] px-5 text-xs font-semibold text-white hover:bg-[#0062C4] disabled:opacity-60 cursor-pointer"
              >
                {busyAction ? "Saving..." : "Save Document"}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Add URL Link Modal */}
      {linkModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F172A]/45 p-4 backdrop-blur-[1px]">
          <form
            onSubmit={async (e) => {
              e.preventDefault();
              if (!linkUrl.trim()) return;
              const ok = await handleCreateItem({
                itemType: "url",
                title: linkTitle.trim(),
                fileUrl: linkUrl.trim(),
              });
              if (ok) {
                setLinkUrl("");
                setLinkTitle("");
                setLinkModalOpen(false);
              }
            }}
            className="w-full max-w-md rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl"
          >
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-display text-lg font-semibold text-[#0F172A]">
                Add Website or Social Link
              </h2>
              <button
                type="button"
                onClick={() => setLinkModalOpen(false)}
                className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 hover:bg-[#F8FAFC] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="space-y-3">
              <input
                type="text"
                required
                value={linkUrl}
                onChange={(e) => setLinkUrl(e.target.value)}
                placeholder="https://yourbusiness.com"
                className="h-10 w-full rounded-xl border border-slate-300 px-3.5 text-sm text-[#0F172A] outline-none focus:border-[#0071E3]"
              />
              <input
                type="text"
                value={linkTitle}
                onChange={(e) => setLinkTitle(e.target.value)}
                placeholder="Optional label (auto-detected if left blank)"
                className="h-10 w-full rounded-xl border border-slate-300 px-3.5 text-sm text-[#0F172A] outline-none focus:border-[#0071E3]"
              />
            </div>
            <div className="mt-5 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setLinkModalOpen(false)}
                className="h-10 rounded-full border border-slate-200 px-4 text-xs font-semibold text-slate-600 cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={busyAction}
                className="h-10 rounded-full bg-[#0071E3] px-5 text-xs font-semibold text-white hover:bg-[#0062C4] disabled:opacity-60 cursor-pointer"
              >
                {busyAction ? "Importing..." : "Add Link"}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* New Folder Modal */}
      {folderModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F172A]/45 p-4 backdrop-blur-[1px]">
          <form
            onSubmit={async (e) => {
              e.preventDefault();
              if (!folderTitle.trim()) return;
              const ok = await handleCreateItem({
                itemType: "folder",
                title: folderTitle.trim(),
              });
              if (ok) {
                setFolderTitle("");
                setFolderModalOpen(false);
              }
            }}
            className="w-full max-w-sm rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl"
          >
            <h2 className="font-display text-lg font-semibold text-[#0F172A] mb-3">
              New Folder
            </h2>
            <input
              type="text"
              required
              autoFocus
              value={folderTitle}
              onChange={(e) => setFolderTitle(e.target.value)}
              placeholder="e.g. 2027 Product Photos"
              className="h-10 w-full rounded-xl border border-slate-300 px-3.5 text-sm text-[#0F172A] outline-none focus:border-[#0071E3]"
            />
            <div className="mt-5 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setFolderModalOpen(false)}
                className="h-10 rounded-full border border-slate-200 px-4 text-xs font-semibold text-slate-600 cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={busyAction}
                className="h-10 rounded-full bg-[#0071E3] px-5 text-xs font-semibold text-white hover:bg-[#0062C4] disabled:opacity-60 cursor-pointer"
              >
                Create Folder
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Toast */}
      {toast && (
        <div className="fixed bottom-20 left-1/2 z-50 -translate-x-1/2 inline-flex items-center gap-2 rounded-full bg-[#0F172A] px-4 py-2 text-xs font-medium text-white shadow-xl">
          <CheckCircle2 className="h-3.5 w-3.5 text-[#10B981]" />
          <span>{toast}</span>
        </div>
      )}
    </div>
  );
}
