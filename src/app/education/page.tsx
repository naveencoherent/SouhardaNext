"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

interface EducationHeaderConfig {
  badge: string;
  title: string;
  subtitle: string;
}

const EDUCATION_HEADERS: Record<string, EducationHeaderConfig> = {
  "/education": {
    badge: "Co-operative Education Wing",
    title: "Diploma in Co-operation & Banking Management",
    subtitle:
      "8th Batch (Starting 01 August 2026) — Karnataka State Souharda Federal Co-operative Ltd.",
  },
  "/education/swabhimani-sahakari": {
    badge: "Co-operative Education Wing",
    title: "Swabhimani Sahakari",
    subtitle:
      "Official Monthly Journal of Karnataka State Souharda Federal Co-operative Ltd. (2011 - 2026)",
  },
  "/education/publications": {
    badge: "Co-operative Education Wing",
    title: "Publications",
    subtitle:
      "Books, Manuals, and Reference Materials — Karnataka State Souharda Federal Co-operative Ltd.",
  },
  "/education/training": {
    badge: "Co-operative Education Wing",
    title: "Training Programmes",
    subtitle:
      "Capacity Building & Skill Development for Souharda Co-operatives",
  },
  "/education/study-materials": {
    badge: "Co-operative Education Wing",
    title: "Study Materials",
    subtitle:
      "Course Notes & Reference Guides — Co-operative Education Wing",
  },
};

const SYLLABUS_PAPERS = [
  {
    title: "Paper I: Co-operative Environment",
    description:
      "History, principles, and the Karnataka Souharda Sahakari Act, 1997.",
  },
  {
    title: "Paper II: Banking Operations",
    description:
      "Core banking, digital payments, and credit management.",
  },
  {
    title: "Paper III: Co-operative Accounts",
    description:
      "Accounting standards, audit procedures, and statutory compliance.",
  },
  {
    title: "Paper IV: Management & IT",
    description:
      "HR management and use of IT in co-operatives.",
  },
];

const POSTER_HIGHLIGHTS = [
  "Redesigned 8th Batch DCBM course commencing from 01 August 2026.",
  "Conducted by MOU with RICM Bengaluru (a subsidiary of NCCT New Delhi).",
  "Recognition, certificate, and marks card issued by NCCT New Delhi.",
  "Supports promotion eligibility for working staff, employment opportunities in the cooperative sector, and entry for non-member youth, directors, and members.",
  "Forms available at www.souharda.coop, KSSFCL Head Office, Divisional Offices (Bengaluru, Mysuru, Belagavi, Kalaburagi), District Offices, and RICM (near Devegowda Petrol Bunk, Padmanabhanagar, Bengaluru).",
];

const FEE_ROWS = [
  { label: "Application Fee (₹ 100 + 18% GST)", amount: "₹ 118" },
  { label: "Course Fee (₹ 8,000 + 18% GST)", amount: "₹ 9,440" },
];

