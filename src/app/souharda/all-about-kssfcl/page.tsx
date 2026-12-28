'use client';

import React, { useState, useMemo } from 'react';
import Image from 'next/image';
import PageHero from '@/components/common/PageHero';
import {
  GraduationCap,
  ShieldCheck,
  Network,
  Gavel,
  Users,
  BookOpen,
  BarChart3,
  Handshake,
  UserCheck,
  TrendingUp,
  Rocket,
  Wallet,
  FileCheck,
  RefreshCw,
  Building2,
  Info,
  ExternalLink,
  AlertCircle,
  Search,
  Eye,
  X,
  Calendar,
  FolderOpen,
  FileText,
  Download,
} from 'lucide-react';
import { motion, AnimatePresence, Variants } from 'framer-motion';

type TabType = 'training' | 'supervision' | 'contact' | 'law';

interface SubDocument {
  label: string;
  url: string;
}

interface GBMGroup {
  id: string;
  title: string;
  year: string;
  subDocs: SubDocument[];
}

interface FinancialReportItem {
  id: string;
  yearRange: string;
  title: string;
  fileName: string;
}

// Set to 'true' once PDFs are stored locally under public/documents/
const USE_LOCAL_PDFS = true;

const LOCAL_GBM_BASE = '/documents/gbm';
const LOCAL_FINANCIAL_BASE = '/documents/financialReports';
const EXTERNAL_GBM_BASE = ''; // Legacy souharda.coop/GBM returns 404

const getPdfUrl = (meetingFolder: string, fileName?: string) => {
  if (!fileName) return '';
  if (USE_LOCAL_PDFS) {
    return `${LOCAL_GBM_BASE}/${meetingFolder}/${fileName}`;
  }
  return EXTERNAL_GBM_BASE ? `${EXTERNAL_GBM_BASE}/${meetingFolder}/${fileName}` : '';
};

const getFinancialPdfUrl = (fileName: string) =>
  USE_LOCAL_PDFS ? `${LOCAL_FINANCIAL_BASE}/${fileName}` : '';

