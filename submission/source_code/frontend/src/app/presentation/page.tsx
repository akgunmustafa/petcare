"use client";

import React, { useState, useEffect, useCallback, useRef } from "react";
import Link from "next/link";

const TOTAL_SLIDES = 5;
const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || "";
const REPORT_PDF_FILENAME = "01_Project_Report_220444902_MustafaAkgun.pdf";
const REPORT_PDF_HREF = `${BASE_PATH}/${REPORT_PDF_FILENAME}`;

const SLIDE_TITLES = [
  "Overview",
  "Tech Stack",
  "Stay & Move",
  "Health & ID",
  "Community & HCI",
];

function KeywordPill({
  children,
  tone = "slate",
}: {
  children: React.ReactNode;
  tone?: "indigo" | "emerald" | "amber" | "rose" | "sky" | "violet" | "slate";
}) {
  const styles: Record<string, string> = {
    indigo: "bg-indigo-500/15 text-indigo-200 border-indigo-400/30",
    emerald: "bg-emerald-500/15 text-emerald-200 border-emerald-400/30",
    amber: "bg-amber-500/15 text-amber-200 border-amber-400/30",
    rose: "bg-rose-500/15 text-rose-200 border-rose-400/30",
    sky: "bg-sky-500/15 text-sky-200 border-sky-400/30",
    violet: "bg-violet-500/15 text-violet-200 border-violet-400/30",
    slate: "bg-white/10 text-slate-200 border-white/15",
  };
  return (
    <span
      className={`inline-flex items-center px-3 py-1.5 rounded-full text-xs sm:text-sm font-medium border backdrop-blur-sm ${styles[tone]}`}
    >
      {children}
    </span>
  );
}

