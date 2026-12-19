"use client";

import React, { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { CheckCircle2, Clock, FileText, Layers } from "lucide-react";

const PREVIEW_TRACKS = [
  {
    label: "DBMS",
    code: "BCA-302",
    subject: "Database Management Systems",
    readiness: 72,
    pyqs: 16,
    sampleQuestion:
      "A relation in 3NF with X → Y where X is not a superkey violates which normal form?",
    answer: "Boyce-Codd Normal Form (BCNF)",
    unit: "Sem 4 · Unit 3 · Functional Dependencies",
  },
  {
    label: "OS",
    code: "BCA-304",
    subject: "Operating Systems",
    readiness: 58,
    pyqs: 15,
    sampleQuestion:
      "Which page replacement algorithm can exhibit Belady's Anomaly when frames increase?",
    answer: "First-In First-Out (FIFO)",
    unit: "Sem 4 · Unit 3 · Memory Management",
  },
  {
    label: "Java OOP",
    code: "BCA-306",
    subject: "Object-Oriented Programming with Java",
    readiness: 81,
    pyqs: 14,
    sampleQuestion:
      "Which mechanism resolves an overridden method call when a parent reference points to a child object?",
    answer: "Dynamic method dispatch at runtime",
    unit: "Sem 4 · Unit 2 · Polymorphism",
  },
];

export function LandingHeroPreview() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const reduceMotion = useReducedMotion();
  const track = PREVIEW_TRACKS[activeIdx];

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reduceMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: py * -4, y: px * 5 });
  };

  return (
    <div
      className="relative"
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setTilt({ x: 0, y: 0 })}
    >
      {/* Subtle architectural offset layer */}
      <div
        aria-hidden="true"
        className="absolute -inset-x-3 -bottom-3 top-3 hidden rounded-2xl border border-slate-200 bg-slate-100/70 sm:block dark:border-slate-800 dark:bg-[#0B172A]/60"
      />

      <motion.div
        animate={
          reduceMotion
            ? undefined
            : {
                rotateX: tilt.x,
                rotateY: tilt.y,
              }
        }
        transition={{ type: "spring", stiffness: 220, damping: 24 }}
        style={{ transformPerspective: 1000 }}
        className="relative overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-[#0B172A]"
      >
        {/* Top dark navy workspace strip */}
        <div className="flex items-center justify-between border-b border-slate-800 bg-[#0A1628] px-5 py-3.5 text-white">
          <div className="flex items-center gap-2">
            <Layers className="h-4 w-4 text-blue-400" />
            <span className="text-xs font-semibold tracking-wide">
              Sem 4 Readiness Snapshot
            </span>
          </div>
          <span className="rounded bg-blue-600/20 px-2 py-0.5 font-mono text-[11px] font-medium text-blue-300">
            {track.code}
          </span>
        </div>

        {/* Sem 4 Subject Switcher */}
        <div className="flex gap-1 border-b border-slate-200 bg-slate-50 p-2 dark:border-slate-800 dark:bg-[#081222]">
          {PREVIEW_TRACKS.map((item, idx) => (
            <button
              key={item.code}
              type="button"
              onClick={() => setActiveIdx(idx)}
              className={`flex-1 cursor-pointer rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                idx === activeIdx
                  ? "bg-white text-[#0A1628] shadow-xs dark:bg-[#112240] dark:text-white"
                  : "text-slate-500 hover:text-[#0A1628] dark:text-slate-400 dark:hover:text-white"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* Content Body */}
        <div className="space-y-5 p-5 sm:p-6">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-wider text-blue-700 dark:text-blue-400">
                {track.unit}
              </p>
              <h3 className="font-display mt-1 text-base font-bold text-[#0A1628] dark:text-white">
                {track.subject}
              </h3>
            </div>
            <div className="text-right">
              <span className="font-display tabular-nums text-2xl font-bold text-[#0A1628] dark:text-white">
                {track.readiness}%
              </span>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                Syllabus Ready
              </p>
            </div>
          </div>

          <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
            <motion.div
              key={track.code}
              initial={reduceMotion ? false : { width: 0 }}
              animate={{ width: `${track.readiness}%` }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="h-full rounded-full bg-blue-700 dark:bg-blue-500"
            />
          </div>

          {/* Sample Verified Question */}
          <div className="rounded-xl border border-slate-200 bg-[#FAF9F6] p-4 dark:border-slate-800 dark:bg-[#060D1A]">
            <div className="flex items-center justify-between text-[11px] font-medium text-slate-500 dark:text-slate-400">
              <span>Verified Sem 4 MCQ</span>
              <span className="inline-flex items-center gap-1 text-emerald-700 dark:text-emerald-400">
                <CheckCircle2 className="h-3.5 w-3.5" />
                Model Key
              </span>
            </div>
            <p className="mt-2 text-sm font-medium leading-relaxed text-[#0A1628] dark:text-slate-100">
              {track.sampleQuestion}
            </p>
            <div className="mt-3 rounded-lg border border-blue-200 bg-blue-50/70 px-3 py-2 text-xs font-medium text-blue-900 dark:border-blue-900/60 dark:bg-blue-950/40 dark:text-blue-200">
              Answer: {track.answer}
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-slate-100 pt-4 text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
            <span className="inline-flex items-center gap-1.5">
              <FileText className="h-3.5 w-3.5 text-blue-700 dark:text-blue-400" />
              {track.pyqs} University PYQs mapped
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5" />
              180 min paper mode
            </span>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