// Official GBM repository (ordinals & folder names normalized)
const GBM_GROUPS: GBMGroup[] = [
  {
    id: '25th',
    title: '25th General Body Meeting (25ನೇ ವಾರ್ಷಿಕ ಸಾಮಾನ್ಯ ಸಭೆ)',
    year: '2025',
    subDocs: [
      {
        label: '1. 25ನೇ ವಾರ್ಷಿಕ ಸಾಮಾನ್ಯ ಸಭೆಯ ವರದಿ (25th GB Book)',
        url: getPdfUrl('25thGBM', '25th_GB_BOOK.pdf'),
      },
      {
        label: '2. 25th GB Minutes',
        url: getPdfUrl('25thGBM', 'KSSFCL_25th_GB_Minutes_08_09_2026.pdf'),
      },
    ],
  },
  {
    id: '24th',
    title: '24th General Body Meeting (24ನೇ ವಾರ್ಷಿಕ ಸಾಮಾನ್ಯ ಸಭೆ)',
    year: '2024',
    subDocs: [
      {
        label: '1. 24ನೇ ವಾರ್ಷಿಕ ಸಾಮಾನ್ಯ ಸಭೆಯ ವರದಿ (24th GB Book)',
        url: getPdfUrl('24thGBM', '24th_GB_BOOK.pdf'),
      },
      {
        label: '2. 24th GB Minutes',
        url: getPdfUrl('24thGBM', 'KSSFCL_24th_GB_Minutes_08_09_2026.pdf'),
      },
    ],
  },
  {
    id: '23rd',
    title: '23rd General Body Meeting (23ನೇ ವಾರ್ಷಿಕ ಸಾಮಾನ್ಯ ಸಭೆ)',
    year: '2023',
    subDocs: [
      {
        label: '1. 23ನೇ ವಾರ್ಷಿಕ ಸಾಮಾನ್ಯ ಸಭೆಯ ವರದಿ (23rd GB Book)',
        url: getPdfUrl('23rdGBM', '23rd_GB_BOOK.pdf'),
      },
    ],
  },
  {
    id: '22nd',
    title: '22nd General Body Meeting (22ನೇ ವಾರ್ಷಿಕ ಸಾಮಾನ್ಯ ಸಭೆ)',
    year: '2022',
    subDocs: [
      {
        label: '1. 22ನೇ ವಾರ್ಷಿಕ ಸಾಮಾನ್ಯ ಸಭೆಯ ವರದಿ (22nd GB Book)',
        url: getPdfUrl('22ndGBM', '22nd_GB_BOOK.pdf'),
      },
      {
        label: '2. 22nd GB Minutes',
        url: getPdfUrl('22ndGBM', 'KSSFCL_22nd_GB_Minutes_08_09_2026.pdf'),
      },
    ],
  },
  {
    id: '21st',
    title: '21st General Body Meeting (21ನೇ ವಾರ್ಷಿಕ ಸಾಮಾನ್ಯ ಸಭೆ)',
    year: '2021',
    subDocs: [
      {
        label: '1. 21ನೇ ವಾರ್ಷಿಕ ಸಾಮಾನ್ಯ ಸಭೆಯ ವರದಿ (21st GB Book)',
        url: getPdfUrl('21stGBM', '21stGB_BOOK.pdf'),
      },
    ],
  },
  {
    id: '20th',
    title: '20th General Body Meeting (20ನೇ ವಾರ್ಷಿಕ ಸಾಮಾನ್ಯ ಸಭೆ)',
    year: '2020',
    subDocs: [
      {
        label: '1. 20ನೇ ವಾರ್ಷಿಕ ಸಾಮಾನ್ಯ ಸಭೆಯ ವರದಿ (20th GB Book)',
        url: getPdfUrl('20thGBM', '20th_GB_BOOK.pdf'),
      },
    ],
  },
  {
    id: '19th',
    title: '19th General Body Meeting (19ನೇ ವಾರ್ಷಿಕ ಸಾಮಾನ್ಯ ಸಭೆ)',
    year: '2019',
    subDocs: [
      {
        label: '1. 19ನೇ ವಾರ್ಷಿಕ ಸಾಮಾನ್ಯ ಸಭೆಯ ವರದಿ (19th GB Book)',
        url: getPdfUrl('19thGBM', '19th_GB_BOOK.pdf'),
      },
    ],
  },
  {
    id: '18th',
    title: '18th General Body Meeting (18ನೇ ವಾರ್ಷಿಕ ಸಾಮಾನ್ಯ ಸಭೆ)',
    year: '2018',
    subDocs: [
      {
        label: '1. 18ನೇ ವಾರ್ಷಿಕ ಸಾಮಾನ್ಯ ಸಭೆಯ ವರದಿ (18th GB Book)',
        url: getPdfUrl('18thGBM', '18th_GB_BOOK.pdf'),
      },
    ],
  },
  {
    id: '17th',
    title: '17th General Body Meeting (17ನೇ ವಾರ್ಷಿಕ ಸಾಮಾನ್ಯ ಸಭೆ)',
    year: '2017',
    subDocs: [
      {
        label: '1. 17ನೇ ವಾರ್ಷಿಕ ಸಾಮಾನ್ಯ ಸಭೆಯ ವರದಿ (17th GB Book)',
        url: getPdfUrl('17thGBM', '17th_GB_BOOK.pdf'),
      },
    ],
  },
  {
    id: '16th',
    title: '16th General Body Meeting (16ನೇ ವಾರ್ಷಿಕ ಸಾಮಾನ್ಯ ಸಭೆ)',
    year: '2016',
    subDocs: [
      {
        label: '1. 16ನೇ ವಾರ್ಷಿಕ ಸಾಮಾನ್ಯ ಸಭೆಯ ವರದಿ (16th GB Book)',
        url: getPdfUrl('16thGBM', '16th_GB_BOOK.pdf'),
      },
    ],
  },
  {
    id: '15th',
    title: '15th General Body Meeting (15ನೇ ವಾರ್ಷಿಕ ಸಾಮಾನ್ಯ ಸಭೆ)',
    year: '2015',
    subDocs: [
      {
        label: '1. 15ನೇ ವಾರ್ಷಿಕ ಸಾಮಾನ್ಯ ಸಭೆಯ ವರದಿ (15th GB Book)',
        url: getPdfUrl('15thGBM', '15th_GB_BOOK.pdf'),
      },
    ],
  },
  {
    id: '14th',
    title: '14th General Body Meeting (14ನೇ ವಾರ್ಷಿಕ ಸಾಮಾನ್ಯ ಸಭೆ)',
    year: '2014',
    subDocs: [
      {
        label: '1. 14ನೇ ವಾರ್ಷಿಕ ಸಾಮಾನ್ಯ ಸಭೆಯ ವರದಿ (14th GB Book)',
        url: getPdfUrl('14thGBM', '14th_GB_BOOK.pdf'),
      },
    ],
  },
  {
    id: '13th',
    title: '13th General Body Meeting (13ನೇ ವಾರ್ಷಿಕ ಸಾಮಾನ್ಯ ಸಭೆ)',
    year: '2013',
    subDocs: [
      {
        label: '1. 13ನೇ ವಾರ್ಷಿಕ ಸಾಮಾನ್ಯ ಸಭೆಯ ವರದಿ (13th GB Book)',
        url: getPdfUrl('13thGBM', '13th_GB_BOOK.pdf'),
      },
    ],
  },
  {
    id: '12th',
    title: '12th General Body Meeting (12ನೇ ವಾರ್ಷಿಕ ಸಾಮಾನ್ಯ ಸಭೆ)',
    year: '2012',
    subDocs: [
      {
        label: '1. 12ನೇ ವಾರ್ಷಿಕ ಸಾಮಾನ್ಯ ಸಭೆಯ ವರದಿ (12th GB Book)',
        url: getPdfUrl('12thGBM', '12th_GB_BOOK.pdf'),
      },
    ],
  },
];