export default function PetCarePresentation() {
  const [slide, setSlide] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const touchStartX = useRef<number | null>(null);

  const nextSlide = useCallback(() => {
    setSlide((s) => Math.min(TOTAL_SLIDES - 1, s + 1));
  }, []);

  const prevSlide = useCallback(() => {
    setSlide((s) => Math.max(0, s - 1));
  }, []);

  const toggleFullscreen = useCallback(() => {
    if (typeof document === "undefined") return;
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
  }, []);

  useEffect(() => {
    const onFsChange = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener("fullscreenchange", onFsChange);
    return () => document.removeEventListener("fullscreenchange", onFsChange);
  }, []);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight" || e.key === " " || e.key === "PageDown") {
        e.preventDefault();
        nextSlide();
      } else if (e.key === "ArrowLeft" || e.key === "PageUp") {
        e.preventDefault();
        prevSlide();
      } else if (e.key === "f" || e.key === "F") {
        toggleFullscreen();
      } else if (e.key >= "1" && e.key <= String(TOTAL_SLIDES)) {
        setSlide(Number(e.key) - 1);
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [nextSlide, prevSlide, toggleFullscreen]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 50) {
      if (diff > 0) nextSlide();
      else prevSlide();
    }
    touchStartX.current = null;
  };

  const bgGradients = [
    "from-indigo-950/90 via-slate-950 to-emerald-950/60",
    "from-sky-950/80 via-slate-950 to-indigo-950/80",
    "from-amber-950/50 via-slate-950 to-indigo-950/80",
    "from-rose-950/50 via-slate-950 to-emerald-950/60",
    "from-violet-950/70 via-slate-950 to-slate-950",
  ];

  return (
    <div
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className={`relative min-h-screen w-full overflow-hidden bg-slate-950 text-white select-none flex flex-col justify-between bg-gradient-to-br transition-colors duration-500 ${bgGradients[slide]}`}
    >
      {/* Subtle Ambient Glow */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-40 -left-40 h-96 w-96 rounded-full bg-indigo-500/15 blur-3xl" />
        <div className="absolute -bottom-40 -right-40 h-96 w-96 rounded-full bg-emerald-500/15 blur-3xl" />
      </div>

      {/* Top Progress Bar */}
      <div className="fixed top-0 left-0 right-0 z-30 h-1 bg-white/10">
        <div
          className="h-full bg-gradient-to-r from-indigo-400 via-sky-400 to-emerald-400 transition-all duration-300"
          style={{ width: `${((slide + 1) / TOTAL_SLIDES) * 100}%` }}
        />
      </div>

      {/* Top Navigation Bar */}
      <header className="relative z-20 flex items-center justify-between px-6 sm:px-10 pt-5 pb-2">
        <div className="flex items-center gap-2.5">
          <span className="text-2xl">🐾</span>
          <span className="font-bold tracking-tight text-sm sm:text-base text-white/90">
            PetCare Connect
          </span>
          <span className="hidden sm:inline-block text-xs text-slate-400 border-l border-white/15 pl-2.5">
            HCI Presentation
          </span>
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <a
            href={REPORT_PDF_HREF}
            download={REPORT_PDF_FILENAME}
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold px-3 py-1.5 rounded-lg bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-200 border border-emerald-400/35 transition"
          >
            <span>⬇</span>
            <span>Download Report (PDF)</span>
          </a>
          <Link
            href="/"
            className="text-xs sm:text-sm font-medium px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 border border-white/15 transition"
          >
            Live App ↗
          </Link>
          <button
            onClick={toggleFullscreen}
            title="Toggle Fullscreen (F)"
            className="hidden sm:inline-flex items-center text-xs font-medium px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/15 border border-white/10 text-slate-300 transition cursor-pointer"
          >
            {isFullscreen ? "Exit Fullscreen" : "Fullscreen (F)"}
          </button>
          <span className="font-mono text-xs sm:text-sm font-semibold text-indigo-300 bg-indigo-500/15 border border-indigo-400/25 px-2.5 py-1 rounded-lg">
            0{slide + 1} / 0{TOTAL_SLIDES}
          </span>
        </div>
      </header>

      {/* Main Slide Canvas */}
      <main className="relative z-10 flex-1 flex items-center justify-center px-6 sm:px-12 py-4">
        <div className="w-full max-w-5xl">
          {/* SLIDE 1: COVER & VISION */}
          {slide === 0 && (
            <div className="space-y-8 text-center">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-indigo-500/15 border border-indigo-400/30 text-indigo-200 text-xs sm:text-sm font-semibold tracking-wide uppercase">
                <span>🎓</span> HCI Usability Project · All-in-One Pet Care Hub
              </div>

              <div className="space-y-4">
                <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight bg-gradient-to-r from-white via-indigo-100 to-emerald-200 bg-clip-text text-transparent">
                  PetCare Connect
                </h1>
                <p className="text-lg sm:text-2xl text-slate-300 max-w-2xl mx-auto font-light">
                  One screen. Five clear modules. Instant emergency action.
                </p>
              </div>

              {/* 3 Core Highlights */}
              <div className="grid sm:grid-cols-3 gap-4 max-w-3xl mx-auto pt-2">
                <div className="rounded-2xl bg-rose-500/10 border border-rose-400/25 p-5 backdrop-blur-md">
                  <div className="text-2xl mb-2">🚨</div>
                  <div className="font-bold text-rose-200">1-Click SOS</div>
                  <div className="text-xs text-slate-300 mt-1">
                    Clinic Alert + Pet Ambulance
                  </div>
                </div>
                <div className="rounded-2xl bg-indigo-500/10 border border-indigo-400/25 p-5 backdrop-blur-md">
                  <div className="text-2xl mb-2">🧩</div>
                  <div className="font-bold text-indigo-200">5 Focused Tabs</div>
                  <div className="text-xs text-slate-300 mt-1">
                    Miller&apos;s Law Navigation
                  </div>
                </div>
                <div className="rounded-2xl bg-emerald-500/10 border border-emerald-400/25 p-5 backdrop-blur-md">
                  <div className="text-2xl mb-2">⚡</div>
                  <div className="font-bold text-emerald-200">Cross-Synced</div>
                  <div className="text-xs text-slate-300 mt-1">
                    Boarding · Taxi · Digital ID
                  </div>
                </div>
              </div>

              {/* 5 Modules Preview Strip */}
              <div className="flex flex-wrap items-center justify-center gap-2.5 pt-2">
                <KeywordPill tone="amber">🏨 Hotel &amp; Sitter</KeywordPill>
                <KeywordPill tone="indigo">🩺 Ask a Vet</KeywordPill>
                <KeywordPill tone="sky">🚐 Pet Taxi</KeywordPill>
                <KeywordPill tone="rose">🛍️ Needs &amp; Listings</KeywordPill>
                <KeywordPill tone="emerald">🪪 Digital Pet ID</KeywordPill>
              </div>
            </div>
          )}

          {/* SLIDE 2: TECH STACK & ARCHITECTURE */}
          {slide === 1 && (
            <div className="space-y-7">
              <div className="space-y-2">
                <span className="text-xs font-bold uppercase tracking-widest text-sky-400">
                  02 · Engineering &amp; Stack
                </span>
                <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
                  Tech Stack &amp; Architecture
                </h2>
              </div>

              <div className="grid md:grid-cols-3 gap-5">
                {/* Frontend */}
                <div className="rounded-2xl bg-white/[0.04] border border-white/10 p-6 backdrop-blur-md space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-2xl">🎨</span>
                    <span className="text-xs font-mono text-sky-300 bg-sky-500/15 px-2.5 py-1 rounded-md">
                      FRONTEND
                    </span>
                  </div>
                  <h3 className="text-xl font-bold">Interactive UI</h3>
                  <div className="flex flex-wrap gap-2">
                    <KeywordPill tone="sky">Next.js 15</KeywordPill>
                    <KeywordPill tone="sky">React 19</KeywordPill>
                    <KeywordPill tone="indigo">TypeScript</KeywordPill>
                    <KeywordPill tone="sky">Tailwind CSS</KeywordPill>
                    <KeywordPill tone="slate">App Router</KeywordPill>
                  </div>
                </div>

                {/* Backend */}
                <div className="rounded-2xl bg-white/[0.04] border border-white/10 p-6 backdrop-blur-md space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-2xl">⚙️</span>
                    <span className="text-xs font-mono text-emerald-300 bg-emerald-500/15 px-2.5 py-1 rounded-md">
                      BACKEND
                    </span>
                  </div>
                  <h3 className="text-xl font-bold">Fast REST API</h3>
                  <div className="flex flex-wrap gap-2">
                    <KeywordPill tone="emerald">Python 3.12</KeywordPill>
                    <KeywordPill tone="emerald">FastAPI</KeywordPill>
                    <KeywordPill tone="indigo">Uvicorn ASGI</KeywordPill>
                    <KeywordPill tone="slate">OpenAPI / Swagger</KeywordPill>
                    <KeywordPill tone="slate">Auto-Seed DB</KeywordPill>
                  </div>
                </div>

                {/* Data & Infra */}
                <div className="rounded-2xl bg-white/[0.04] border border-white/10 p-6 backdrop-blur-md space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-2xl">🚀</span>
                    <span className="text-xs font-mono text-violet-300 bg-violet-500/15 px-2.5 py-1 rounded-md">
                      DATA &amp; DEPLOY
                    </span>
                  </div>
                  <h3 className="text-xl font-bold">Containerized Prod</h3>
                  <div className="flex flex-wrap gap-2">
                    <KeywordPill tone="violet">SQLModel ORM</KeywordPill>
                    <KeywordPill tone="violet">SQLite</KeywordPill>
                    <KeywordPill tone="amber">Podman Compose</KeywordPill>
                    <KeywordPill tone="slate">Nginx Reverse Proxy</KeywordPill>
                    <KeywordPill tone="slate">HTTPS / TLS</KeywordPill>
                  </div>
                </div>
              </div>

              {/* API Flow Bar */}
              <div className="rounded-2xl bg-white/[0.03] border border-white/10 p-4 sm:p-5 flex flex-wrap items-center justify-between gap-3">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  Core Endpoints
                </span>
                <div className="flex flex-wrap gap-2 font-mono text-xs">
                  <span className="px-2.5 py-1 rounded-lg bg-emerald-500/15 text-emerald-300 border border-emerald-500/25">
                    GET /api/dashboard
                  </span>
                  <span className="px-2.5 py-1 rounded-lg bg-rose-500/15 text-rose-300 border border-rose-500/25">
                    POST /api/emergency
                  </span>
                  <span className="px-2.5 py-1 rounded-lg bg-amber-500/15 text-amber-300 border border-amber-500/25">
                    POST /api/boarding/book
                  </span>
                  <span className="px-2.5 py-1 rounded-lg bg-sky-500/15 text-sky-300 border border-sky-500/25">
                    POST /api/taxi/call
                  </span>
                  <span className="px-2.5 py-1 rounded-lg bg-indigo-500/15 text-indigo-300 border border-indigo-500/25">
                    POST /api/vet/questions
                  </span>
                </div>
              </div>
            </div>
          )}

          {/* SLIDE 3: HOTEL & SITTER + PET TAXI */}
          {slide === 2 && (
            <div className="space-y-7">
              <div className="space-y-2">
                <span className="text-xs font-bold uppercase tracking-widest text-amber-400">
                  03 · Modules 1 &amp; 3
                </span>
                <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
                  Stay &amp; Move — Connected
                </h2>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                {/* Hotel & Sitter */}
                <div className="rounded-2xl bg-white/[0.05] border border-amber-400/25 p-6 sm:p-7 backdrop-blur-md flex flex-col justify-between space-y-6">
                  <div className="space-y-4">
                    <div className="flex items-center gap-3">
                      <span className="text-4xl">🏨</span>
                      <div>
                        <h3 className="text-2xl font-bold">Hotel &amp; Sitter</h3>
                        <p className="text-xs text-amber-300/80 font-medium">
                          Otel &amp; Bakıcı
                        </p>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-2 pt-1">
                      <KeywordPill tone="amber">Verified Hosts &amp; Licenses</KeywordPill>
                      <KeywordPill tone="emerald">Escrow Payment</KeywordPill>
                      <KeywordPill tone="sky">24/7 Live Cam</KeywordPill>
                      <KeywordPill tone="slate">No-Other-Pets Filter</KeywordPill>
                      <KeywordPill tone="slate">Home &amp; VIP Hotels</KeywordPill>
                      <KeywordPill tone="slate">Garden Access</KeywordPill>
                    </div>
                  </div>

                  <div className="rounded-xl bg-amber-500/10 border border-amber-400/20 p-3.5 text-xs sm:text-sm text-amber-100">
                    <strong>Cross-Module Sync:</strong> Checking{" "}
                    <span className="underline decoration-amber-400">
                      + Add Pet Taxi
                    </span>{" "}
                    auto-schedules pickup &amp; drop-off with the stay.
                  </div>
                </div>

                {/* Pet Taxi */}
                <div className="rounded-2xl bg-white/[0.05] border border-sky-400/25 p-6 sm:p-7 backdrop-blur-md flex flex-col justify-between space-y-6">
                  <div className="space-y-4">
                    <div className="flex items-center gap-3">
                      <span className="text-4xl">🚐</span>
                      <div>
                        <h3 className="text-2xl font-bold">Pet Taxi</h3>
                        <p className="text-xs text-sky-300/80 font-medium">
                          Pet Taksi
                        </p>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-2 pt-1">
                      <KeywordPill tone="sky">On-Demand Dispatch</KeywordPill>
                      <KeywordPill tone="emerald">Live GPS Tracking</KeywordPill>
                      <KeywordPill tone="indigo">Ventilated &amp; Caged</KeywordPill>
                      <KeywordPill tone="amber">Instant Fare Estimate</KeywordPill>
                      <KeywordPill tone="slate">Clinic &amp; Hotel Routes</KeywordPill>
                    </div>
                  </div>

                  <div className="rounded-xl bg-sky-500/10 border border-sky-400/20 p-3.5 text-xs sm:text-sm text-sky-100">
                    <strong>Transparent Pricing:</strong>{" "}
                    <code className="font-mono bg-black/30 px-1.5 py-0.5 rounded">
                      120 + km × 35 TL
                    </code>{" "}
                    — instant calculation before booking.
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* SLIDE 4: ASK A VET + DIGITAL PET ID */}
          {slide === 3 && (
            <div className="space-y-6">
              <div className="space-y-2">
                <span className="text-xs font-bold uppercase tracking-widest text-emerald-400">
                  04 · Modules 2 &amp; 5
                </span>
                <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
                  Health &amp; Digital Identity
                </h2>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                {/* Ask a Vet */}
                <div className="rounded-2xl bg-white/[0.05] border border-indigo-400/25 p-6 sm:p-7 backdrop-blur-md space-y-4">
                  <div className="flex items-center gap-3">
                    <span className="text-4xl">🩺</span>
                    <div>
                      <h3 className="text-2xl font-bold">Ask a Vet</h3>
                      <p className="text-xs text-indigo-300/80 font-medium">
                        Veterinere Sor
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2 pt-1">
                    <KeywordPill tone="indigo">Diploma-Verified Vets</KeywordPill>
                    <KeywordPill tone="rose">Urgent Symptom Flag</KeywordPill>
                    <KeywordPill tone="sky">~10 min Expert Pool</KeywordPill>
                    <KeywordPill tone="emerald">Auto-Attached Pet ID</KeywordPill>
                    <KeywordPill tone="slate">Symptom Q&amp;A History</KeywordPill>
                  </div>
                </div>

                {/* Digital Pet ID */}
                <div className="rounded-2xl bg-white/[0.05] border border-emerald-400/25 p-6 sm:p-7 backdrop-blur-md space-y-4">
                  <div className="flex items-center gap-3">
                    <span className="text-4xl">🪪</span>
                    <div>
                      <h3 className="text-2xl font-bold">Digital Pet ID</h3>
                      <p className="text-xs text-emerald-300/80 font-medium">
                        Dijital Karne
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2 pt-1">
                    <KeywordPill tone="emerald">Vaccine Passport</KeywordPill>
                    <KeywordPill tone="amber">Allergy &amp; Care Alerts</KeywordPill>
                    <KeywordPill tone="indigo">Breed · Age · Weight</KeywordPill>
                    <KeywordPill tone="sky">Auto-Shared on Booking</KeywordPill>
                    <KeywordPill tone="slate">Header Status Badge</KeywordPill>
                  </div>
                </div>
              </div>

              {/* Emergency Banner */}
              <div className="rounded-2xl bg-gradient-to-r from-rose-600/25 via-rose-500/15 to-amber-500/15 border border-rose-400/35 p-4 sm:p-5 flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <span className="text-3xl">🚨</span>
                  <div>
                    <div className="font-bold text-rose-100 text-sm sm:text-base">
                      Fitts&apos;s Law — One-Click Emergency CTA
                    </div>
                    <div className="text-xs sm:text-sm text-rose-200/80">
                      Alerts 24/7 clinic · Dispatches Pet Ambulance · Sends Digital Pet ID automatically
                    </div>
                  </div>
                </div>
                <span className="text-xs font-mono font-bold px-3 py-1.5 rounded-full bg-rose-500/30 text-rose-100 border border-rose-300/30">
                  ETA ~4 MIN
                </span>
              </div>
            </div>
          )}

          {/* SLIDE 5: COMMUNITY & HCI IMPACT */}
          {slide === 4 && (
            <div className="space-y-6">
              <div className="space-y-2">
                <span className="text-xs font-bold uppercase tracking-widest text-violet-400">
                  05 · Module 4 &amp; HCI Usability
                </span>
                <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
                  Community &amp; Usability Goals
                </h2>
              </div>

              {/* Needs & Listings Card */}
              <div className="rounded-2xl bg-white/[0.05] border border-violet-400/25 p-6 backdrop-blur-md flex flex-col sm:flex-row sm:items-center justify-between gap-5">
                <div className="flex items-center gap-3.5">
                  <span className="text-4xl">🛍️</span>
                  <div>
                    <h3 className="text-2xl font-bold">Needs &amp; Listings</h3>
                    <p className="text-xs text-violet-300/80 font-medium">
                      İhtiyaç &amp; İlan
                    </p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2">
                  <KeywordPill tone="rose">Urgent Blood Donors</KeywordPill>
                  <KeywordPill tone="emerald">Express Supplies (45 min)</KeywordPill>
                  <KeywordPill tone="amber">Location-Tagged</KeywordPill>
                  <KeywordPill tone="sky">Direct Contact</KeywordPill>
                  <KeywordPill tone="violet">Solidarity Board</KeywordPill>
                </div>
              </div>

              {/* 5 HCI Usability Goals */}
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
                {[
                  {
                    title: "Effectiveness",
                    kw: "1-click SOS & auto taxi sync",
                    icon: "🎯",
                  },
                  {
                    title: "Efficiency",
                    kw: "5 flat tabs, zero deep menus",
                    icon: "⚡",
                  },
                  {
                    title: "Satisfaction",
                    kw: "Verified badges & escrow",
                    icon: "🛡️",
                  },
                  {
                    title: "Learnability",
                    kw: "Clear icons & 1 task / tab",
                    icon: "🧭",
                  },
                  {
                    title: "Memorability",
                    kw: "Sticky bar & fixed layout",
                    icon: "🧠",
                  },
                ].map((goal) => (
                  <div
                    key={goal.title}
                    className="rounded-xl bg-white/[0.04] border border-white/10 p-4 space-y-1.5"
                  >
                    <div className="text-xl">{goal.icon}</div>
                    <div className="font-bold text-sm text-white">
                      {goal.title}
                    </div>
                    <div className="text-xs text-slate-400 leading-snug">
                      {goal.kw}
                    </div>
                  </div>
                ))}
              </div>

              {/* Final CTA */}
              <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                <p className="text-sm text-slate-400">
                  Thank you! Ready for live walkthrough &amp; questions.
                </p>
                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={REPORT_PDF_HREF}
                    download={REPORT_PDF_FILENAME}
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-xl font-bold text-sm bg-white/10 hover:bg-white/20 text-white border border-white/20 transition"
                  >
                    <span>⬇</span> Download Report PDF
                  </a>
                  <Link
                    href="/"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-bold text-sm bg-gradient-to-r from-indigo-500 to-emerald-500 hover:from-indigo-400 hover:to-emerald-400 text-white shadow-lg shadow-indigo-500/25 transition"
                  >
                    Launch PetCare Live Demo <span>→</span>
                  </Link>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>

      {/* Bottom Slide Controls */}
      <footer className="relative z-20 flex items-center justify-between px-6 sm:px-10 pb-5 pt-2">
        <button
          onClick={prevSlide}
          disabled={slide === 0}
          className="px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold bg-white/10 hover:bg-white/20 disabled:opacity-30 disabled:pointer-events-none border border-white/15 transition cursor-pointer"
        >
          ← Prev
        </button>

        {/* Slide Indicator Pills */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          {SLIDE_TITLES.map((label, idx) => (
            <button
              key={label}
              onClick={() => setSlide(idx)}
              className={`px-2.5 py-1.5 rounded-full text-xs font-medium transition cursor-pointer flex items-center gap-1.5 ${
                slide === idx
                  ? "bg-white text-slate-950 font-bold shadow"
                  : "bg-white/10 text-slate-300 hover:bg-white/20"
              }`}
            >
              <span>{idx + 1}</span>
              <span className="hidden md:inline">{label}</span>
            </button>
          ))}
        </div>

        <button
          onClick={nextSlide}
          disabled={slide === TOTAL_SLIDES - 1}
          className="px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold bg-indigo-500 hover:bg-indigo-400 disabled:opacity-30 disabled:pointer-events-none text-white shadow transition cursor-pointer"
        >
          Next →
        </button>
      </footer>
    </div>
  );
}
