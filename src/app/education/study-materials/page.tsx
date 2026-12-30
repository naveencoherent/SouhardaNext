'use client';

import React, { useMemo, useState } from 'react';
import {
  Download,
  FileText,
  Presentation,
  Newspaper,
  Search,
  Scale,
  X,
} from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import EducationHero from '@/components/common/EducationHero';

type MaterialKind = 'powerpoint' | 'pdf' | 'newspaper';

interface DownloadItem {
  id: string;
  titleKn: string;
  titleEn: string;
  formatLabelEn: string;
  formatLabelKn: string;
  icon: MaterialKind;
  fileUrl: string;
}

const BASE_STUDY_MATERIALS_URL = '/documents/study-materials';

const studyDocUrl = (fileName: string) =>
  `${BASE_STUDY_MATERIALS_URL}/${encodeURIComponent(fileName)}`;

const TRAINING_MATERIALS: DownloadItem[] = [
  {
    id: '2-days-director-2026',
    titleKn: '2 ದಿನಗಳ ನಿರ್ದೇಶಕರ ತರಬೇತಿ ಅಧ್ಯಯನ ಸಾಹಿತ್ಯ (2026)',
    titleEn: '2-Days Director Training Study Material (2026)',
    formatLabelEn: 'PDF Manual',
    formatLabelKn: 'ಪಿಡಿಎಫ್ ಕೈಪಿಡಿ',
    icon: 'pdf',
    fileUrl: studyDocUrl('2_days_Director_Trg_study_material_2026.pdf'),
  },
  {
    id: '5-days-study',
    titleKn: ' 5 ದಿನಗಳ ತರಬೇತಿ ಕಾರ್ಯಕ್ರಮದ ಅಧ್ಯಯನ ಸಾಹಿತ್ಯ',
    titleEn: '5-Days Training Study Material',
    formatLabelEn: 'Training Deck / PDF',
    formatLabelKn: 'ತರಬೇತಿ ಪಿಡಿಎಫ್',
    icon: 'pdf',
    fileUrl: studyDocUrl('5_days_study_material.pdf'),
  },
  {
    id: '7-days-banking-2026',
    titleKn: '7 ದಿನಗಳ ಬ್ಯಾಂಕಿಂಗ್ ತರಬೇತಿ ಪುಸ್ತಕ (2026)',
    titleEn: '7-Days Banking Training Book (2026)',
    formatLabelEn: 'PDF Manual',
    formatLabelKn: 'ಪಿಡಿಎಫ್ ಕೈಪಿಡಿ',
    icon: 'pdf',
    fileUrl: studyDocUrl('7_days_banking_training_book_2026.pdf'),
  },
  {
    id: '10-days-banking-2026',
    titleKn: '10 ದಿನಗಳ ಬ್ಯಾಂಕಿಂಗ್ ಪುಸ್ತಕ (2026)',
    titleEn: '10-Days Banking Book (2026)',
    formatLabelEn: 'Banking Module',
    formatLabelKn: 'ಬ್ಯಾಂಕಿಂಗ್ ಘಟಕ',
    icon: 'pdf',
    fileUrl: studyDocUrl('10_days_banking_book_2026.pdf'),
  },
  {
    id: 'yujana-book-2025',
    titleKn: 'ಯುವಜನ ಹಾಗೂ ಸಂವಾದ ಕಾರ್ಯಕ್ರಮದ ಅಧ್ಯಯನ ಸಾಹಿತ್ಯ (2025)',
    titleEn: 'Study Material for Youth and Dialogue Programme (2025)',
    formatLabelEn: 'Program Notes',
    formatLabelKn: 'ಕಾರ್ಯಕ್ರಮ ಟಿಪ್ಪಣಿ',
  icon: 'pdf',
    fileUrl: studyDocUrl('yujana_book_2025.pdf'),
  },
  {
    id: 'financial-discipline-2026',
    titleKn: 'ಆರ್ಥಿಕ ಶಿಸ್ತು ಹಾಗೂ ವ್ಯವಹಾರ ಅಭಿವೃದ್ಧಿ ಯೋಜನೆ ಅಧ್ಯಯನ ಸಾಹಿತ್ಯ',
    titleEn: 'Financial Discipline & Business Development Plan Study Material',
    formatLabelEn: 'Workshop Pack',
    formatLabelKn: 'ಕಾರ್ಯಾಗಾರ ಸಂಪುಟ',
    icon: 'pdf',
    fileUrl: studyDocUrl(
      'ಆರ್ಥಿಕ_ಶಿಸ್ತು_ಹಾಗೂ_ವ್ಯವಹಾರ_ಅಭಿವೃದ್ಧಿ_ಯೋಜನೆ_ಅಧ್ಯಯನ_ಸಾಹಿತ್ಯ.pdf'
    ),
  },

   {
    id: 'loan maangement-2026',
    titleKn: 'ರಾಜ್ಯ ಸೌಹಾರ್ದ ಪಟ್ಟಣ ಸಹಕಾರಿ ಬ್ಯಾಂಕುಗಳ ಅಧಿಕಾರಿಗಳಿಗಾಗಿ ಸಾಲ ನೀಡಿಕೆ ಹಾಗೂ ಸಾಲ ವಸೂಲಾತಿ ನಿರ್ವಹಣೆ ತರಬೇತಿ  ಕಾರ್ಯಕ್ರಮದ ಅಧ್ಯಯನ ಸಾಹಿತ್ಯ',
    titleEn: 'State souharda cooperative loan maangement training study material',
    formatLabelEn: 'Workshop Pack',
    formatLabelKn: 'ಕಾರ್ಯಾಗಾರ ಸಂಪುಟ',
    icon: 'pdf',
    fileUrl: studyDocUrl(
      'state_souharda_cooperative_loand_maangement_training.pdf'
    ),
  },

   {
    id: 'Directors Management-2026',
    titleKn: 'ಪಟ್ಟಣ ಸೌಹಾರ್ದ ಸಹಕಾರಿ ಬ್ಯಾಂಕುಗಳ ಅಧ್ಯಕ್ಷರು, ಉಪಾಧ್ಯಕ್ಷರು ಹಾಗೂ ನಿರ್ದೇಶಕರಿಗಾಗಿ “ಆಡಳಿತ ಪರಿಣಿತಿ ಅಭಿವೃದ್ಧಿ ತರಬೇತಿ” ಹಾಗೂ ಮುಖ್ಯಕಾರ್ಯನಿರ್ವಾಹಕರ ಮತ್ತು ಹಿರಿಯ ಅಧಿಕಾರಿಗಳ “ಉನ್ನತ ಮಟ್ಟದ ಕಾರ್ಯಾಗಾರ”ದ ಅಧ್ಯಯನ ಸಾಹಿತ್ಯ',
    titleEn: ' Souharda Urban Bank President Directors Management Training program study material',
    formatLabelEn: 'Workshop Pack',
    formatLabelKn: 'ಕಾರ್ಯಾಗಾರ ಸಂಪುಟ',
    icon: 'pdf',
    fileUrl: studyDocUrl(
      'pattana_souharda_President_directors_management_training.pdf'
    ),
  },
];

