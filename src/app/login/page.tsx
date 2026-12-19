"use client";

import React, { Suspense, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  KeyRound,
  Mail,
  ShieldCheck,
  UserCheck,
} from "lucide-react";
import { BrandLogo } from "@/components/brand-logo";
import { ThemeToggle } from "@/components/theme-toggle";

function sanitizeNext(raw: string | null, role: "student" | "admin"): string {
  const fallback = role === "admin" ? "/admin" : "/dashboard";
  if (!raw || !raw.startsWith("/") || raw.startsWith("//")) return fallback;
  if (raw.startsWith("/login") || raw.startsWith("/signup") || raw.startsWith("/api")) {
    return fallback;
  }
  return raw;
}

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const nextParam = searchParams.get("next");

  const [role, setRole] = useState<"student" | "admin">(
    nextParam?.startsWith("/admin") ? "admin" : "student"
  );
  const [step, setStep] = useState<"email" | "otp">("email");
  const [email, setEmail] = useState("");
  const [code, setCode] = useState("");
  const [error, setError] = useState("");
  const [info, setInfo] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleRequestOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setInfo("");

    const trimmed = email.trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmed)) {
      setError("Please enter a valid Gmail or email address.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/auth/request-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: trimmed, role }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? "Unable to send verification code.");
        return;
      }
      setInfo(data.message ?? "Verification code sent. Check your inbox.");
      setStep("otp");
    } catch {
      setError("Network error while requesting verification code.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setInfo("");

    const normalized = code.replace(/\s+/g, "");
    if (!/^\d{6}$/.test(normalized)) {
      setError("Enter the exact 6-digit code sent to your email.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/auth/verify-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim().toLowerCase(), code: normalized }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? "Verification failed. Please try again.");
        return;
      }
      const userRole: "student" | "admin" = data.user?.role === "admin" ? "admin" : "student";
      router.push(sanitizeNext(nextParam, userRole));
      router.refresh();
    } catch {
      setError("Network error while verifying code.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#0A1628] lg:grid lg:grid-cols-12 dark:bg-[#060D1A] dark:text-slate-50">
      {/* Left Brand & Security Panel */}
      <aside className="flex flex-col justify-between bg-[#0A1628] px-6 py-8 text-white sm:px-10 lg:col-span-5 lg:px-12 lg:py-12">
        <div className="flex items-center justify-between">
          <BrandLogo href="/" invert />
          <div className="lg:hidden">
            <ThemeToggle className="border-slate-700 bg-[#0F1E36] text-slate-200 hover:bg-slate-800 hover:text-white" />
          </div>
        </div>

        <div className="my-10 space-y-6 lg:my-0">
          <p className="text-xs font-semibold uppercase tracking-widest text-blue-400">
            Protected Workspace Access
          </p>
          <h1 className="font-display text-2xl font-bold tracking-tight sm:text-3xl">
            Verified access for Semester 4 exam preparation.
          </h1>
          <p className="text-sm leading-relaxed text-slate-300">
            All study dashboards, MCQ drills, previous year papers, and admin routes are
            locked behind server-verified Gmail OTP authentication. Direct URL access
            without a valid session is blocked.
          </p>

          <div className="grid grid-cols-2 gap-3 border-t border-slate-800 pt-6 text-xs">
            <div className="rounded-lg border border-slate-800 bg-[#0F1E36] p-3.5">
              <p className="text-slate-400">Syllabus Coverage</p>
              <p className="font-display tabular-nums mt-1 text-lg font-bold text-white">
                Sem 4
              </p>
            </div>
            <div className="rounded-lg border border-slate-800 bg-[#0F1E36] p-3.5">
              <p className="text-slate-400">Sign-In Method</p>
              <p className="font-display tabular-nums mt-1 text-lg font-bold text-white">
                Gmail OTP
              </p>
            </div>
          </div>
        </div>

        <p className="hidden text-xs text-slate-400 lg:block">
          EXAMIFY Academic Workspace · HttpOnly Signed Session Protection
        </p>
      </aside>

      {/* Right Sign-in Form */}
      <main className="flex flex-col justify-between px-4 py-8 sm:px-10 lg:col-span-7 lg:px-16 lg:py-12">
        <div className="hidden items-center justify-between lg:flex">
          <Link
            href="/"
            className="text-xs font-medium text-slate-500 hover:text-[#0A1628] dark:text-slate-400 dark:hover:text-white"
          >
            ← Back to Overview
          </Link>
          <ThemeToggle />
        </div>

        <div className="mx-auto w-full max-w-md py-4">
          <div className="mb-7">
            <h2 className="font-display text-2xl font-bold tracking-tight text-[#0A1628] dark:text-white">
              Sign in to EXAMIFY
            </h2>
            <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
              New student?{" "}
              <Link
                href="/signup"
                className="font-semibold text-blue-700 hover:underline dark:text-blue-400"
              >
                Create a Sem 4 account
              </Link>
            </p>
          </div>

          {nextParam && (
            <div className="mb-5 flex items-start gap-2.5 rounded-lg border border-blue-200 bg-blue-50/70 px-3.5 py-2.5 text-xs text-blue-900 dark:border-blue-900/60 dark:bg-blue-950/30 dark:text-blue-200">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
              <span>
                Please sign in with your verified email code to access{" "}
                <strong className="font-mono">{nextParam}</strong>.
              </span>
            </div>
          )}

          {/* Role Selector */}
          <div className="mb-6 grid grid-cols-2 gap-2 rounded-lg border border-slate-200 bg-white p-1 dark:border-slate-800 dark:bg-[#0B172A]">
            <button
              type="button"
              onClick={() => {
                setRole("student");
                setError("");
                setInfo("");
                setStep("email");
                setCode("");
              }}
              className={`flex h-9 cursor-pointer items-center justify-center gap-2 rounded-md text-xs font-semibold transition-colors ${
                role === "student"
                  ? "bg-[#0A1628] text-white dark:bg-blue-600"
                  : "text-slate-600 hover:text-[#0A1628] dark:text-slate-300"
              }`}
            >
              <UserCheck className="h-3.5 w-3.5" />
              Student Portal
            </button>
            <button
              type="button"
              onClick={() => {
                setRole("admin");
                setError("");
                setInfo("");
                setStep("email");
                setCode("");
              }}
              className={`flex h-9 cursor-pointer items-center justify-center gap-2 rounded-md text-xs font-semibold transition-colors ${
                role === "admin"
                  ? "bg-[#0A1628] text-white dark:bg-blue-600"
                  : "text-slate-600 hover:text-[#0A1628] dark:text-slate-300"
              }`}
            >
              <ShieldCheck className="h-3.5 w-3.5" />
              Admin Console
            </button>
          </div>

          {step === "email" ? (
            <form onSubmit={handleRequestOtp} className="space-y-4">
              <div>
                <label
                  htmlFor="login-email"
                  className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300"
                >
                  Gmail / Email Address
                </label>
                <div className="relative mt-1.5">
                  <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <input
                    id="login-email"
                    type="email"
                    required
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="yourname@gmail.com"
                    className="h-11 w-full rounded-lg border border-slate-300 bg-white pl-10 pr-3.5 text-sm text-[#0A1628] placeholder:text-slate-400 focus:border-blue-600 focus:outline-none dark:border-slate-700 dark:bg-[#0B172A] dark:text-white"
                  />
                </div>
                <p className="mt-1.5 text-[11px] text-slate-500 dark:text-slate-400">
                  We will send a 6-digit one-time verification code to this address.
                </p>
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
                <span>{submitting ? "Sending code..." : "Send Verification Code"}</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </form>
          ) : (
            <form onSubmit={handleVerifyOtp} className="space-y-4">
              {info && (
                <div className="flex items-start gap-2 rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs font-medium text-emerald-800 dark:border-emerald-900/50 dark:bg-emerald-950/40 dark:text-emerald-300">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>{info}</span>
                </div>
              )}

              <div>
                <div className="flex items-center justify-between">
                  <label
                    htmlFor="login-otp"
                    className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300"
                  >
                    6-Digit Verification Code
                  </label>
                  <button
                    type="button"
                    onClick={() => {
                      setStep("email");
                      setCode("");
                      setError("");
                      setInfo("");
                    }}
                    className="cursor-pointer text-xs font-medium text-blue-700 hover:underline dark:text-blue-400"
                  >
                    Change email
                  </button>
                </div>
                <div className="relative mt-1.5">
                  <KeyRound className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <input
                    id="login-otp"
                    type="text"
                    inputMode="numeric"
                    maxLength={6}
                    required
                    value={code}
                    onChange={(e) => setCode(e.target.value.replace(/\D/g, ""))}
                    placeholder="000000"
                    className="h-11 w-full rounded-lg border border-slate-300 bg-white pl-10 pr-3.5 font-mono text-base tracking-[0.35em] text-[#0A1628] placeholder:tracking-normal placeholder:text-slate-400 focus:border-blue-600 focus:outline-none dark:border-slate-700 dark:bg-[#0B172A] dark:text-white"
                  />
                </div>
                <p className="mt-1.5 text-[11px] text-slate-500 dark:text-slate-400">
                  Sent to <strong className="text-[#0A1628] dark:text-slate-200">{email}</strong>. Code expires in 10 minutes.
                </p>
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
                <span>{submitting ? "Verifying..." : "Verify & Enter Workspace"}</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </form>
          )}
        </div>

        <div className="text-center text-xs text-slate-500 lg:text-left dark:text-slate-400">
          Protected academic session · Direct URL bypass disabled
        </div>
      </main>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-[#FAF9F6] text-sm text-slate-500 dark:bg-[#060D1A]">
          Loading sign-in...
        </div>
      }
    >
      <LoginForm />
    </Suspense>
  );
}
