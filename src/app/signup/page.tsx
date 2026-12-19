"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  GraduationCap,
  KeyRound,
} from "lucide-react";
import { BrandLogo } from "@/components/brand-logo";
import { ThemeToggle } from "@/components/theme-toggle";
import { BCA_SUBJECTS, UNIVERSITIES } from "@/data/bca-data";

export default function SignupPage() {
  const router = useRouter();
  const [step, setStep] = useState<"details" | "otp">("details");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [university, setUniversity] = useState<(typeof UNIVERSITIES)[number]>("GGSIPU");
  const [code, setCode] = useState("");
  const [error, setError] = useState("");
  const [info, setInfo] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleRequestOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setInfo("");

    setSubmitting(true);
    try {
      const res = await fetch("/api/auth/request-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: email.trim().toLowerCase(),
          name: fullName.trim(),
          role: "student",
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? "Unable to send verification code.");
        return;
      }
      setInfo(data.message ?? "Verification code sent to your email.");
      setStep("otp");
    } catch {
      setError("Network error while sending verification code.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setInfo("");

    setSubmitting(true);
    try {
      const res = await fetch("/api/auth/verify-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: email.trim().toLowerCase(),
          code: code.replace(/\s+/g, ""),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? "Invalid verification code.");
        return;
      }
      router.push("/dashboard");
      router.refresh();
    } catch {
      setError("Network error while verifying code.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#0A1628] lg:grid lg:grid-cols-12 dark:bg-[#060D1A] dark:text-slate-50">
      {/* Left Registration & Academic Profile Setup */}
      <main className="flex flex-col justify-between px-4 py-8 sm:px-10 lg:col-span-7 lg:px-16 lg:py-12">
        <div className="flex items-center justify-between">
          <BrandLogo href="/" />
          <div className="flex items-center gap-3">
            <Link
              href="/login"
              className="text-xs font-semibold text-blue-700 hover:underline dark:text-blue-400"
            >
              Sign in instead
            </Link>
            <ThemeToggle />
          </div>
        </div>

        <div className="mx-auto w-full max-w-lg py-8">
          <p className="text-xs font-semibold uppercase tracking-wider text-blue-700 dark:text-blue-400">
            Semester 4 Onboarding
          </p>
          <h1 className="font-display mt-2 text-2xl font-bold tracking-tight text-[#0A1628] sm:text-3xl dark:text-white">
            Create your Sem 4 workspace
          </h1>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
            Verify your Gmail address with a one-time code to unlock your Semester 4
            subjects, MCQs, and previous year papers.
          </p>

          {step === "details" ? (
            <form onSubmit={handleRequestOtp} className="mt-7 space-y-5">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="signup-name"
                    className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300"
                  >
                    Full Name
                  </label>
                  <input
                    id="signup-name"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Riya Deshmukh"
                    className="mt-1.5 h-11 w-full rounded-lg border border-slate-300 bg-white px-3.5 text-sm text-[#0A1628] focus:border-blue-600 focus:outline-none dark:border-slate-700 dark:bg-[#0B172A] dark:text-white"
                  />
                </div>

                <div>
                  <label
                    htmlFor="signup-university"
                    className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300"
                  >
                    University Pattern
                  </label>
                  <select
                    id="signup-university"
                    value={university}
                    onChange={(e) =>
                      setUniversity(e.target.value as (typeof UNIVERSITIES)[number])
                    }
                    className="mt-1.5 h-11 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-[#0A1628] focus:border-blue-600 focus:outline-none dark:border-slate-700 dark:bg-[#0B172A] dark:text-white"
                  >
                    {UNIVERSITIES.map((uni) => (
                      <option key={uni} value={uni}>
                        {uni}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="rounded-lg border border-slate-200 bg-white px-4 py-3 text-xs text-slate-600 dark:border-slate-800 dark:bg-[#0B172A] dark:text-slate-300">
                Active Semester:{" "}
                <strong className="font-semibold text-[#0A1628] dark:text-white">
                  Semester 4 (DBMS · Operating Systems · Java OOP)
                </strong>
              </div>

              <div>
                <label
                  htmlFor="signup-email"
                  className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300"
                >
                  Gmail / Email Address
                </label>
                <input
                  id="signup-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="yourname@gmail.com"
                  className="mt-1.5 h-11 w-full rounded-lg border border-slate-300 bg-white px-3.5 text-sm text-[#0A1628] focus:border-blue-600 focus:outline-none dark:border-slate-700 dark:bg-[#0B172A] dark:text-white"
                />
              </div>

              {error && (
                <p className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs font-medium text-red-700 dark:border-red-900/50 dark:bg-red-950/40 dark:text-red-300">
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="flex h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#1D4ED8] text-sm font-semibold text-white transition-colors hover:bg-[#1E40AF] disabled:opacity-60"
              >
                <span>
                  {submitting ? "Sending code..." : "Send Gmail Verification Code"}
                </span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </form>
          ) : (
            <form onSubmit={handleVerifyOtp} className="mt-7 space-y-5">
              {info && (
                <div className="flex items-start gap-2 rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs font-medium text-emerald-800 dark:border-emerald-900/50 dark:bg-emerald-950/40 dark:text-emerald-300">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>{info}</span>
                </div>
              )}

              <div>
                <div className="flex items-center justify-between">
                  <label
                    htmlFor="signup-otp"
                    className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300"
                  >
                    6-Digit Verification Code
                  </label>
                  <button
                    type="button"
                    onClick={() => {
                      setStep("details");
                      setCode("");
                      setError("");
                    }}
                    className="cursor-pointer text-xs font-medium text-blue-700 hover:underline dark:text-blue-400"
                  >
                    Edit details
                  </button>
                </div>
                <div className="relative mt-1.5">
                  <KeyRound className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <input
                    id="signup-otp"
                    type="text"
                    inputMode="numeric"
                    maxLength={6}
                    required
                    value={code}
                    onChange={(e) => setCode(e.target.value.replace(/\D/g, ""))}
                    placeholder="000000"
                    className="h-11 w-full rounded-lg border border-slate-300 bg-white pl-10 pr-3.5 font-mono text-base tracking-[0.35em] text-[#0A1628] focus:border-blue-600 focus:outline-none dark:border-slate-700 dark:bg-[#0B172A] dark:text-white"
                  />
                </div>
              </div>

              {error && (
                <p className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs font-medium text-red-700 dark:border-red-900/50 dark:bg-red-950/40 dark:text-red-300">
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="flex h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#1D4ED8] text-sm font-semibold text-white transition-colors hover:bg-[#1E40AF] disabled:opacity-60"
              >
                <span>{submitting ? "Verifying..." : "Verify & Launch Sem 4 Workspace"}</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </form>
          )}
        </div>

        <p className="text-xs text-slate-500 dark:text-slate-400">
          Campus Core plan includes full Sem 4 syllabus tracking and foundational MCQs at ₹0.
        </p>
      </main>

      {/* Right Dynamic Workspace Blueprint */}
      <aside className="border-t border-slate-800 bg-[#0A1628] px-6 py-10 text-white sm:px-10 lg:col-span-5 lg:border-l lg:border-t-0 lg:px-12 lg:py-12">
        <div className="flex h-full flex-col justify-between">
          <div>
            <div className="inline-flex items-center gap-2 rounded-md border border-slate-700 bg-[#0F1E36] px-3 py-1.5 text-xs font-semibold text-blue-300">
              <GraduationCap className="h-4 w-4" />
              <span>Sem 4 Workspace Blueprint</span>
            </div>

            <h2 className="font-display mt-5 text-xl font-bold sm:text-2xl">
              {fullName.trim() ? `${fullName.trim()}'s` : "Your"} {university} · Semester 4
              Pack
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-slate-300">
              Subjects and previous year archives automatically mapped after email
              verification:
            </p>

            <div className="mt-6 space-y-3">
              {BCA_SUBJECTS.map((sub) => (
                <div
                  key={sub.id}
                  className="rounded-xl border border-slate-800 bg-[#0F1E36] p-4"
                >
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-mono font-semibold text-blue-400">
                      {sub.code}
                    </span>
                    <span className="text-slate-400">{sub.credits} Credits</span>
                  </div>
                  <p className="mt-1 text-sm font-semibold text-white">{sub.name}</p>
                  <div className="mt-2.5 flex items-center gap-4 text-[11px] text-slate-300">
                    <span className="inline-flex items-center gap-1">
                      <BookOpen className="h-3.5 w-3.5 text-blue-400" />
                      {sub.units.length} Units
                    </span>
                    <span>{sub.mcqTotal} MCQs</span>
                    <span>{sub.pyqCount} PYQs</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-8 space-y-2.5 border-t border-slate-800 pt-6 text-xs text-slate-300">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-emerald-400" />
              <span>Passwordless Gmail verification code login</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-emerald-400" />
              <span>Export structured Sem 4 PYQs and unit checklists</span>
            </div>
          </div>
        </div>
      </aside>
    </div>
  );
}