function MaterialIcon({ kind }: { kind: MaterialKind }) {
  switch (kind) {
    case 'powerpoint':
      return <Presentation className="w-5 h-5 text-amber-700" />;
    case 'pdf':
      return <FileText className="w-5 h-5 text-rose-600" />;
    case 'newspaper':
      return <Newspaper className="w-5 h-5 text-emerald-700" />;
  }
}

export default function StudyMaterialPage() {
  const { locale } = useLanguage();
  const isKn = locale === 'kn';
  const [query, setQuery] = useState('');

  const filteredMaterials = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return TRAINING_MATERIALS;
    return TRAINING_MATERIALS.filter(
      (item) =>
        item.titleEn.toLowerCase().includes(q) ||
        item.titleKn.toLowerCase().includes(q) ||
        item.formatLabelEn.toLowerCase().includes(q) ||
        item.formatLabelKn.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <main className="min-h-screen bg-slate-50 text-slate-800">
      <EducationHero
        badgeText={isKn ? 'ಸಹಕಾರ ಶಿಕ್ಷಣ ವಿಭಾಗ' : 'Co-operative Education Wing'}
        title={isKn ? 'ಸಾಮಾನ್ಯ ಅಧ್ಯಯನ ಸಾಹಿತ್ಯ' : 'General Study Materials'}
        subtitle={
          isKn
            ? 'ಸಹಕಾರ ಚಳವಳಿ ಮತ್ತು ಸೌಹಾರ್ದ ಕಾಯ್ದೆಯ ಶೈಕ್ಷಣಿಕ ಸಂಪನ್ಮೂಲಗಳು.'
            : 'Educational resources on the Co-operative Movement and Souharda Act.'
        }
        imageSrc="/souharda/AllAboutKSSFCL_Intro.webp"
      />

      <section className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        {/* Digital Learning & Presentations */}
        <div className="space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-200 pb-3">
            <h2 className="text-xl sm:text-2xl font-bold text-emerald-950">
              {isKn ? 'ಡಿಜಿಟಲ್ ಕಲಿಕೆ ಮತ್ತು ಪ್ರಸ್ತುತಿಗಳು' : 'Digital Learning & Presentations'}
            </h2>

            <div className="relative w-full sm:w-72">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={isKn ? 'ತರಬೇತಿ ಸಾಹಿತ್ಯ ಹುಡುಕಿ...' : 'Filter study materials...'}
                className="w-full pl-9 pr-8 py-2 bg-white border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-700/20 focus:border-emerald-700"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Clear filter"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3">
            {filteredMaterials.length > 0 ? (
              filteredMaterials.map((item) => (
                <a
                  key={item.id}
                  href={item.fileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group bg-white rounded-2xl border border-slate-200/90 p-4 sm:p-5 hover:border-emerald-700/50 hover:shadow-xs transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div className="flex items-start sm:items-center gap-3.5 min-w-0">
                    <div className="w-10 h-10 rounded-xl bg-slate-50 border border-slate-200/80 flex items-center justify-center shrink-0">
                      <MaterialIcon kind={item.icon} />
                    </div>
                    <div className="min-w-0 space-y-1">
                      <span className="inline-block text-[10px] font-extrabold uppercase tracking-wider text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded-md">
                        {isKn ? item.formatLabelKn : item.formatLabelEn}
                      </span>
                      <p className="text-xs sm:text-sm font-semibold text-slate-800 group-hover:text-emerald-950 leading-relaxed">
                        {isKn ? item.titleKn : item.titleEn}
                      </p>
                    </div>
                  </div>

                  <div className="shrink-0 self-end sm:self-center inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-200 bg-slate-50 text-xs font-bold text-slate-800 group-hover:bg-emerald-900 group-hover:text-white group-hover:border-emerald-900 transition-colors">
                    <Download className="w-3.5 h-3.5" />
                    <span>{isKn ? 'ಡೌನ್‌ಲೋಡ್' : 'Download'}</span>
                  </div>
                </a>
              ))
            ) : (
              <div className="bg-white rounded-2xl border border-slate-200 p-8 text-center space-y-2">
                <p className="text-sm font-semibold text-slate-700">
                  {isKn
                    ? 'ಯಾವುದೇ ಅಧ್ಯಯನ ಸಾಹಿತ್ಯ ಕಂಡುಬಂದಿಲ್ಲ.'
                    : 'No study materials match your search.'}
                </p>
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  className="text-xs font-bold text-emerald-800 hover:underline cursor-pointer"
                >
                  {isKn ? 'ಫಿಲ್ಟರ್ ತೆರವುಗೊಳಿಸಿ' : 'Reset search'}
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Statutory & Act Resources */}
        <div className="space-y-6">
          <div className="flex items-center gap-2.5 border-b border-slate-200 pb-3">
            <Scale className="w-5 h-5 text-emerald-800" />
            <h2 className="text-xl sm:text-2xl font-bold text-emerald-950">
              {isKn ? 'ಶಾಸನಬದ್ಧ ಮತ್ತು ಕಾಯ್ದೆ ಸಂಪನ್ಮೂಲಗಳು' : 'Statutory & Act Resources'}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="relative overflow-hidden bg-gradient-to-br from-emerald-950 via-emerald-900 to-slate-900 text-white p-6 sm:p-7 rounded-2xl border border-emerald-800/70 flex flex-col justify-between gap-6 shadow-sm">
              <div className="space-y-2.5">
                <span className="inline-block text-[10px] font-extrabold uppercase tracking-widest px-2.5 py-1 rounded-full bg-amber-400/15 text-amber-300 border border-amber-300/30">
                  {isKn ? 'ಕಡ್ಡಾಯ ಕಾಯ್ದೆ' : 'Primary Legislation'}
                </span>
                <h3 className="text-lg sm:text-xl font-bold text-white">
                  {isKn
                    ? 'ಕರ್ನಾಟಕ ಸೌಹಾರ್ದ ಸಹಕಾರಿ ಕಾಯ್ದೆ, ೧೯೯೭'
                    : 'Souharda Sahakari Act, 1997'}
                </h3>
                <p className="text-xs sm:text-sm text-emerald-100/85 leading-relaxed">
                  {isKn
                    ? 'ಸಂಪೂರ್ಣ ಕಾನೂನು ಚೌಕಟ್ಟು ಮತ್ತು ತಿದ್ದುಪಡಿಗಳು. ಎಲ್ಲಾ ನಿರ್ದೇಶಕರು ಮತ್ತು ಉದ್ಯೋಗಿಗಳಿಗೆ ಕಡ್ಡಾಯ ಮಾಹಿತಿ.'
                    : 'The complete legal framework including all amendments up to date. Essential for all directors and staff.'}
                </p>
              </div>
              <div>
                <a
                  href="/documents/act/The_Karnataka_Souharda_Sahakari_Act1997.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 bg-amber-400 hover:bg-amber-300 text-slate-950 rounded-xl text-xs font-extrabold transition-colors"
                >
                  <Download className="w-4 h-4" />
                  {isKn ? 'ಕಾಯ್ದೆ ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ (ಸಂಪೂರ್ಣ)' : 'Download Act (Full)'}
                </a>
              </div>
            </div>

            <div className="bg-white p-6 sm:p-7 rounded-2xl border border-slate-200 flex flex-col justify-between gap-6 shadow-2xs">
              <div className="space-y-2.5">
                <span className="inline-block text-[10px] font-extrabold uppercase tracking-widest px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200/70">
                  {isKn ? 'ಮಾರ್ಗಸೂಚಿ' : 'Governance Standard'}
                </span>
                <h3 className="text-lg sm:text-xl font-bold text-slate-900">
                  {isKn ? 'ಮಾದರಿ ಉಪನಿಯಮಗಳು (ಬೈಲಾ)' : 'Model Byelaws'}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {isKn
                    ? 'ವೃತ್ತಿಪರ ಆಡಳಿತ ಮತ್ತು ಸ್ವಾಯತ್ತತೆಯನ್ನು ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಲು ಕೆ.ಎಸ್.ಎಸ್.ಎಫ್.ಸಿ.ಎಲ್ ನಿಂದ ರಚಿಸಲಾದ ಮಾದರಿ ಉಪನಿಯಮಗಳು.'
                    : 'Standardized byelaws framed by KSSFCL to ensure professional management and functional autonomy.'}
                </p>
              </div>
              <div>
                <a
                  href="/documents/publications/Model_Bye_Law.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 bg-emerald-900 hover:bg-emerald-950 text-white rounded-xl text-xs font-bold transition-colors"
                >
                  <FileText className="w-4 h-4 text-amber-300" />
                  {isKn ? 'ಉಪನಿಯಮಗಳನ್ನು ವೀಕ್ಷಿಸಿ' : 'View Model Byelaws'}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}