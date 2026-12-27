'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, Download, FileText, Globe } from 'lucide-react';
import RegulatoryHero, { Breadcrumb } from '@/components/common/RegulatoryHero';
import { useLanguage } from '@/context/LanguageContext';
import type { MysoreElectricalTender } from '@/data/mysoreElectricalTender';

const TENDER_BASE_PATH = '/documents/tenders/2026/dec/mysore-electrical';

const TENDER_FILES = [
  {
    slNo: '01',
    titleEn: 'Proceedings of the Pre-Bid Meeting — Electrical Transformer Installation',
    titleKn: 'ಪೂರ್ವ-ಬಿಡ್ ಸಭೆಯ ನಡಾವಳಿಗಳು — ವಿದ್ಯುತ್ ಪರಿವರ್ತಕ ಅಳವಡಿಕೆ',
    fileName: 'Pre_Bid_Meeting_Proceedings_KSSFCL_Mysore_Transformer_Tenderr.pdf',
    type: 'PDF',
    href: `${TENDER_BASE_PATH}/Pre_Bid_Meeting_Proceedings_KSSFCL_Mysore_Transformer_Tenderr.pdf`,
  },
  {
    slNo: '02',
    titleEn: 'Tender Document — Electrical Works (KSSFCL Mysore)',
    titleKn: 'ಟೆಂಡರ್ ದಾಖಲೆ — ವಿದ್ಯುತ್ ಕಾಮಗಾರಿ (ಮೈಸೂರು)',
    fileName: 'tender-document.docx',
    type: 'DOCX',
    href: `${TENDER_BASE_PATH}/tender-document.docx`,
  },
  {
    slNo: '03',
    titleEn: 'HT Transformer Yard & Earthing Drawing',
    titleKn: 'ಎಚ್‌ಟಿ ಟ್ರಾನ್ಸ್‌ಫಾರ್ಮರ್ ಯಾರ್ಡ್ ಮತ್ತು ಅರ್ಥಿಂಗ್ ನಕ್ಷೆ',
    fileName: 'drawing-ht-transformer-yard.pdf',
    type: 'PDF',
    href: `${TENDER_BASE_PATH}/drawing-ht-transformer-yard.pdf`,
  },
  {
    slNo: '04',
    titleEn: 'Single Line Diagram (SLD)',
    titleKn: 'ಏಕ ರೇಖಾ ನಕ್ಷೆ (SLD)',
    fileName: 'drawing-sld.pdf',
    type: 'PDF',
    href: `${TENDER_BASE_PATH}/drawing-sld.pdf`,
  },
  {
    slNo: '05',
    titleEn: 'Detailed Bill of Quantities (BOQ) for Cost Estimation',
    titleKn: 'ವೆಚ್ಚ ಅಂದಾಜಿನ ವಿವರವಾದ ಪ್ರಮಾಣ ಪಟ್ಟಿ (BOQ)',
    fileName: 'boq-cost-estimation.pdf',
    type: 'PDF',
    href: `${TENDER_BASE_PATH}/boq-cost-estimation.pdf`,
  },
];
interface TenderDetailClientProps {
  tender: MysoreElectricalTender;
}

