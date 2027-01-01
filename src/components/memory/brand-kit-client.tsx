"use client";

import * as React from "react";
import Link from "next/link";
import {
  ArrowLeft,
  CheckCircle2,
  Loader2,
  Palette,
  Plus,
  Sparkles,
  Trash2,
  Upload,
} from "lucide-react";
import type { BrandKitData } from "@/lib/workspace/types";

const VOICE_PRESETS = [
  "Warm, welcoming, and bilingual (switches naturally between English and French).",
  "Direct, confident, and sales-focused with clear XAF prices and fast replies.",
  "Premium, calm, and consultative with zero slang or pushy discounts.",
];

export function BrandKitClient({
  initialBrandKit,
  businessName,
}: {
  initialBrandKit: BrandKitData;
  businessName: string;
}) {
  const [brandKit, setBrandKit] = React.useState<BrandKitData>(initialBrandKit);
  const [newColor, setNewColor] = React.useState("#0071E3");
  const [saving, setSaving] = React.useState(false);
  const [uploadingLogo, setUploadingLogo] = React.useState(false);
  const [toast, setToast] = React.useState<string | null>(null);
  const logoInputRef = React.useRef<HTMLInputElement>(null);

  const notify = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast(null), 3200);
  };

  const persistBrandKit = async (next: BrandKitData, successMsg: string) => {
    setSaving(true);
    try {
      const resp = await fetch("/api/memory", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ brandKit: next }),
      });
      const json = await resp.json();
      if (resp.ok && json.memory?.brandKit) {
        setBrandKit(json.memory.brandKit);
        notify(successMsg);
      } else {
        notify(json.error || "Could not save Brand Kit.");
      }
    } finally {
      setSaving(false);
    }
  };

  const handleLogoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingLogo(true);
    try {
      const fd = new FormData();
      fd.append("file", file);
      fd.append("purpose", "logo");
      const resp = await fetch("/api/memory/upload", {
        method: "POST",
        body: fd,
      });
      const json = await resp.json();
      if (resp.ok && json.brandKit) {
        setBrandKit(json.brandKit);
        notify("Brand logo uploaded and saved.");
      } else {
        notify(json.error || "Logo upload failed.");
      }
    } finally {
      setUploadingLogo(false);
      if (logoInputRef.current) logoInputRef.current.value = "";
    }
  };

  const handleAddColor = () => {
    const hex = newColor.trim().toUpperCase();
    if (!/^#[0-9A-F]{6}$/.test(hex)) return;
    if (brandKit.colors.includes(hex)) return;
    const next = { ...brandKit, colors: [...brandKit.colors, hex].slice(0, 8) };
    setBrandKit(next);
  };

  const handleRemoveColor = (hex: string) => {
    const next = {
      ...brandKit,
      colors: brandKit.colors.filter((c) => c !== hex),
    };
    setBrandKit(next);
  };

  return (
    <div className="mx-auto w-full max-w-[960px] px-4 sm:px-8 py-6 sm:py-8 pb-16">
      <input
        ref={logoInputRef}
        type="file"
        accept="image/png,image/jpeg,image/webp,image/svg+xml"
        onChange={handleLogoUpload}
        className="hidden"
      />

      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <Link
            href="/dashboard/memory"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-[#0071E3] mb-2"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Knowledge
          </Link>
          <h1 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[#0F172A]">
            Brand Kit
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Define how {businessName} looks and sounds across every post, caption, and DM.
          </p>
        </div>

        <button
          type="button"
          disabled={saving}
          onClick={() => persistBrandKit(brandKit, "Brand Kit saved for all 7 agents.")}
          className="inline-flex h-10 shrink-0 items-center justify-center gap-2 rounded-full bg-[#0071E3] px-6 text-xs font-semibold text-white shadow-sm hover:bg-[#0062C4] disabled:opacity-60 cursor-pointer"
        >
          {saving ? (
            <>
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
              Saving...
            </>
          ) : (
            "Save Brand Kit"
          )}
        </button>
      </div>

      <div className="mt-7 space-y-5">
        {/* Top 2-Column Row: Brand Logo + Brand Color Palette */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {/* Brand Logo */}
          <div className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-2xs">
            <h2 className="font-display text-base font-semibold text-[#0F172A]">
              Brand Logo
            </h2>
            <p className="mt-0.5 text-xs text-slate-500">
              Used by Isla, Fabi, and Lynn when designing branded graphics.
            </p>

            <div className="mt-4 flex items-center gap-4">
              <div className="flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-slate-200 bg-[#F8FAFC] p-2">
                {brandKit.logoUrl ? (
                  <img
                    src={brandKit.logoUrl}
                    alt={`${businessName} logo`}
                    className="h-full w-full object-contain"
                  />
                ) : (
                  <Palette className="h-7 w-7 text-slate-300" />
                )}
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  disabled={uploadingLogo}
                  onClick={() => logoInputRef.current?.click()}
                  className="inline-flex h-9 items-center gap-1.5 rounded-full bg-[#0F172A] px-4 text-xs font-semibold text-white hover:bg-[#1E293B] disabled:opacity-60 cursor-pointer"
                >
                  {uploadingLogo ? (
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                  ) : (
                    <Upload className="h-3.5 w-3.5" />
                  )}
                  <span>{brandKit.logoUrl ? "Replace Logo" : "Upload Logo"}</span>
                </button>
                {brandKit.logoUrl && (
                  <button
                    type="button"
                    onClick={() =>
                      persistBrandKit(
                        { ...brandKit, logoUrl: "" },
                        "Logo removed."
                      )
                    }
                    className="inline-flex h-9 items-center gap-1 rounded-full border border-slate-200 px-3 text-xs font-medium text-slate-500 hover:text-red-600 cursor-pointer"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    Remove
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Brand Color Palette */}
          <div className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-2xs">
            <h2 className="font-display text-base font-semibold text-[#0F172A]">
              Brand Color Palette
            </h2>
            <p className="mt-0.5 text-xs text-slate-500">
              Your primary and accent brand hex colors (up to 8 swatches).
            </p>

            <div className="mt-4 flex flex-wrap items-center gap-2.5">
              {brandKit.colors.map((hex) => (
                <div
                  key={hex}
                  className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-[#F8FAFC] pl-1.5 pr-2.5 py-1"
                >
                  <span
                    className="h-5 w-5 rounded-full border border-black/10"
                    style={{ backgroundColor: hex }}
                  />
                  <span className="font-mono text-[11px] font-semibold text-[#0F172A]">
                    {hex}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleRemoveColor(hex)}
                    aria-label={`Remove ${hex}`}
                    className="text-slate-400 hover:text-red-600 cursor-pointer"
                  >
                    <Trash2 className="h-3 w-3" />
                  </button>
                </div>
              ))}
            </div>

            <div className="mt-4 flex items-center gap-2">
              <input
                type="color"
                value={newColor}
                onChange={(e) => setNewColor(e.target.value.toUpperCase())}
                className="h-9 w-11 cursor-pointer rounded-lg border border-slate-200 bg-white p-0.5"
              />
              <input
                type="text"
                value={newColor}
                onChange={(e) => setNewColor(e.target.value.toUpperCase())}
                className="h-9 w-28 rounded-xl border border-slate-200 px-3 font-mono text-xs text-[#0F172A] outline-none focus:border-[#0071E3]"
              />
              <button
                type="button"
                onClick={handleAddColor}
                className="inline-flex h-9 items-center gap-1 rounded-xl border border-slate-200 bg-[#F8FAFC] px-3 text-xs font-semibold text-[#0F172A] hover:bg-slate-100 cursor-pointer"
              >
                <Plus className="h-3.5 w-3.5" />
                Add color
              </button>
            </div>
          </div>
        </div>

        {/* Brand Voice */}
        <div className="rounded-2xl border border-slate-200/90 bg-white p-5 sm:p-6 shadow-2xs">
          <h2 className="font-display text-base font-semibold text-[#0F172A]">
            Brand Voice
          </h2>
          <p className="mt-0.5 text-xs text-slate-500">
            If {businessName} was a person, how would they talk to customers in English and French?
          </p>
          <textarea
            rows={4}
            value={brandKit.voiceGuide}
            onChange={(e) =>
              setBrandKit((prev) => ({ ...prev, voiceGuide: e.target.value }))
            }
            placeholder="Describe your tone, greeting style, emoji usage, and words to avoid..."
            className="mt-3 w-full rounded-xl border border-slate-200 bg-[#F8FAFC] p-3.5 text-sm text-[#0F172A] placeholder:text-slate-400 outline-none focus:border-[#0071E3] focus:bg-white"
          />
          <div className="mt-3 flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-400">
              <Sparkles className="h-3 w-3 text-[#0071E3]" />
              Quick presets:
            </span>
            {VOICE_PRESETS.map((preset) => (
              <button
                key={preset}
                type="button"
                onClick={() =>
                  setBrandKit((prev) => ({ ...prev, voiceGuide: preset }))
                }
                className="rounded-full border border-slate-200 bg-white px-3 py-1 text-[11px] font-medium text-slate-600 hover:border-[#0071E3]/40 hover:text-[#0071E3] cursor-pointer"
              >
                {preset.slice(0, 44)}...
              </button>
            ))}
          </div>
        </div>

        {/* Brand Description */}
        <div className="rounded-2xl border border-slate-200/90 bg-white p-5 sm:p-6 shadow-2xs">
          <div className="flex items-center justify-between gap-2">
            <div>
              <h2 className="font-display text-base font-semibold text-[#0F172A]">
                Brand Description
              </h2>
              <p className="mt-0.5 text-xs text-slate-500">
                What does your business do, who are your customers, and what problem do you solve?
              </p>
            </div>
            <span className="text-[11px] font-medium text-slate-400">
              {brandKit.description.length} / 10,000
            </span>
          </div>
          <textarea
            rows={5}
            maxLength={10000}
            value={brandKit.description}
            onChange={(e) =>
              setBrandKit((prev) => ({ ...prev, description: e.target.value }))
            }
            placeholder="Share your story, what makes your products stand out, and why buyers trust you..."
            className="mt-3 w-full rounded-xl border border-slate-200 bg-[#F8FAFC] p-3.5 text-sm text-[#0F172A] placeholder:text-slate-400 outline-none focus:border-[#0071E3] focus:bg-white"
          />
        </div>

        {/* Value Proposition */}
        <div className="rounded-2xl border border-slate-200/90 bg-white p-5 sm:p-6 shadow-2xs">
          <h2 className="font-display text-base font-semibold text-[#0F172A]">
            One-Sentence Value Proposition
          </h2>
          <p className="mt-0.5 text-xs text-slate-500">
            In one clear sentence, what do you offer and why should buyers choose you?
          </p>
          <input
            type="text"
            value={brandKit.valueProp}
            onChange={(e) =>
              setBrandKit((prev) => ({ ...prev, valueProp: e.target.value }))
            }
            placeholder="e.g. Authentic luxury skincare delivered same-day in Douala with easy MTN MoMo checkout."
            className="mt-3 h-11 w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-3.5 text-sm text-[#0F172A] placeholder:text-slate-400 outline-none focus:border-[#0071E3] focus:bg-white"
          />
        </div>
      </div>

      {toast && (
        <div className="fixed bottom-6 left-1/2 z-50 -translate-x-1/2 inline-flex items-center gap-2 rounded-full bg-[#0F172A] px-4 py-2 text-xs font-medium text-white shadow-xl">
          <CheckCircle2 className="h-3.5 w-3.5 text-[#10B981]" />
          <span>{toast}</span>
        </div>
      )}
    </div>
  );
}
