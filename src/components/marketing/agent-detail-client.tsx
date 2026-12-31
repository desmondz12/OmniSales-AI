"use client";

import * as React from "react";
import { ChevronDown, Minus, Plus } from "lucide-react";
import type { AgentProfile } from "@/lib/agents/crew";
import { cn } from "@/lib/utils";

export function AgentAutomationsAccordion({ agent }: { agent: AgentProfile }) {
  const [openIdx, setOpenIdx] = React.useState(0);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-10">
      {/* Left Accordion */}
      <div className="lg:col-span-6 divide-y divide-slate-200 border-t border-b border-slate-200">
        {agent.automations.map((item, idx) => {
          const isOpen = idx === openIdx;
          return (
            <div key={item.title} className="py-5">
              <button
                type="button"
                onClick={() => setOpenIdx(idx)}
                className="flex w-full items-center justify-between gap-4 text-left cursor-pointer"
              >
                <span className="font-display text-lg font-semibold text-[#0F172A]">
                  {item.title}
                </span>
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white border border-slate-200 text-slate-600">
                  {isOpen ? <Minus className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
                </span>
              </button>
              {isOpen && (
                <p className="mt-3 pr-8 text-sm text-slate-600 leading-relaxed">
                  {item.description}
                </p>
              )}
            </div>
          );
        })}
      </div>

      {/* Right Pastel Preview Card */}
      <div className="lg:col-span-6">
        <div
          className="rounded-[28px] p-6 sm:p-8 border border-black/5 shadow-sm"
          style={{ backgroundColor: agent.pastelBg }}
        >
          <div className="rounded-2xl bg-white p-5 shadow-md border border-slate-100 space-y-4">
            <div className="flex items-center justify-between">
              <span
                className="rounded-full px-3 py-1 text-[11px] font-bold"
                style={{
                  backgroundColor: agent.pastelBg,
                  color: agent.badgeTextColor,
                }}
              >
                {agent.name} • Active Workflow
              </span>
              <span className="text-[11px] font-medium text-emerald-600">
                ● Live
              </span>
            </div>
            <h4 className="font-display text-lg font-bold text-[#0F172A]">
              {agent.automations[openIdx]?.title}
            </h4>
            <p className="text-sm text-slate-600 leading-relaxed">
              {agent.automations[openIdx]?.description}
            </p>
            <div className="pt-2 border-t border-slate-100 flex items-center gap-3">
              <img
                src={agent.image}
                alt={agent.name}
                className="h-10 w-10 rounded-xl object-cover object-top"
              />
              <div className="text-xs">
                <p className="font-semibold text-[#0F172A]">
                  {agent.chatExample.actionBadge}
                </p>
                <p className="text-slate-500">Synced with Dan&apos;s Morning Brief</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function AgentFaqAccordion({ agent }: { agent: AgentProfile }) {
  const [openIdx, setOpenIdx] = React.useState<number | null>(0);

  return (
    <div className="divide-y divide-slate-200 rounded-[24px] border border-slate-200 bg-white px-6 sm:px-8">
      {agent.faq.map((item, idx) => {
        const isOpen = openIdx === idx;
        return (
          <div key={item.q} className="py-5">
            <button
              type="button"
              onClick={() => setOpenIdx(isOpen ? null : idx)}
              className="flex w-full items-center justify-between gap-4 text-left cursor-pointer"
            >
              <span className="font-display text-base sm:text-lg font-semibold text-[#0F172A]">
                {item.q}
              </span>
              <ChevronDown
                className={cn(
                  "h-5 w-5 shrink-0 text-slate-400 transition-transform",
                  isOpen && "rotate-180 text-[#0F172A]"
                )}
              />
            </button>
            {isOpen && (
              <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
                {item.a}
              </p>
            )}
          </div>
        );
      })}
    </div>
  );
}