export default function TenderDetailClient({ tender }: TenderDetailClientProps) {
  const langContext = useLanguage();
  const [localLocale, setLocalLocale] = useState<'en' | 'kn'>(
    langContext?.locale === 'kn' ? 'kn' : 'en'
  );

  const isKn = localLocale === 'kn';
  const tenderRef = tender?.ref ?? 'KSSF/TND/2026/01';
  const title = isKn
    ? tender?.titleKn ?? tender?.titleEn ?? 'Tender Documents'
    : tender?.titleEn ?? tender?.titleKn ?? 'Tender Documents';

  const breadcrumbs: Breadcrumb[] = [
    { label: isKn ? 'ಮುಖಪುಟ' : 'Home', href: '/' },
    { label: isKn ? 'ನಿಯಂತ್ರಕ' : 'Regulatory', href: '/regulatory' },
    { label: isKn ? 'ಟೆಂಡರ್‌ಗಳು' : 'Tenders', href: '/regulatory/tenders' },
    { label: tenderRef },
  ];

  return (
    <main className="min-h-screen bg-slate-50 text-slate-800 font-sans pb-16">
      <RegulatoryHero
        title={title}
        subtitle={`${tenderRef} · ${
          isKn
            ? 'ಸಂಬಂಧಿತ ಟೆಂಡರ್ ದಾಖಲೆಗಳು ಮತ್ತು ನಕ್ಷೆಗಳನ್ನು ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ'
            : 'Download tender documents and technical drawings'
        }`}
        breadcrumbs={breadcrumbs}
        highlightTerm={tenderRef}
      />

      <section className="max-w-6xl mx-auto px-4 sm:px-6 -mt-6 relative z-10 space-y-5">
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm px-5 py-4 flex flex-wrap items-center justify-between gap-3">
          <Link
            href="/regulatory/tenders"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700 hover:underline"
          >
            <ArrowLeft className="w-4 h-4" />
            {isKn ? 'ಟೆಂಡರ್ ಪಟ್ಟಿಗೆ ಹಿಂತಿರುಗಿ' : 'Back to Tenders'}
          </Link>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setLocalLocale(isKn ? 'en' : 'kn')}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border border-slate-300 bg-slate-50 text-slate-700 hover:bg-slate-100"
            >
              <Globe className="w-3.5 h-3.5" />
              {isKn ? 'English' : 'ಕನ್ನಡ'}
            </button>
            <span className="px-3 py-1.5 rounded-lg text-xs font-bold bg-emerald-100 text-emerald-800">
              {tender?.status ?? 'Active'}
            </span>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between gap-3">
            <h2 className="text-sm font-bold text-slate-900 uppercase tracking-wider flex items-center gap-2">
              <FileText className="w-4 h-4 text-blue-700" />
              {isKn ? 'ಡೌನ್‌ಲೋಡ್ ಮಾಡಬಹುದಾದ ದಾಖಲೆಗಳು' : 'Tender Downloads'}
            </h2>
            <span className="text-xs text-slate-500">
              {TENDER_FILES.length} {isKn ? 'ಫೈಲ್‌ಗಳು' : 'files'}
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600 uppercase">
                  <th className="py-3 px-6 w-20">{isKn ? 'ಕ್ರ.ಸಂ' : 'Sl No'}</th>
                  <th className="py-3 px-6">{isKn ? 'ದಾಖಲೆ ವಿವರ' : 'Document'}</th>
                  <th className="py-3 px-6 w-28">{isKn ? 'ವಿಧ' : 'Format'}</th>
                  <th className="py-3 px-6 w-40 text-right">{isKn ? 'ಕ್ರಿಯೆ' : 'Action'}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {TENDER_FILES.map((file) => (
                  <tr key={file.href} className="hover:bg-slate-50/70">
                    <td className="py-4 px-6 font-semibold text-slate-500">{file.slNo}</td>
                    <td className="py-4 px-6">
                      <p className="font-semibold text-slate-900">
                        {isKn ? file.titleKn : file.titleEn}
                      </p>
                      <p className="text-xs text-slate-500 mt-0.5">{file.fileName}</p>
                    </td>
                    <td className="py-4 px-6">
                      <span className="inline-flex px-2.5 py-1 rounded-md text-xs font-bold bg-slate-100 text-slate-700">
                        {file.type}
                      </span>
                    </td>
                    <td className="py-4 px-6 text-right">
                      <a
                        href={file.href}
                        download
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold border border-blue-200 text-blue-700 bg-blue-50/50 hover:bg-blue-100/70 transition-colors"
                      >
                        <Download className="w-3.5 h-3.5" />
                        {isKn ? 'ಡೌನ್‌ಲೋಡ್' : 'Download'}
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </main>
  );
}