// Financial Reports (migrated from Audit Reports on Publications)
const FINANCIAL_REPORTS: FinancialReportItem[] = [
  { id: '2008-2009', yearRange: '2008-2009', title: 'Financial Report 2008-2009', fileName: 'Audit_Report_2008-2009.pdf' },
  { id: '2009-2010', yearRange: '2009-2010', title: 'Financial Report 2009-2010', fileName: 'Audit_Report_2009-2010.pdf' },
  { id: '2010-2011', yearRange: '2010-2011', title: 'Financial Report 2010-2011', fileName: 'Audit_Report_2010-2011.pdf' },
  { id: '2011-2012', yearRange: '2011-2012', title: 'Financial Report 2011-2012', fileName: 'Audit_Report_2011-2012.pdf' },
];

// Typed Animation Variants (Defined outside the component)
const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.05 },
  },
};

const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function AllAboutKSSFCLPage() {
  const [activeTab, setActiveTab] = useState<TabType>('training');

  // Document Hub States
  const [searchQuery, setSearchQuery] = useState('');
  const [financialSearchQuery, setFinancialSearchQuery] = useState('');
  const [activeGroupModal, setActiveGroupModal] = useState<GBMGroup | null>(null);
  const [activePdfModal, setActivePdfModal] = useState<{ title: string; url: string } | null>(null);

  const filteredGroups = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    return GBM_GROUPS.filter(
      (group) => !q || group.title.toLowerCase().includes(q) || group.year.includes(q)
    );
  }, [searchQuery]);

  const filteredFinancialReports = useMemo(() => {
    const q = financialSearchQuery.toLowerCase().trim();
    return FINANCIAL_REPORTS.filter(
      (item) =>
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.yearRange.toLowerCase().includes(q)
    );
  }, [financialSearchQuery]);

  return (
    <div
      className="min-h-screen text-slate-800 font-sans selection:bg-amber-100 selection:text-amber-900 bg-white relative"
      style={{
        backgroundImage: `
          linear-gradient(to right, #e2e8f0 1px, transparent 1px),
          linear-gradient(to bottom, #e2e8f0 1px, transparent 1px)
        `,
        backgroundSize: '24px 24px',
        backgroundPosition: '0 0',
      }}
    >
      {/* ---------------- 1. HERO HEADER ---------------- */}
      <PageHero
        themeColor="blue"
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'About KSSFCL', href: '/about' },
          { label: 'Overview' },
        ]}
        title="ALL ABOUT KSSFCL"
        subtitle="Empowering Karnataka's New Generation of Autonomous Cooperatives."
      />

      {/* ---------------- 2. WELCOME / INTRO SECTION ---------------- */}
      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={staggerContainer}
        className="py-16 md:py-24 border-b border-slate-200/80 bg-white/70 backdrop-blur-sm"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <motion.div variants={fadeInUp} className="lg:col-span-6 flex justify-center">
              <div className="relative w-full max-w-lg rounded-2xl overflow-hidden shadow-2xl border border-slate-100 group bg-white">
                <Image
                  src="/images/home/AllAboutKSSFCL_Intro.webp"
                  alt="KSSFCL Introduction"
                  width={600}
                  height={450}
                  className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
            </motion.div>

            <motion.div variants={fadeInUp} className="lg:col-span-6 space-y-5">
              <span className="text-xs font-bold text-[#2B3E6B] tracking-widest uppercase bg-white/90 px-3 py-1 rounded-full border border-slate-200 shadow-sm">
                Empowering Karnataka’s New Generation of Cooperatives
              </span>

              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#C68A16] uppercase tracking-tight leading-tight">
                Souharda: Harmony in Cooperation
              </h2>

              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                Based in Bengaluru, the capital city of Karnataka, KSSFCL is the regulatory and apex body for cooperatives registered under the <strong>Karnataka Souharda Sahakari Act, 1997</strong>. Unlike traditional cooperatives, &quot;Souharda&quot; cooperatives are designed to be more autonomous, self-reliant, and self-regulated.
              </p>

              <div className="p-4 bg-amber-50/90 border-l-4 border-[#C68A16] rounded-r-xl border border-amber-200/60 shadow-sm backdrop-blur-sm">
                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                  <strong className="text-slate-900">Purpose:</strong> It acts as a statutory body to oversee, promote, and protect the interests of Souharda cooperatives in Karnataka. Membership is mandatory for any cooperative registered under the 1997 Act.
                </p>
              </div>

              <div className="grid grid-cols-3 gap-4 pt-2">
                <div className="bg-white/90 backdrop-blur-sm p-3.5 rounded-xl border border-slate-200/80 text-center shadow-sm">
                  <span className="block text-lg sm:text-2xl font-black text-[#2B3E6B]">6,100+</span>
                  <span className="text-[11px] font-medium text-slate-500 uppercase">Cooperatives</span>
                </div>
                <div className="bg-white/90 backdrop-blur-sm p-3.5 rounded-xl border border-slate-200/80 text-center shadow-sm">
                  <span className="block text-lg sm:text-2xl font-black text-[#2B3E6B]">₹77k Cr+</span>
                  <span className="text-[11px] font-medium text-slate-500 uppercase">Turnover</span>
                </div>
                <div className="bg-white/90 backdrop-blur-sm p-3.5 rounded-xl border border-slate-200/80 text-center shadow-sm">
                  <span className="block text-lg sm:text-2xl font-black text-[#2B3E6B]">₹43.7k Cr</span>
                  <span className="text-[11px] font-medium text-slate-500 uppercase">Deposits</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </motion.section>

      {/* ---------------- 3. KEY RESPONSIBILITIES (TABBED SECTION) ---------------- */}
      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
        variants={staggerContainer}
        className="py-20 px-4 sm:px-6 lg:px-8 relative bg-gradient-to-b from-[#7A8692] via-[#2C353D] to-[#1A2026] text-white shadow-inner"
      >
        <div className="max-w-6xl mx-auto space-y-10">
          <motion.div variants={fadeInUp} className="text-center space-y-3">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight uppercase">
              ಸಂಯುಕ್ತ ಸಹಕಾರಿಯ ಪ್ರಮುಖ ಜವಾಬ್ದಾರಿಗಳು
            </h2>
            <div className="w-20 h-1 bg-[#E5A93C] mx-auto rounded-full" />
            <p className="text-xs sm:text-sm text-slate-300 font-medium">
              Key Responsibilities & Functions of the Federal Cooperative
            </p>
          </motion.div>

          <motion.div variants={fadeInUp} role="tablist" className="flex flex-wrap justify-center gap-3">
            {[
              { id: 'training' as const, label: 'ತರಬೇತಿ', icon: GraduationCap },
              { id: 'supervision' as const, label: 'ಮೇಲ್ವಿಚಾರಣೆ', icon: ShieldCheck },
              { id: 'contact' as const, label: 'ಸಂಪರ್ಕ & ನಿಧಿ', icon: Network },
              { id: 'law' as const, label: 'ಕಾನೂನು', icon: Gavel },
            ].map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all duration-300 border ${
                    isActive
                      ? 'bg-[#E5A93C] text-slate-900 border-[#E5A93C] shadow-lg shadow-amber-500/20 scale-105'
                      : 'bg-white/10 text-white border-white/20 hover:bg-white/20'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </motion.div>

          <div className="bg-white/95 backdrop-blur-md rounded-2xl p-6 sm:p-8 text-slate-800 shadow-2xl border border-white/20 min-h-[280px]">
            <AnimatePresence mode="wait">
              {activeTab === 'training' && (
                <motion.div
                  key="training"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                  className="space-y-6"
                >
                  <h3 className="text-xl font-bold text-[#C68A16] border-b border-slate-200 pb-3">
                    ತರಬೇತಿ ಮತ್ತು ಪ್ರಚಾರ (Training & Promotion)
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="flex gap-4 p-4 rounded-xl bg-slate-50 border border-slate-200/80">
                      <div className="p-2.5 rounded-lg bg-[#2B3E6B] text-white shrink-0 h-fit">
                        <Users className="w-5 h-5" />
                      </div>
                      <div>
                        <strong className="text-sm text-slate-900 block mb-1">ಪ್ರವರ್ತನೆ ಮತ್ತು ಸಂಘಟನೆ</strong>
                        <p className="text-xs text-slate-600 leading-relaxed">ಸಹಕಾರಿಗಳನ್ನು ಪ್ರವರ್ತಿಸುವುದು, ಸಂಘಟಿಸುವುದು ಹಾಗೂ ಈ ಉದ್ದೇಶಕ್ಕಾಗಿ ಮಾದರಿ ಉಪವಿಧಿಗಳನ್ನು ರಚಿಸುವುದು.</p>
                      </div>
                    </div>

                    <div className="flex gap-4 p-4 rounded-xl bg-slate-50 border border-slate-200/80">
                      <div className="p-2.5 rounded-lg bg-[#2B3E6B] text-white shrink-0 h-fit">
                        <BookOpen className="w-5 h-5" />
                      </div>
                      <div>
                        <strong className="text-sm text-slate-900 block mb-1">ಶಿಕ್ಷಣ ಮತ್ತು ತಿಳುವಳಿಕೆ</strong>
                        <p className="text-xs text-slate-600 leading-relaxed">ಸಹಕಾರ ತರಬೇತಿ, ಶಿಕ್ಷಣ ಹಾಗೂ ತಿಳುವಳಿಕೆ ನೀಡುವುದು ಮತ್ತು ಸಹಕಾರ ತತ್ವಗಳನ್ನು ಪ್ರಚಾರ ಮಾಡುವುದು.</p>
                      </div>
                    </div>

                    <div className="flex gap-4 p-4 rounded-xl bg-slate-50 border border-slate-200/80">
                      <div className="p-2.5 rounded-lg bg-[#2B3E6B] text-white shrink-0 h-fit">
                        <BarChart3 className="w-5 h-5" />
                      </div>
                      <div>
                        <strong className="text-sm text-slate-900 block mb-1">ಸಂಶೋಧನೆ ಮತ್ತು ಯೋಜನೆ</strong>
                        <p className="text-xs text-slate-600 leading-relaxed">ಸಂಶೋಧನೆ ಹಾಗೂ ಮೌಲ್ಯಮಾಪನವನ್ನು ಕೈಗೊಳ್ಳುವುದು ಮತ್ತು ಸದಸ್ಯ ಸಹಕಾರಿಗಳಿಗಾಗಿ ಅಭಿವೃದ್ಧಿ ಯೋಜನೆಗಳನ್ನು ಸಿದ್ಧಪಡಿಸುವುದು.</p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {activeTab === 'supervision' && (
                <motion.div
                  key="supervision"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                  className="space-y-6"
                >
                  <h3 className="text-xl font-bold text-[#C68A16] border-b border-slate-200 pb-3">
                    ಮೇಲ್ವಿಚಾರಣೆ ಮತ್ತು ನಿಯಂತ್ರಣ (Supervision & Governance)
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="flex gap-4 p-4 rounded-xl bg-slate-50 border border-slate-200/80">
                      <div className="p-2.5 rounded-lg bg-[#2B3E6B] text-white shrink-0 h-fit">
                        <Handshake className="w-5 h-5" />
                      </div>
                      <div>
                        <strong className="text-sm text-slate-900 block mb-1">ಸೌಹಾರ್ದ ಸಂಬಂಧ</strong>
                        <p className="text-xs text-slate-600 leading-relaxed">ಸದಸ್ಯ ಸಹಕಾರಿಗಳ ನಡುವೆ ಸೌಹಾರ್ದ ಸಂಬಂಧವನ್ನು ಕಲ್ಪಿಸುವುದು ಮತ್ತು ಸಮನ್ವಯತೆ ಸಾಧಿಸುವುದು.</p>
                      </div>
                    </div>

                    <div className="flex gap-4 p-4 rounded-xl bg-slate-50 border border-slate-200/80">
                      <div className="p-2.5 rounded-lg bg-[#2B3E6B] text-white shrink-0 h-fit">
                        <UserCheck className="w-5 h-5" />
                      </div>
                      <div>
                        <strong className="text-sm text-slate-900 block mb-1">ನಿರ್ದೇಶಕರ ನಿಯಂತ್ರಣ</strong>
                        <p className="text-xs text-slate-600 leading-relaxed">ಅರ್ಹತೆ ಕಳೆದುಕೊಂಡ ಅಥವಾ ನಿಯಮ ಉಲ್ಲಂಘಿಸಿದ ಸಹಕಾರಿಯ ನಿರ್ದೇಶಕರನ್ನು ಕಾನೂನುಬದ್ಧವಾಗಿ ತೆಗೆದುಹಾಕುವುದು.</p>
                      </div>
                    </div>

                    <div className="flex gap-4 p-4 rounded-xl bg-slate-50 border border-slate-200/80">
                      <div className="p-2.5 rounded-lg bg-[#2B3E6B] text-white shrink-0 h-fit">
                        <TrendingUp className="w-5 h-5" />
                      </div>
                      <div>
                        <strong className="text-sm text-slate-900 block mb-1">ವ್ಯವಸ್ಥಾಪನಾ ಅಭಿವೃದ್ಧಿ</strong>
                        <p className="text-xs text-slate-600 leading-relaxed">ಸದಸ್ಯ ಸಹಕಾರಿಗಳಿಗೆ ಆಧುನಿಕ ವ್ಯವಸ್ಥಾಪನಾ ಅಭಿವೃದ್ಧಿ ಸೇವೆಗಳನ್ನು ಮತ್ತು ತಾಂತ್ರಿಕ ನೆರವು ಕಲ್ಪಿಸುವುದು.</p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {activeTab === 'contact' && (
                <motion.div
                  key="contact"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                  className="space-y-6"
                >
                  <h3 className="text-xl font-bold text-[#C68A16] border-b border-slate-200 pb-3">
                    ಸಂಪರ್ಕ ಮತ್ತು ನಿಧಿ ನಿರ್ವಹಣೆ (Liaison & Fund Management)
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="flex gap-4 p-4 rounded-xl bg-slate-50 border border-slate-200/80">
                      <div className="p-2.5 rounded-lg bg-[#2B3E6B] text-white shrink-0 h-fit">
                        <Rocket className="w-5 h-5" />
                      </div>
                      <div>
                        <strong className="text-sm text-slate-900 block mb-1">ಹೊಸ ಉದ್ದಿಮೆಗಳು</strong>
                        <p className="text-xs text-slate-600 leading-relaxed">ಹೊಸ ರೂಪದ ಸಹಕಾರಿ ಉದ್ದಿಮೆಗಳನ್ನು ಉತ್ತೇಜಿಸುವುದು ಮತ್ತು ಯುವ ಪೀಳಿಗೆಯನ್ನು ಪ್ರೋತ್ಸಾಹಿಸುವುದು.</p>
                      </div>
                    </div>

                    <div className="flex gap-4 p-4 rounded-xl bg-slate-50 border border-slate-200/80">
                      <div className="p-2.5 rounded-lg bg-[#2B3E6B] text-white shrink-0 h-fit">
                        <Wallet className="w-5 h-5" />
                      </div>
                      <div>
                        <strong className="text-sm text-slate-900 block mb-1">ಶಿಕ್ಷಣ ನಿಧಿ</strong>
                        <p className="text-xs text-slate-600 leading-relaxed">ಸಹಕಾರಿ ಶಿಕ್ಷಣ ನಿಧಿಯನ್ನು ಸಂಗ್ರಹಿಸಿ, ಅದನ್ನು ವ್ಯವಸ್ಥಿತವಾಗಿ ಅಭಿವೃದ್ಧಿ ಕೆಲಸಗಳಿಗೆ ಬಳಸಿಕೊಳ್ಳುವುದು.</p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {activeTab === 'law' && (
                <motion.div
                  key="law"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                  className="space-y-6"
                >
                  <h3 className="text-xl font-bold text-[#C68A16] border-b border-slate-200 pb-3">
                    ಕಾನೂನು ಮತ್ತು ಸಲಹೆ (Legal Advisory & Auditing)
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="flex gap-4 p-4 rounded-xl bg-slate-50 border border-slate-200/80">
                      <div className="p-2.5 rounded-lg bg-[#2B3E6B] text-white shrink-0 h-fit">
                        <Gavel className="w-5 h-5" />
                      </div>
                      <div>
                        <strong className="text-sm text-slate-900 block mb-1">ವಿಶೇಷ ಸಭೆಗಳು</strong>
                        <p className="text-xs text-slate-600 leading-relaxed">ಸೌಹಾರ್ದ ಕಾಯ್ದೆ ಕಲಂ 30.2 ರಡಿಯಲ್ಲಿ ಸದಸ್ಯರ ಹಿತರಕ್ಷಣೆಗಾಗಿ ವಿಶೇಷ ಸಾಮಾನ್ಯ ಸಭೆಯನ್ನು ನಡೆಸುವುದು.</p>
                      </div>
                    </div>

                    <div className="flex gap-4 p-4 rounded-xl bg-slate-50 border border-slate-200/80">
                      <div className="p-2.5 rounded-lg bg-[#2B3E6B] text-white shrink-0 h-fit">
                        <FileCheck className="w-5 h-5" />
                      </div>
                      <div>
                        <strong className="text-sm text-slate-900 block mb-1">ಲೆಕ್ಕ ಪರಿಶೋಧನೆ</strong>
                        <p className="text-xs text-slate-600 leading-relaxed">ಅನುಭವಿ ಲೆಕ್ಕ ಪರಿಶೋಧಕರ ಹಾಗೂ ಚಾರ್ಟೆರ್ಡ್ ಅಕೌಂಟೆಂಟರ ಅಧಿಕೃತ ಪಟ್ಟಿಯನ್ನು ಸಿದ್ಧಪಡಿಸುವುದು.</p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </motion.section>
{/* ---------------- 4. TYPES OF MEMBERSHIP ---------------- */}
<motion.section
  initial="hidden"
  whileInView="visible"
  viewport={{ once: true, amount: 0.15 }}
  variants={staggerContainer}
  className="py-20 border-t border-slate-200/80 bg-white/70 backdrop-blur-sm"
>
  {/* ...existing Types of Membership content... */}
</motion.section>

      {/* ---------------- 5. GENERAL BODY MEETING (GBM) REPOSITORY ---------------- */}
      <motion.section
        id="gbm-hub"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
        variants={staggerContainer}
        className="py-20 border-t border-slate-200/80 bg-white relative overflow-hidden"
        style={{
          backgroundImage: `
            linear-gradient(to right, #e2e8f0 1px, transparent 1px),
            linear-gradient(to bottom, #e2e8f0 1px, transparent 1px)
          `,
          backgroundSize: '24px 24px',
          backgroundPosition: '0 0',
        }}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 relative z-10">
          <motion.div variants={fadeInUp} className="text-center space-y-2 max-w-3xl mx-auto">
            <span className="text-[11px] font-extrabold text-[#2B3E6B] uppercase tracking-widest bg-blue-50/90 backdrop-blur-sm px-3.5 py-1.5 rounded-full border border-blue-200/80 shadow-sm inline-block">
              STATUTORY REPOSITORY & RECENT PROCEEDINGS
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#C68A16] uppercase tracking-tight">
              ಸಾಮಾನ್ಯ ಸಭೆಯ ವರದಿಗಳ ಸಂಗ್ರಹ <span className="text-[#1D61FF]">(GBM Hub)</span>
            </h2>
            <div className="w-16 h-1 bg-[#C68A16] mx-auto rounded-full" />
            <p className="text-xs sm:text-sm text-slate-600 font-medium pt-1">
              Select any General Body Meeting below to view its complete list of reports, proceedings, notifications, and voter lists.
            </p>
          </motion.div>

          {/* Nudi Engine Helper Banner */}
          <motion.div
            variants={fadeInUp}
            className="bg-amber-50/90 border border-amber-300/80 rounded-xl p-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs sm:text-sm text-slate-800 shadow-sm backdrop-blur-sm"
          >
            <div className="flex items-center gap-3">
              <AlertCircle className="w-5 h-5 text-[#C68A16] flex-shrink-0" />
              <span>
                <strong>ಕನ್ನಡ ವರದಿಗಳನ್ನು ವೀಕ್ಷಿಸಲು:</strong> ನುಡಿ (Nudi) ತಂತ್ರಾಂಶದ ಅಗತ್ಯವಿದ್ದಲ್ಲಿ ಇಲ್ಲಿ ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ.
              </span>
            </div>
            <a
              href="https://souharda.coop/nudi.html"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 bg-[#C68A16] hover:bg-amber-600 text-white font-bold px-3.5 py-1.5 rounded-lg transition text-xs whitespace-nowrap flex-shrink-0"
            >
              <span>Download Nudi</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </motion.div>

          {/* Search Bar */}
          <motion.div variants={fadeInUp} className="max-w-md mx-auto relative">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search meeting by name or year (e.g. 25th, 2024)..."
              className="w-full pl-10 pr-9 py-2.5 text-xs sm:text-sm bg-white/90 backdrop-blur-md border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1D61FF] text-slate-800 transition shadow-sm"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </motion.div>

          {/* GBM Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredGroups.map((group) => (
              <button
                key={group.id}
                type="button"
                onClick={() => setActiveGroupModal(group)}
                className="text-left bg-white/95 hover:bg-white rounded-2xl p-5 border border-slate-200 hover:border-[#1D61FF] shadow-sm hover:shadow-md transition-all flex flex-col justify-between gap-4 group"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs font-bold text-[#2B3E6B]">
                    <span className="inline-flex items-center gap-1.5 bg-blue-50 px-2.5 py-1 rounded-md border border-blue-100">
                      <Calendar className="w-3.5 h-3.5" />
                      {group.year}
                    </span>
                    <span className="text-slate-400">{group.subDocs.length} docs</span>
                  </div>
                  <h3 className="text-sm sm:text-base font-bold text-slate-900 group-hover:text-[#1D61FF] transition-colors">
                    {group.title}
                  </h3>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#C68A16]">
                  <FolderOpen className="w-4 h-4" />
                  Open Documents
                </span>
              </button>
            ))}
          </div>
        </div>
      </motion.section>

      {/* ---------------- 6. FINANCIAL REPORTS REPOSITORY ---------------- */}
      <motion.section
        id="financial-reports"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
        variants={staggerContainer}
        className="py-20 border-t border-slate-200/80 bg-white/85 backdrop-blur-sm"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <motion.div variants={fadeInUp} className="text-center space-y-2 max-w-3xl mx-auto">
            <span className="text-[11px] font-extrabold text-[#2B3E6B] uppercase tracking-widest bg-emerald-50 px-3.5 py-1.5 rounded-full border border-emerald-200 inline-block">
              STATUTORY FINANCIAL DISCLOSURES
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#C68A16] uppercase tracking-tight">
              Financial Reports <span className="text-emerald-700">(ಹಣಕಾಸು ವರದಿಗಳು)</span>
            </h2>
            <div className="w-16 h-1 bg-emerald-600 mx-auto rounded-full" />
            <p className="text-xs sm:text-sm text-slate-600 font-medium">
              Annual financial and audit reports of KSSFCL (stored under /documents/financialReports/).
            </p>
          </motion.div>

          <motion.div variants={fadeInUp} className="max-w-md mx-auto relative">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={financialSearchQuery}
              onChange={(e) => setFinancialSearchQuery(e.target.value)}
              placeholder="Search financial reports by year (e.g. 2008-2009)..."
              className="w-full pl-10 pr-9 py-2.5 text-xs sm:text-sm bg-white border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-600 text-slate-800 shadow-sm"
            />
            {financialSearchQuery && (
              <button
                type="button"
                onClick={() => setFinancialSearchQuery('')}
                aria-label="Clear financial report search"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </motion.div>

          <div className="space-y-3">
            {filteredFinancialReports.map((report) => {
              const url = getFinancialPdfUrl(report.fileName);
              return (
                <div
                  key={report.id}
                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-xl border border-slate-200 bg-white px-5 py-4 shadow-sm"
                >
                  <div className="flex items-start gap-3">
                    <div className="p-2.5 rounded-lg bg-emerald-50 text-emerald-700 border border-emerald-200 shrink-0">
                      <FileText className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-[11px] font-bold uppercase tracking-wider text-emerald-700">
                        FINANCIAL • {report.yearRange}
                      </div>
                      <div className="text-sm sm:text-base font-bold text-slate-900">
                        {report.title}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 self-end sm:self-center">
                    {url && (
                      <>
                        <button
                          type="button"
                          onClick={() => setActivePdfModal({ title: report.title, url })}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition"
                        >
                          <Eye className="w-3.5 h-3.5" />
                          <span>Preview</span>
                        </button>
                        <a
                          href={url}
                          download
                          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-900 hover:bg-slate-50 transition"
                        >
                          <Download className="w-3.5 h-3.5" />
                          <span>Download PDF</span>
                        </a>
                      </>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </motion.section>

      {/* ---------------- GBM GROUP MODAL ---------------- */}
      <AnimatePresence>
        {activeGroupModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-slate-200 space-y-4"
            >
              <div className="flex items-start justify-between gap-4 border-b border-slate-100 pb-3">
                <div>
                  <span className="text-xs font-bold text-[#2B3E6B] uppercase">
                    Year {activeGroupModal.year}
                  </span>
                  <h3 className="text-lg font-bold text-slate-900">
                    {activeGroupModal.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveGroupModal(null)}
                  aria-label="Close modal"
                  className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-2.5">
                {activeGroupModal.subDocs.map((doc) => (
                  <div
                    key={doc.label}
                    className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 p-3.5"
                  >
                    <span className="text-xs sm:text-sm font-medium text-slate-800">
                      {doc.label}
                    </span>
                    {doc.url && (
                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() =>
                            setActivePdfModal({ title: doc.label, url: doc.url })
                          }
                          className="inline-flex items-center gap-1 rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                        >
                          <Eye className="w-3.5 h-3.5" />
                          Preview
                        </button>
                        <a
                          href={doc.url}
                          download
                          className="inline-flex items-center gap-1 rounded-lg bg-[#2B3E6B] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#1f2e52]"
                        >
                          <Download className="w-3.5 h-3.5" />
                          PDF
                        </a>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ---------------- PDF PREVIEW MODAL ---------------- */}
      <AnimatePresence>
        {activePdfModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/75 backdrop-blur-sm p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              className="bg-white rounded-2xl max-w-5xl w-full h-[85vh] flex flex-col overflow-hidden shadow-2xl border border-slate-200"
            >
              <div className="flex items-center justify-between gap-4 px-5 py-3.5 border-b border-slate-200">
                <h3 className="text-sm sm:text-base font-bold text-slate-900 truncate">
                  {activePdfModal.title}
                </h3>
                <div className="flex items-center gap-2 shrink-0">
                  <a
                    href={activePdfModal.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    Open in Tab
                  </a>
                  <button
                    type="button"
                    onClick={() => setActivePdfModal(null)}
                    aria-label="Close PDF preview"
                    className="p-1.5 rounded-lg text-slate-500 hover:text-slate-800 hover:bg-slate-100"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>
              <iframe
                src={activePdfModal.url}
                title={activePdfModal.title}
                className="w-full flex-1 bg-slate-100"
              />
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}