export default function EducationPage() {
  const pathname = usePathname() || "/education";
  const normalizedPath =
    pathname.length > 1 && pathname.endsWith("/")
      ? pathname.slice(0, -1)
      : pathname;

  const header = EDUCATION_HEADERS[normalizedPath] ?? {
    badge: "Co-operative Education Wing",
    title: "Diploma in Co-operation & Banking Management",
    subtitle:
      "8th Batch (Starting 01 August 2026) — Karnataka State Souharda Federal Co-operative Ltd.",
  };

  const scrollToSyllabus = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const el = document.getElementById("course-syllabus");
    el?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-slate-100 text-slate-800 pb-14">
      {/* Education Section Banner */}
      <section className="relative bg-[#173b2c] text-white py-11 px-4 sm:px-6 lg:px-8 overflow-hidden border-b-2 border-amber-400">
        <div
          className="absolute inset-0 opacity-15 pointer-events-none"
          style={{
            backgroundImage:
              "radial-gradient(#d1fae5 1px, transparent 1px), radial-gradient(#064e3b 1px, #173b2c 1px)",
            backgroundSize: "28px 28px",
            backgroundPosition: "0 0, 14px 14px",
          }}
        />
        <div className="relative max-w-5xl mx-auto text-center">
          <span className="inline-block text-[11px] font-semibold uppercase tracking-widest bg-white/10 border border-white/20 text-amber-200 px-3.5 py-1 rounded-full mb-3">
            {header.badge}
          </span>
          <h1 className="text-2xl sm:text-4xl font-extrabold tracking-wide uppercase">
            {header.title}
          </h1>
          <p className="mt-2 text-xs sm:text-sm text-emerald-100/90 max-w-2xl mx-auto">
            {header.subtitle}
          </p>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 -mt-4 space-y-6">
        {/* Hero Course Overview Card */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-5 sm:p-7">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Left Image */}
            <div className="lg:col-span-5 space-y-3">
              <div className="aspect-[4/3] w-full rounded-lg overflow-hidden bg-slate-200 border border-slate-200">
                <img
                  src="/images/education/dcbm-poster-en.jpg"
                  alt="8th Batch DCBM Course - Karnataka State Souharda Federal Co-operative Ltd."
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="bg-slate-50 border border-slate-200 rounded-lg p-3 text-xs text-slate-600">
                <span className="font-semibold text-slate-800">
                  Application to be sent to:{" "}
                </span>
                Karnataka State Souharda Federal Co-operative Limited, Souharda
                Sahakari Soudha, No. 68, 18th Cross, Margosa Road,
                Malleswaram, Bengaluru - 560 055.
              </div>
            </div>

            {/* Right Course Details */}
            <div className="lg:col-span-7 space-y-4">
              <div>
                <span className="inline-block text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded bg-amber-100 text-amber-900">
                  8th Batch • Starting 01 August 2026
                </span>
                <h2 className="mt-2.5 text-xl sm:text-2xl font-extrabold text-slate-900 uppercase">
                  Diploma in Co-operation &amp; Banking Management
                </h2>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                  Redesigned DCBM course for Souharda cooperative employees and
                  youth, conducted by MOU with RICM Bengaluru (a subsidiary of
                  NCCT New Delhi), with certificate and marks card issued by NCCT
                  New Delhi.
                </p>
              </div>

              <div className="bg-amber-50/80 border-l-4 border-amber-400 px-4 py-2.5 rounded-r text-xs sm:text-sm text-slate-700">
                <span className="font-semibold text-slate-900">
                  Eligibility &amp; Career Scope:{" "}
                </span>
                Promotion eligibility for staff working in Souharda
                Cooperatives, employment opportunities in the cooperative field,
                and open to members, directors, and non-member youth.
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap gap-2.5 pt-1">
                <Link
                  href="/regulatory/circulars"
                  className="inline-flex items-center px-4 py-2 rounded-md text-xs sm:text-sm font-semibold bg-emerald-600 text-white hover:bg-emerald-700 transition"
                >
                  View Notification
                </Link>
                <a
                  href="/documents/education/kssfcl_dcbm_application.pdf"
                  download
                  className="inline-flex items-center px-4 py-2 rounded-md text-xs sm:text-sm font-semibold bg-amber-400 text-slate-950 hover:bg-amber-500 transition"
                >
                  Download Application
                </a>
                <a
                  href="/documents/education/dcbm_poster_english.pdf"
                  download
                  className="inline-flex items-center px-4 py-2 rounded-md text-xs sm:text-sm font-semibold border border-slate-300 bg-white text-slate-700 hover:bg-slate-50 transition"
                >
                  Flyer (English PDF)
                </a>
                <a
                  href="/documents/education/dcbm_poster_k.pdf"
                  download
                  className="inline-flex items-center px-4 py-2 rounded-md text-xs sm:text-sm font-semibold border border-slate-300 bg-white text-slate-700 hover:bg-slate-50 transition"
                >
                  Flyer (ಕನ್ನಡ PDF)
                </a>
                <a
                  href="#course-syllabus"
                  onClick={scrollToSyllabus}
                  className="inline-flex items-center px-4 py-2 rounded-md text-xs sm:text-sm font-semibold border border-slate-300 text-slate-700 hover:bg-slate-50 transition"
                >
                  Course Syllabus
                </a>
              </div>

              {/* 3 Stat Boxes */}
              <div className="grid grid-cols-3 gap-3 pt-2">
                <div className="border border-slate-200 rounded-lg p-3 text-center bg-slate-50/60">
                  <div className="text-base sm:text-lg font-extrabold text-slate-900">
                    6 Months
                  </div>
                  <div className="text-[10px] sm:text-xs font-semibold uppercase tracking-wide text-slate-500 mt-0.5">
                    Duration
                  </div>
                </div>
                <div className="border border-slate-200 rounded-lg p-3 text-center bg-slate-50/60">
                  <div className="text-base sm:text-lg font-extrabold text-slate-900">
                    ₹ 9,558
                  </div>
                  <div className="text-[10px] sm:text-xs font-semibold uppercase tracking-wide text-slate-500 mt-0.5">
                    Total Fee (Incl. GST)
                  </div>
                </div>
                <div className="border border-slate-200 rounded-lg p-3 text-center bg-slate-50/60">
                  <div className="text-base sm:text-lg font-extrabold text-slate-900">
                    NCCT New Delhi
                  </div>
                  <div className="text-[10px] sm:text-xs font-semibold uppercase tracking-wide text-slate-500 mt-0.5">
                    Certificate &amp; Marks Card
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Lower Section: Highlights + Syllabus (Left) & Fees/Contacts (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left 8 Columns */}
          <div className="lg:col-span-8 space-y-6">
            {/* Specialities of the Course */}
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-5 sm:p-6">
              <h3 className="text-lg font-bold text-slate-900 mb-3">
                Specialities of the Course
              </h3>
              <ul className="space-y-2 text-xs sm:text-sm text-slate-700 list-disc pl-5">
                {POSTER_HIGHLIGHTS.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </div>

            {/* Course Syllabus */}
            <div
              id="course-syllabus"
              className="bg-white rounded-xl shadow-sm border border-slate-200 p-5 sm:p-6"
            >
              <h3 className="text-lg font-bold text-slate-900 mb-4">
                Course Syllabus
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {SYLLABUS_PAPERS.map((paper) => (
                  <div
                    key={paper.title}
                    className="border border-slate-200 rounded-lg p-4 bg-slate-50/40"
                  >
                    <h4 className="text-sm font-bold text-slate-900">
                      {paper.title}
                    </h4>
                    <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">
                      {paper.description}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-4 bg-amber-50/90 border border-amber-200 rounded-lg px-4 py-3 text-xs text-slate-700">
                <span className="font-bold text-amber-900">
                  Contact Classes:{" "}
                </span>
                6-month DCBM program coordinated with RICM Bengaluru under NCCT
                New Delhi certification.
              </div>
            </div>
          </div>

          {/* Right 4 Columns: Fees Structure + Deadlines & Contacts */}
          <div className="lg:col-span-4 space-y-6">
            {/* Fees Structure Card */}
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
              <div className="bg-amber-400 px-4 py-2.5">
                <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-950">
                  Fees Structure &amp; Payment
                </h3>
              </div>
              <div className="p-4 space-y-2.5 text-xs sm:text-sm">
                {FEE_ROWS.map((row) => (
                  <div
                    key={row.label}
                    className="flex items-center justify-between gap-2 py-1 border-b border-slate-100 last:border-none"
                  >
                    <span className="text-slate-600">{row.label}</span>
                    <span className="font-semibold text-slate-800 shrink-0">
                      {row.amount}
                    </span>
                  </div>
                ))}
                <div className="flex items-center justify-between pt-2 border-t border-slate-300 font-bold text-slate-900">
                  <span>Total Payable</span>
                  <span className="text-emerald-700">₹ 9,558</span>
                </div>
                <div className="pt-2 text-[11px] text-slate-600 space-y-1 bg-slate-50 p-2.5 rounded border border-slate-200">
                  <p className="font-semibold text-slate-800">
                    DD to Karnataka State Souharda Federal Co-operative Ltd.,
                    Bengaluru or Online Payment:
                  </p>
                  <p>IDBI Bank A/C No: 0243102000014173</p>
                  <p>IFSC Code: IBKL0000243 (Malleswaram Branch)</p>
                </div>
              </div>
            </div>

            {/* Submission Deadline & Training Officers */}
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-4 space-y-4">
              <div>
                <h3 className="text-sm font-bold text-slate-900 mb-2">
                  Application Schedule
                </h3>
                <ul className="space-y-2 text-xs">
                  <li className="flex items-center justify-between gap-2 animate-pulse text-rose-700 font-semibold">
                    <span>
                      Last date for submission of application:{" "}
                      <strong>24.07.2026</strong>
                    </span>
                    <span className="shrink-0 text-[10px] font-bold uppercase px-1.5 py-0.5 rounded bg-amber-100 text-amber-900">
                      8th Batch
                    </span>
                  </li>
                  <li>
                    <Link
                      href="/regulatory/circulars"
                      className="text-slate-700 hover:text-blue-700 hover:underline"
                    >
                      View Circulars &amp; Notifications
                    </Link>
                  </li>
                </ul>
              </div>

              <div className="pt-3 border-t border-slate-100 space-y-1.5">
                <h4 className="text-xs font-bold text-slate-800">
                  For More Details
                </h4>
                <p className="text-xs text-slate-600">
                  <strong>Mr. Babu Pathana</strong> (Training Officer):{" "}
                  <a
                    href="tel:9364702063"
                    className="text-blue-700 hover:underline"
                  >
                    9364702063
                  </a>
                </p>
                <p className="text-xs text-slate-600">
                  <strong>Smt. Kavita R</strong> (Training Officer):{" "}
                  <a
                    href="tel:8884466722"
                    className="text-blue-700 hover:underline"
                  >
                    8884466722
                  </a>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}