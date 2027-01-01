"use client";

import * as React from "react";
import Link from "next/link";
import {
  ArrowLeft,
  CheckCircle2,
  Loader2,
  MapPin,
  Plus,
  Tag,
  Trash2,
  Wallet,
} from "lucide-react";
import type {
  BusinessProfileData,
  CatalogProduct,
  DeliveryZone,
} from "@/lib/workspace/types";

export function BusinessProfileClient({
  initialProfile,
}: {
  initialProfile: BusinessProfileData;
}) {
  const [profile, setProfile] =
    React.useState<BusinessProfileData>(initialProfile);
  const [saving, setSaving] = React.useState(false);
  const [toast, setToast] = React.useState<string | null>(null);

  // New Product draft
  const [prodName, setProdName] = React.useState("");
  const [prodPrice, setProdPrice] = React.useState("");
  const [prodDesc, setProdDesc] = React.useState("");

  // New Zone draft
  const [zoneCity, setZoneCity] = React.useState("");
  const [zoneFee, setZoneFee] = React.useState("");
  const [zoneEta, setZoneEta] = React.useState("");

  const notify = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast(null), 3200);
  };

  const handleSave = async (nextProfile = profile) => {
    setSaving(true);
    try {
      const resp = await fetch("/api/memory", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ profile: nextProfile }),
      });
      const json = await resp.json();
      if (resp.ok && json.memory?.profile) {
        setProfile(json.memory.profile);
        notify("Business Profile saved and synced to all 7 agents.");
      } else {
        notify(json.error || "Could not save Business Profile.");
      }
    } finally {
      setSaving(false);
    }
  };

  const handleAddProduct = () => {
    if (!prodName.trim()) return;
    const item: CatalogProduct = {
      id: `prod-${Date.now()}`,
      name: prodName.trim(),
      priceXaf: Math.max(0, Number(prodPrice) || 0),
      inStock: true,
      description: prodDesc.trim(),
    };
    setProfile((prev) => ({ ...prev, catalog: [item, ...prev.catalog] }));
    setProdName("");
    setProdPrice("");
    setProdDesc("");
  };

  const handleAddZone = () => {
    if (!zoneCity.trim()) return;
    const zone: DeliveryZone = {
      id: `zone-${Date.now()}`,
      city: zoneCity.trim(),
      feeXaf: Math.max(0, Number(zoneFee) || 0),
      eta: zoneEta.trim() || "24 hours",
    };
    setProfile((prev) => ({
      ...prev,
      deliveryZones: [...prev.deliveryZones, zone],
    }));
    setZoneCity("");
    setZoneFee("");
    setZoneEta("");
  };

  return (
    <div className="mx-auto w-full max-w-[960px] px-4 sm:px-8 py-6 sm:py-8 pb-16">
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
            Business Profile
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Your XAF product prices, delivery fees, and Mobile Money rules shared with every specialist.
          </p>
        </div>

        <button
          type="button"
          disabled={saving}
          onClick={() => handleSave()}
          className="inline-flex h-10 shrink-0 items-center justify-center gap-2 rounded-full bg-[#0071E3] px-6 text-xs font-semibold text-white shadow-sm hover:bg-[#0062C4] disabled:opacity-60 cursor-pointer"
        >
          {saving ? (
            <>
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
              Saving...
            </>
          ) : (
            "Save Profile"
          )}
        </button>
      </div>

      <div className="mt-7 space-y-5">
        {/* Core Business Info */}
        <div className="rounded-2xl border border-slate-200/90 bg-white p-5 sm:p-6 shadow-2xs">
          <h2 className="font-display text-base font-semibold text-[#0F172A]">
            Core Details
          </h2>
          <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                Business name
              </label>
              <input
                type="text"
                value={profile.businessName}
                onChange={(e) =>
                  setProfile((prev) => ({
                    ...prev,
                    businessName: e.target.value,
                  }))
                }
                className="h-10 w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-3.5 text-sm text-[#0F172A] outline-none focus:border-[#0071E3] focus:bg-white"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                Category / Industry
              </label>
              <input
                type="text"
                value={profile.category}
                onChange={(e) =>
                  setProfile((prev) => ({ ...prev, category: e.target.value }))
                }
                placeholder="e.g. Beauty & Hair, Fashion Boutique, Restaurant"
                className="h-10 w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-3.5 text-sm text-[#0F172A] placeholder:text-slate-400 outline-none focus:border-[#0071E3] focus:bg-white"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                Customer reply language
              </label>
              <select
                value={profile.primaryLanguage}
                onChange={(e) =>
                  setProfile((prev) => ({
                    ...prev,
                    primaryLanguage: e.target
                      .value as BusinessProfileData["primaryLanguage"],
                  }))
                }
                className="h-10 w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-3 text-sm text-[#0F172A] outline-none focus:border-[#0071E3] focus:bg-white"
              >
                <option value="bilingual">Bilingual (Match EN / FR automatically)</option>
                <option value="en">English only</option>
                <option value="fr">French only</option>
              </select>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                Working hours
              </label>
              <input
                type="text"
                value={profile.workingHours}
                onChange={(e) =>
                  setProfile((prev) => ({
                    ...prev,
                    workingHours: e.target.value,
                  }))
                }
                className="h-10 w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-3.5 text-sm text-[#0F172A] outline-none focus:border-[#0071E3] focus:bg-white"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                Owner WhatsApp / Phone for VIP buyer alerts
              </label>
              <input
                type="tel"
                value={profile.escalationPhone}
                onChange={(e) =>
                  setProfile((prev) => ({
                    ...prev,
                    escalationPhone: e.target.value,
                  }))
                }
                placeholder="e.g. +237 6XX XXX XXX"
                className="h-10 w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-3.5 text-sm text-[#0F172A] placeholder:text-slate-400 outline-none focus:border-[#0071E3] focus:bg-white"
              />
            </div>
          </div>
        </div>

        {/* Products & XAF Pricing Catalog */}
        <div className="rounded-2xl border border-slate-200/90 bg-white p-5 sm:p-6 shadow-2xs">
          <div className="flex items-center gap-2">
            <Tag className="h-4 w-4 text-[#0071E3]" />
            <h2 className="font-display text-base font-semibold text-[#0F172A]">
              Products &amp; XAF Pricing Catalog
            </h2>
          </div>
          <p className="mt-0.5 text-xs text-slate-500">
            Watti, Isla, and Fabi quote these exact XAF prices when buyers ask.
          </p>

          <div className="mt-4 grid grid-cols-1 sm:grid-cols-12 gap-2.5">
            <input
              type="text"
              value={prodName}
              onChange={(e) => setProdName(e.target.value)}
              placeholder="Product or service name"
              className="sm:col-span-4 h-10 rounded-xl border border-slate-200 bg-[#F8FAFC] px-3 text-xs text-[#0F172A] outline-none focus:border-[#0071E3] focus:bg-white"
            />
            <input
              type="number"
              min={0}
              value={prodPrice}
              onChange={(e) => setProdPrice(e.target.value)}
              placeholder="Price (XAF)"
              className="sm:col-span-3 h-10 rounded-xl border border-slate-200 bg-[#F8FAFC] px-3 text-xs text-[#0F172A] outline-none focus:border-[#0071E3] focus:bg-white"
            />
            <input
              type="text"
              value={prodDesc}
              onChange={(e) => setProdDesc(e.target.value)}
              placeholder="Short note (size, color, etc.)"
              className="sm:col-span-3 h-10 rounded-xl border border-slate-200 bg-[#F8FAFC] px-3 text-xs text-[#0F172A] outline-none focus:border-[#0071E3] focus:bg-white"
            />
            <button
              type="button"
              onClick={handleAddProduct}
              className="sm:col-span-2 inline-flex h-10 items-center justify-center gap-1 rounded-xl bg-[#0F172A] text-xs font-semibold text-white hover:bg-[#1E293B] cursor-pointer"
            >
              <Plus className="h-3.5 w-3.5" />
              Add
            </button>
          </div>

          {profile.catalog.length > 0 && (
            <div className="mt-4 divide-y divide-slate-100 rounded-xl border border-slate-100">
              {profile.catalog.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between gap-3 px-3.5 py-2.5 text-xs"
                >
                  <div className="min-w-0 flex-1">
                    <p className="font-semibold text-[#0F172A] truncate">
                      {item.name}
                    </p>
                    {item.description && (
                      <p className="text-slate-500 truncate">
                        {item.description}
                      </p>
                    )}
                  </div>
                  <span className="shrink-0 font-display font-bold text-[#0071E3]">
                    {item.priceXaf.toLocaleString("en-US")} XAF
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      setProfile((prev) => ({
                        ...prev,
                        catalog: prev.catalog.filter((c) => c.id !== item.id),
                      }))
                    }
                    className="text-slate-400 hover:text-red-600 cursor-pointer"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Delivery Zones */}
        <div className="rounded-2xl border border-slate-200/90 bg-white p-5 sm:p-6 shadow-2xs">
          <div className="flex items-center gap-2">
            <MapPin className="h-4 w-4 text-[#10B981]" />
            <h2 className="font-display text-base font-semibold text-[#0F172A]">
              Cities &amp; Delivery Zones
            </h2>
          </div>

          <div className="mt-4 grid grid-cols-1 sm:grid-cols-12 gap-2.5">
            <input
              type="text"
              value={zoneCity}
              onChange={(e) => setZoneCity(e.target.value)}
              placeholder="City (e.g. Buea, Bamenda)"
              className="sm:col-span-4 h-10 rounded-xl border border-slate-200 bg-[#F8FAFC] px-3 text-xs text-[#0F172A] outline-none focus:border-[#0071E3] focus:bg-white"
            />
            <input
              type="number"
              min={0}
              value={zoneFee}
              onChange={(e) => setZoneFee(e.target.value)}
              placeholder="Delivery fee (XAF)"
              className="sm:col-span-3 h-10 rounded-xl border border-slate-200 bg-[#F8FAFC] px-3 text-xs text-[#0F172A] outline-none focus:border-[#0071E3] focus:bg-white"
            />
            <input
              type="text"
              value={zoneEta}
              onChange={(e) => setZoneEta(e.target.value)}
              placeholder="ETA (e.g. Same day)"
              className="sm:col-span-3 h-10 rounded-xl border border-slate-200 bg-[#F8FAFC] px-3 text-xs text-[#0F172A] outline-none focus:border-[#0071E3] focus:bg-white"
            />
            <button
              type="button"
              onClick={handleAddZone}
              className="sm:col-span-2 inline-flex h-10 items-center justify-center gap-1 rounded-xl bg-[#0F172A] text-xs font-semibold text-white hover:bg-[#1E293B] cursor-pointer"
            >
              <Plus className="h-3.5 w-3.5" />
              Add
            </button>
          </div>

          <div className="mt-4 divide-y divide-slate-100 rounded-xl border border-slate-100">
            {profile.deliveryZones.map((zone) => (
              <div
                key={zone.id}
                className="flex items-center justify-between gap-3 px-3.5 py-2.5 text-xs"
              >
                <span className="font-semibold text-[#0F172A]">
                  {zone.city}
                </span>
                <span className="text-slate-500">{zone.eta}</span>
                <span className="font-semibold text-[#047857]">
                  {zone.feeXaf.toLocaleString("en-US")} XAF
                </span>
                <button
                  type="button"
                  onClick={() =>
                    setProfile((prev) => ({
                      ...prev,
                      deliveryZones: prev.deliveryZones.filter(
                        (z) => z.id !== zone.id
                      ),
                    }))
                  }
                  className="text-slate-400 hover:text-red-600 cursor-pointer"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Local Payment Instructions */}
        <div className="rounded-2xl border border-slate-200/90 bg-white p-5 sm:p-6 shadow-2xs">
          <div className="flex items-center gap-2">
            <Wallet className="h-4 w-4 text-[#0071E3]" />
            <h2 className="font-display text-base font-semibold text-[#0F172A]">
              Local Payment Instructions (MTN MoMo &amp; Orange Money)
            </h2>
          </div>

          <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                MTN Mobile Money number
              </label>
              <input
                type="text"
                value={profile.paymentMethods.mtnMomoNumber}
                onChange={(e) =>
                  setProfile((prev) => ({
                    ...prev,
                    paymentMethods: {
                      ...prev.paymentMethods,
                      mtnMomoNumber: e.target.value,
                    },
                  }))
                }
                placeholder="67X XXX XXX"
                className="h-10 w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-3.5 text-sm text-[#0F172A] outline-none focus:border-[#0071E3] focus:bg-white"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                MTN MoMo account name
              </label>
              <input
                type="text"
                value={profile.paymentMethods.mtnMomoName}
                onChange={(e) =>
                  setProfile((prev) => ({
                    ...prev,
                    paymentMethods: {
                      ...prev.paymentMethods,
                      mtnMomoName: e.target.value,
                    },
                  }))
                }
                placeholder="Registered merchant name"
                className="h-10 w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-3.5 text-sm text-[#0F172A] outline-none focus:border-[#0071E3] focus:bg-white"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                Orange Money number
              </label>
              <input
                type="text"
                value={profile.paymentMethods.orangeMoneyNumber}
                onChange={(e) =>
                  setProfile((prev) => ({
                    ...prev,
                    paymentMethods: {
                      ...prev.paymentMethods,
                      orangeMoneyNumber: e.target.value,
                    },
                  }))
                }
                placeholder="69X XXX XXX"
                className="h-10 w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-3.5 text-sm text-[#0F172A] outline-none focus:border-[#0071E3] focus:bg-white"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                Orange Money account name
              </label>
              <input
                type="text"
                value={profile.paymentMethods.orangeMoneyName}
                onChange={(e) =>
                  setProfile((prev) => ({
                    ...prev,
                    paymentMethods: {
                      ...prev.paymentMethods,
                      orangeMoneyName: e.target.value,
                    },
                  }))
                }
                placeholder="Registered merchant name"
                className="h-10 w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-3.5 text-sm text-[#0F172A] outline-none focus:border-[#0071E3] focus:bg-white"
              />
            </div>
          </div>

          <label className="mt-4 inline-flex items-center gap-2 text-xs font-medium text-slate-700 cursor-pointer">
            <input
              type="checkbox"
              checked={profile.paymentMethods.cashOnDelivery}
              onChange={(e) =>
                setProfile((prev) => ({
                  ...prev,
                  paymentMethods: {
                    ...prev.paymentMethods,
                    cashOnDelivery: e.target.checked,
                  },
                }))
              }
              className="h-4 w-4 rounded border-slate-300 text-[#0071E3]"
            />
            <span>We also accept Cash on Delivery</span>
          </label>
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
