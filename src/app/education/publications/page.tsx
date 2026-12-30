'use client';

import EducationHero from '@/components/common/EducationHero';
import { useLanguage } from '@/context/LanguageContext';
import React, { useMemo, useState } from 'react';
import {
  AlertCircle,
  Archive,
  BookOpen,
  Download,
  ExternalLink,
  FileText,
  FolderKanban,
  Gavel,
  HeartHandshake,
  Scale,
  Search,
  ShieldCheck,
  X,
} from 'lucide-react';

type PublicationCategory =
  | 'All'
  | 'Publications'
  | 'Judgements'
  | 'GBM'
  | 'Circulars'
  | 'Act Books'
  | 'Yashasvini'
  | 'Formats';

interface SubDocument {
  labelEn: string;
  labelKn: string;
  url: string;
  ready?: boolean;
}

interface GBMGroup {
  id: string;
  titleEn: string;
  titleKn: string;
  year: string;
  subDocs: SubDocument[];
}

interface PublicationItem {
  id: string;
  tagEn: string;
  tagKn: string;
  titleEn: string;
  titleKn: string;
  category: Exclude<PublicationCategory, 'All'>;
  fileType: 'PDF' | 'DOC' | 'XLSX';
  url: string;
}

const CATEGORIES: PublicationCategory[] = [
  'All',
  'Publications',
  'Judgements',
  'GBM',
  'Circulars',
  'Act Books',
  'Yashasvini',
  'Formats',
];

const CATEGORY_LABELS: Record<PublicationCategory, { en: string; kn: string }> = {
  All: { en: 'All', kn: 'ಎಲ್ಲಾ' },
  Publications: { en: 'Publications', kn: 'ಪ್ರಕಟಣೆಗಳು' },
  Judgements: { en: 'Judgements', kn: 'ತೀರ್ಪುಗಳು' },
  GBM: { en: 'GBM', kn: 'ಸಾಮಾನ್ಯ ಸಭೆ (GBM)' },
  Circulars: { en: 'Circulars', kn: 'ಸುತ್ತೋಲೆಗಳು' },
  'Act Books': { en: 'Act Books', kn: 'ಕಾಯ್ದೆ ಪುಸ್ತಕಗಳು' },
  Yashasvini: { en: 'Yashasvini', kn: 'ಯಶಸ್ವಿನಿ' },
  Formats: { en: 'Formats', kn: 'ನಮೂನೆಗಳು' },
};

const USE_LOCAL_PDFS = true;
const LOCAL_GBM_BASE = '/documents/gbm';
const READY_GBM_FOLDERS = new Set<string>([
  '25thGBM',
  '24thGBM',
  '23rdGBM',
  '22ndGBM',
  '21stGBM',
  '20thGBM',
  '19thGBM',
  '18thGBM',
  '17thGBM',
  '16thGBM',
  '15thGBM',
  '14thGBM',
  '13thGBM',
  '12thGBM',
]);

const getPdfUrl = (meetingFolder: string, fileName?: string) =>
  fileName && USE_LOCAL_PDFS ? `${LOCAL_GBM_BASE}/${meetingFolder}/${fileName}` : '';

const LOCAL_CIRCULARS_BASE = '/documents/circulars';
const getCircularUrl = (fileName?: string) =>
  fileName ? `${LOCAL_CIRCULARS_BASE}/${encodeURIComponent(fileName)}` : '';

const LOCAL_ACT_BASE = '/documents/act';
const getActPdfUrl = (fileName?: string) =>
  fileName ? `${LOCAL_ACT_BASE}/${encodeURIComponent(fileName)}` : '';

const LOCAL_YASHASVINI_BASE = '/documents/yashasvini';
const getYashasviniUrl = (fileName?: string) =>
  fileName ? `${LOCAL_YASHASVINI_BASE}/${encodeURIComponent(fileName)}` : '';

const LOCAL_FORMATS_BASE = '/documents/formats';
const getFormatUrl = (fileName?: string) =>
  fileName ? `${LOCAL_FORMATS_BASE}/${encodeURIComponent(fileName)}` : '';

const LOCAL_PUBLICATIONS_BASE = '/documents/publications';
const getPublicationUrl = (fileName: string) =>
  `${LOCAL_PUBLICATIONS_BASE}/${encodeURIComponent(fileName)}`;
const getJudgementUrl = (fileName: string) =>
  `${LOCAL_PUBLICATIONS_BASE}/judgements/${encodeURIComponent(fileName)}`;

const GBM_GROUPS: GBMGroup[] = [
  {
    id: '25th',
    titleEn: '25th General Body Meeting',
    titleKn: '25ನೇ ವಾರ್ಷಿಕ ಸಾಮಾನ್ಯ ಸಭೆ',
    year: '2025',
    subDocs: [
      {
        labelEn: '1. 25th GB Book',
        labelKn: '1. 25ನೇ ವಾರ್ಷಿಕ ಸಾಮಾನ್ಯ ಸಭೆಯ ವರದಿ',
        url: getPdfUrl('25thGBM', '25th_GB_BOOK.pdf'),
        ready: true,
      },
      {
        labelEn: '2. 25th GB Minutes',
        labelKn: '2. 25ನೇ ಸಾಮಾನ್ಯ ಸಭೆಯ ನಡಾವಳಿ',
        url: getPdfUrl('25thGBM', 'KSSFCL_25th_GB_Minutes_08_09_2026.pdf'),
        ready: true,
      },
    ],
  },
  {
    id: '24th',
    titleEn: '24th General Body Meeting',
    titleKn: '24ನೇ ವಾರ್ಷಿಕ ಸಾಮಾನ್ಯ ಸಭೆ',
    year: '2024',
    subDocs: [
      {
        labelEn: '1. 24th GB Book',
        labelKn: '1. 24ನೇ ವಾರ್ಷಿಕ ಸಾಮಾನ್ಯ ಸಭೆಯ ವರದಿ',
        url: getPdfUrl('24thGBM', '24th_GB_BOOK.pdf'),
      },
      {
        labelEn: '2. 24th GB Minutes',
        labelKn: '2. 24ನೇ ಸಾಮಾನ್ಯ ಸಭೆಯ ನಡಾವಳಿ',
        url: getPdfUrl('24thGBM', 'KSSFCL_24th_GB_Minutes_08_09_2026.pdf'),
      },
    ],
  },
  {
    id: '23rd',
    titleEn: '23rd General Body Meeting',
    titleKn: '23ನೇ ವಾರ್ಷಿಕ ಸಾಮಾನ್ಯ ಸಭೆ',
    year: '2023',
    subDocs: [
      {
        labelEn: '1. 23rd GB Book',
        labelKn: '1. 23ನೇ ವಾರ್ಷಿಕ ಸಾಮಾನ್ಯ ಸಭೆಯ ವರದಿ',
        url: getPdfUrl('23rdGBM', '23rd_GB_BOOK.pdf'),
      },
    ],
  },
  {
    id: '22nd',
    titleEn: '22nd General Body Meeting',
    titleKn: '22ನೇ ವಾರ್ಷಿಕ ಸಾಮಾನ್ಯ ಸಭೆ',
    year: '2022',
    subDocs: [
      {
        labelEn: '1. 22nd GB Book',
        labelKn: '1. 22ನೇ ವಾರ್ಷಿಕ ಸಾಮಾನ್ಯ ಸಭೆಯ ವರದಿ',
        url: getPdfUrl('22ndGBM', '22nd_GB_BOOK.pdf'),
      },
      {
        labelEn: '2. 22nd GB Minutes',
        labelKn: '2. 22ನೇ ಸಾಮಾನ್ಯ ಸಭೆಯ ನಡಾವಳಿ',
        url: getPdfUrl('22ndGBM', 'KSSFCL_22nd_GB_Minutes.pdf'),
      },
    ],
  },
  {
    id: '21st',
    titleEn: '21st General Body Meeting',
    titleKn: '21ನೇ ವಾರ್ಷಿಕ ಸಾಮಾನ್ಯ ಸಭೆ',
    year: '2021',
    subDocs: [
      {
        labelEn: '1. 21st GB Book',
        labelKn: '1. 21ನೇ ವಾರ್ಷಿಕ ಸಾಮಾನ್ಯ ಸಭೆಯ ವರದಿ',
        url: getPdfUrl('21stGBM', '21stGB_BOOK.pdf'),
      },
    ],
  },
  {
    id: '20th',
    titleEn: '20th General Body Meeting',
    titleKn: '20ನೇ ವಾರ್ಷಿಕ ಸಾಮಾನ್ಯ ಸಭೆ',
    year: '2020',
    subDocs: [
      {
        labelEn: '1. 20th GB Book',
        labelKn: '1. 20ನೇ ವಾರ್ಷಿಕ ಸಾಮಾನ್ಯ ಸಭೆಯ ವರದಿ',
        url: getPdfUrl('20thGBM', '20th_GB_BOOK.pdf'),
      },
    ],
  },
  {
    id: '19th',
    titleEn: '19th General Body Meeting',
    titleKn: '19ನೇ ವಾರ್ಷಿಕ ಸಾಮಾನ್ಯ ಸಭೆ',
    year: '2019',
    subDocs: [
      {
        labelEn: '1. 19th GB Book',
        labelKn: '1. 19ನೇ ವಾರ್ಷಿಕ ಸಾಮಾನ್ಯ ಸಭೆಯ ವರದಿ',
        url: getPdfUrl('19thGBM', '19th_GB_BOOK.pdf'),
      },
    ],
  },
  {
    id: '18th',
    titleEn: '18th General Body Meeting',
    titleKn: '18ನೇ ವಾರ್ಷಿಕ ಸಾಮಾನ್ಯ ಸಭೆ',
    year: '2018',
    subDocs: [
      {
        labelEn: '1. 18th GB Book',
        labelKn: '1. 18ನೇ ವಾರ್ಷಿಕ ಸಾಮಾನ್ಯ ಸಭೆಯ ವರದಿ',
        url: getPdfUrl('18thGBM', '18th_GB_BOOK.pdf'),
      },
    ],
  },
  {
    id: '17th',
    titleEn: '17th General Body Meeting',
    titleKn: '17ನೇ ವಾರ್ಷಿಕ ಸಾಮಾನ್ಯ ಸಭೆ',
    year: '2017',
    subDocs: [
      {
        labelEn: '1. 17th GB Book',
        labelKn: '1. 17ನೇ ವಾರ್ಷಿಕ ಸಾಮಾನ್ಯ ಸಭೆಯ ವರದಿ',
        url: getPdfUrl('17thGBM', '17th_GB_BOOK.pdf'),
      },
    ],
  },
  {
    id: '16th',
    titleEn: '16th General Body Meeting',
    titleKn: '16ನೇ ವಾರ್ಷಿಕ ಸಾಮಾನ್ಯ ಸಭೆ',
    year: '2016',
    subDocs: [
      {
        labelEn: '1. 16th GB Book',
        labelKn: '1. 16ನೇ ವಾರ್ಷಿಕ ಸಾಮಾನ್ಯ ಸಭೆಯ ವರದಿ',
        url: getPdfUrl('16thGBM', '16th_GB_BOOK.pdf'),
      },
    ],
  },
  {
    id: '15th',
    titleEn: '15th General Body Meeting',
    titleKn: '15ನೇ ವಾರ್ಷಿಕ ಸಾಮಾನ್ಯ ಸಭೆ',
    year: '2015',
    subDocs: [
      {
        labelEn: '1. 15th GB Book',
        labelKn: '1. 15ನೇ ವಾರ್ಷಿಕ ಸಾಮಾನ್ಯ ಸಭೆಯ ವರದಿ',
        url: getPdfUrl('15thGBM', '15th_GB_BOOK.pdf'),
      },
    ],
  },
  {
    id: '14th',
    titleEn: '14th General Body Meeting',
    titleKn: '14ನೇ ವಾರ್ಷಿಕ ಸಾಮಾನ್ಯ ಸಭೆ',
    year: '2014',
    subDocs: [
      {
        labelEn: '1. 14th GB Book',
        labelKn: '1. 14ನೇ ವಾರ್ಷಿಕ ಸಾಮಾನ್ಯ ಸಭೆಯ ವರದಿ',
        url: getPdfUrl('14thGBM', '14th_GB_BOOK.pdf'),
      },
    ],
  },
  {
    id: '13th',
    titleEn: '13th General Body Meeting',
    titleKn: '13ನೇ ವಾರ್ಷಿಕ ಸಾಮಾನ್ಯ ಸಭೆ',
    year: '2013',
    subDocs: [
      {
        labelEn: '1. 13th GB Book',
        labelKn: '1. 13ನೇ ವಾರ್ಷಿಕ ಸಾಮಾನ್ಯ ಸಭೆಯ ವರದಿ',
        url: getPdfUrl('13thGBM', '13th_GB_BOOK.pdf'),
      },
    ],
  },
  {
    id: '12th',
    titleEn: '12th General Body Meeting',
    titleKn: '12ನೇ ವಾರ್ಷಿಕ ಸಾಮಾನ್ಯ ಸಭೆ',
    year: '2012',
    subDocs: [
      {
        labelEn: '1. 12th GB Book',
        labelKn: '1. 12ನೇ ವಾರ್ಷಿಕ ಸಾಮಾನ್ಯ ಸಭೆಯ ವರದಿ',
        url: getPdfUrl('12thGBM', '12th_GB_BOOK.pdf'),
      },
    ],
  },
];

const GBM_PUBLICATIONS: PublicationItem[] = GBM_GROUPS.flatMap((group) =>
  group.subDocs.map((doc, idx) => {
    const folderMatch = doc.url.match(/\/documents\/gbm\/([^/]+)\//);
    const folder = folderMatch?.[1] ?? '';
    const isReady = Boolean(doc.ready || READY_GBM_FOLDERS.has(folder));

    return {
      id: `gbm-${group.id}-${idx}`,
      tagEn: `${group.year} • GBM`,
      tagKn: `${group.year} • ಸಾಮಾನ್ಯ ಸಭೆ`,
      titleEn: `${group.titleEn} — ${doc.labelEn}`,
      titleKn: `${group.titleKn} — ${doc.labelKn}`,
      category: 'GBM',
      fileType: 'PDF',
      url: isReady ? doc.url : '',
    };
  })
);

const OTHER_PUBLICATIONS: PublicationItem[] = [
  {
    id: 'act-kn',
    tagEn: 'KANNADA ACT BOOK',
    tagKn: 'ಕನ್ನಡ ಕಾಯ್ದೆ ಪುಸ್ತಕ',
    titleEn: 'Karnataka Souharda Sahakari Act Book (Kannada)',
    titleKn: 'ಕರ್ನಾಟಕ ಸೌಹಾರ್ದ ಸಹಕಾರಿ ಕಾಯ್ದೆ ಪುಸ್ತಕ (ಕನ್ನಡ)',
    category: 'Act Books',
    fileType: 'PDF',
    url: getActPdfUrl('kannada_act_book.pdf'),
  },
  {
    id: 'act-upavidhi-2026',
    tagEn: 'BYE-LAW AMENDMENT • 2026',
    tagKn: 'ಉಪವಿಧಿ ತಿದ್ದುಪಡಿ • 2026',
    titleEn: 'Bye-Law Amendment Approval Order',
    titleKn: 'ಸಂಯುಕ್ತ ಸಹಕಾರಿಯ ಉಪವಿಧಿ ತಿದ್ದುಪಡಿ ಪ್ರತಿ',
    category: 'Act Books',
    fileType: 'PDF',
    url: getActPdfUrl('Upavidhi_Thiddupadi_Souharda.pdf'),
  },
  {
    id: 'act-byelaw-kn',
    tagEn: 'BYE-LAW AMENDMENTS',
    tagKn: 'ಉಪವಿಧಿ ತಿದ್ದುಪಡಿಗಳು',
    titleEn: 'Bye-Law Amendments Points (Kannada)',
    titleKn: 'ಉಪವಿಧಿ ತಿದ್ದುಪಡಿ ಅಂಶಗಳು (ಕನ್ನಡ)',
    category: 'Act Books',
    fileType: 'PDF',
    url: getActPdfUrl('Byelaw_Amendments_Points_kannada1.pdf'),
  },
  {
    id: 'act-amend-points-docx',
    tagEn: 'ACT AMENDMENTS',
    tagKn: 'ಕಾಯ್ದೆ ತಿದ್ದುಪಡಿಗಳು',
    titleEn: 'Act Amendment Points (DOCX)',
    titleKn: 'ಕಾಯ್ದೆ ತಿದ್ದುಪಡಿ ಅಂಶಗಳು (DOCX)',
    category: 'Formats',
    fileType: 'DOC',
    url: getActPdfUrl('Act Amendement Points.docx'),
  },
  {
    id: 'act-en',
    tagEn: 'ENGLISH ACT BOOK',
    tagKn: 'ಇಂಗ್ಲಿಷ್ ಕಾಯ್ದೆ ಪುಸ್ತಕ',
    titleEn: 'Karnataka Souharda Sahakari Act Book (English)',
    titleKn: 'ಕರ್ನಾಟಕ ಸೌಹಾರ್ದ ಸಹಕಾರಿ ಕಾಯ್ದೆ ಪುಸ್ತಕ (ಇಂಗ್ಲಿಷ್)',
    category: 'Act Books',
    fileType: 'PDF',
    url: getActPdfUrl('english_Act_book.pdf'),
  },
  {
    id: 'act-1997',
    tagEn: 'PRINCIPAL ACT • 1997',
    tagKn: 'ಮೂಲ ಕಾಯ್ದೆ • 1997',
    titleEn: 'The Karnataka Souharda Sahakari Act, 1997',
    titleKn: 'ಕರ್ನಾಟಕ ಸೌಹಾರ್ದ ಸಹಕಾರಿ ಕಾಯ್ದೆ, 1997',
    category: 'Act Books',
    fileType: 'PDF',
    url: getActPdfUrl('The_Karnataka_Souharda_Sahakari_Act1997.pdf'),
  },
  {
    id: 'act-2012',
    tagEn: 'AMENDMENT ACT • 2012',
    tagKn: 'ತಿದ್ದುಪಡಿ ಕಾಯ್ದೆ • 2012',
    titleEn: 'Souharda Act Amendment - 2012',
    titleKn: 'ಸೌಹಾರ್ದ ಕಾಯ್ದೆ ತಿದ್ದುಪಡಿ - 2012',
    category: 'Act Books',
    fileType: 'PDF',
    url: getActPdfUrl('Souharda_Act_Amendment - 2012..pdf'),
  },
  {
    id: 'act-2014-pdf',
    tagEn: 'AMENDMENT • 2014',
    tagKn: 'ತಿದ್ದುಪಡಿ • 2014',
    titleEn: 'Karnataka Souharda (Amendment) Act 2014 Main Points',
    titleKn: 'ಕರ್ನಾಟಕ ಸೌಹಾರ್ದ (ತಿದ್ದುಪಡಿ) ಕಾಯ್ದೆ 2014 ಮುಖ್ಯ ಅಂಶಗಳು',
    category: 'Act Books',
    fileType: 'PDF',
    url: getActPdfUrl('Karnataka Souharda(Amendment)Act-2014 Main points.pdf'),
  },
  {
    id: 'act-2014-doc',
    tagEn: 'AMENDMENT • 2014',
    tagKn: 'ತಿದ್ದುಪಡಿ • 2014',
    titleEn: 'Karnataka Souharda (Amendment) Act 2014 Main Points (DOC)',
    titleKn: 'ಕರ್ನಾಟಕ ಸೌಹಾರ್ದ (ತಿದ್ದುಪಡಿ) ಕಾಯ್ದೆ 2014 ಮುಖ್ಯ ಅಂಶಗಳು (DOC)',
    category: 'Formats',
    fileType: 'DOC',
    url: getActPdfUrl('Karnataka Souharda(Amendment)Act-2014 Main points.doc'),
  },
  {
    id: 'act-2016',
    tagEn: 'AMENDMENT ACT • 2016',
    tagKn: 'ತಿದ್ದುಪಡಿ ಕಾಯ್ದೆ • 2016',
    titleEn: 'Karnataka Souharda Sahakari Amendment Act 2016',
    titleKn: 'ಕರ್ನಾಟಕ ಸೌಹಾರ್ದ ಸಹಕಾರಿ ತಿದ್ದುಪಡಿ ಕಾಯ್ದೆ 2016',
    category: 'Act Books',
    fileType: 'PDF',
    url: getActPdfUrl('Karnataka_Souharda_Sahakari_Amendment_Act_2016.pdf'),
  },
  {
    id: 'rules-2015-gazette',
    tagEn: 'GAZETTE • 2015',
    tagKn: 'ಗೆಜೆಟ್ • 2015',
    titleEn: 'Gazette Notification of Souharda Rules 2015',
    titleKn: 'ಸೌಹಾರ್ದ ನಿಯಮಗಳು 2015ರ ಗೆಜೆಟ್ ಅಧಿಸೂಚನೆ',
    category: 'Circulars',
    fileType: 'PDF',
    url: getActPdfUrl('g_notification_2015.pdf'),
  },
  {
    id: 'rules-2015-draft',
    tagEn: 'RULES • 2015',
    tagKn: 'ನಿಯಮಗಳು • 2015',
    titleEn: 'Karnataka Souharda Co-op Rules 2015 (Draft)',
    titleKn: 'ಕರ್ನಾಟಕ ಸೌಹಾರ್ದ ಸಹಕಾರಿ ನಿಯಮಗಳು 2015 (ಕರಡು)',
    category: 'Act Books',
    fileType: 'PDF',
    url: getActPdfUrl('karnataka souhardha co-op. rules 2015(draft).pdf'),
  },
  {
    id: 'rules-final',
    tagEn: 'RULES • FINAL',
    tagKn: 'ನಿಯಮಗಳು • ಅಂತಿಮ',
    titleEn: 'Souharda Rules Final Notification',
    titleKn: 'ಸೌಹಾರ್ದ ನಿಯಮಗಳ ಅಂತಿಮ ಅಧಿಸೂಚನೆ',
    category: 'Act Books',
    fileType: 'PDF',
    url: getActPdfUrl('Souharda Rules Final Co 15 CLM 2013.pdf'),
  },
];

const CIRCULAR_PUBLICATIONS: PublicationItem[] = [
  { id: 'circ-acc-place', tagEn: 'ACC • DIRECTORY', tagKn: 'ಎಸಿಸಿ • ನಿರ್ದೇಶಿಕೆ', titleEn: 'ACC Place', titleKn: 'ಎಸಿಸಿ ಸ್ಥಳ', category: 'Circulars', fileType: 'PDF', url: getCircularUrl('ACC Place.pdf') },
  { id: 'circ-acc-center-list', tagEn: 'ACC • DIRECTORY', tagKn: 'ಎಸಿಸಿ • ನಿರ್ದೇಶಿಕೆ', titleEn: 'ACC Center List', titleKn: 'ಎಸಿಸಿ ಕೇಂದ್ರಗಳ ಪಟ್ಟಿ', category: 'Circulars', fileType: 'PDF', url: getCircularUrl('ACC_Center_List.pdf') },
  { id: 'circ-acc-feb-2018', tagEn: 'ACC • FEB 2018', tagKn: 'ಎಸಿಸಿ • ಫೆಬ್ರವರಿ 2018', titleEn: 'ACC Centers List (Till Feb 2018)', titleKn: 'ಎಸಿಸಿ ಕೇಂದ್ರಗಳ ಪಟ್ಟಿ (ಫೆಬ್ರವರಿ 2018 ವರೆಗೆ)', category: 'Circulars', fileType: 'XLSX', url: getCircularUrl('ACC_Centers_List_(TILL_Feb_2018).xlsx') },
  { id: 'circ-acc-may-2018-xlsx', tagEn: 'ACC • MAY 2018', tagKn: 'ಎಸಿಸಿ • ಮೇ 2018', titleEn: 'ACC Centers List (Till May 2018)', titleKn: 'ಎಸಿಸಿ ಕೇಂದ್ರಗಳ ಪಟ್ಟಿ (ಮೇ 2018 ವರೆಗೆ)', category: 'Circulars', fileType: 'XLSX', url: getCircularUrl('ACC_Centers_list_(TILL-May-2018).xlsx') },
  { id: 'circ-acc-aug-2017-xlsx', tagEn: 'ACC • AUG 2017', tagKn: 'ಎಸಿಸಿ • ಆಗಸ್ಟ್ 2017', titleEn: 'ACC Centers List (Aug 2017)', titleKn: 'ಎಸಿಸಿ ಕೇಂದ್ರಗಳ ಪಟ್ಟಿ (ಆಗಸ್ಟ್ 2017)', category: 'Circulars', fileType: 'XLSX', url: getCircularUrl('ACC_Centers_list-AUG2017.xlsx') },
  { id: 'circ-acc-nov-2017', tagEn: 'ACC • NOV 2017', tagKn: 'ಎಸಿಸಿ • ನವೆಂಬರ್ 2017', titleEn: 'ACC Centers List (Till 30th Nov 2017)', titleKn: 'ಎಸಿಸಿ ಕೇಂದ್ರಗಳ ಪಟ್ಟಿ (ನವೆಂಬರ್ 30, 2017 ವರೆಗೆ)', category: 'Circulars', fileType: 'XLSX', url: getCircularUrl('ACC_Centers_list1_(TILL_30TH_NOV_2017).xlsx') },
  { id: 'circ-acc-apr-2019', tagEn: 'ACC • APR 2019', tagKn: 'ಎಸಿಸಿ • ಏಪ್ರಿಲ್ 2019', titleEn: 'ACC Centers List (Till April 2019)', titleKn: 'ಎಸಿಸಿ ಕೇಂದ್ರಗಳ ಪಟ್ಟಿ (ಏಪ್ರಿಲ್ 2019 ವರೆಗೆ)', category: 'Circulars', fileType: 'XLSX', url: getCircularUrl('ACC_Centers_list1_(TILL_APRIL_2019).xlsx') },
  { id: 'circ-acc-jan-2018-xlsx', tagEn: 'ACC • JAN 2018', tagKn: 'ಎಸಿಸಿ • ಜನವರಿ 2018', titleEn: 'ACC Centers List (Till Jan 2018)', titleKn: 'ಎಸಿಸಿ ಕೇಂದ್ರಗಳ ಪಟ್ಟಿ (ಜನವರಿ 2018 ವರೆಗೆ)', category: 'Circulars', fileType: 'XLSX', url: getCircularUrl('ACC_Centers_list1_(TILL_JAN_2018).xlsx') },
  { id: 'circ-acc-may-2018-pdf', tagEn: 'ACC • MAY 2018', tagKn: 'ಎಸಿಸಿ • ಮೇ 2018', titleEn: 'ACC Details as on May 2018', titleKn: 'ಮೇ 2018ರಂತೆ ಎಸಿಸಿ ವಿವರಗಳು', category: 'Circulars', fileType: 'PDF', url: getCircularUrl('ACC_Details_as_on_May_2018.pdf') },
  { id: 'circ-active-list', tagEn: 'CIRCULAR • LIST', tagKn: 'ಸುತ್ತೋಲೆ • ಪಟ್ಟಿ', titleEn: 'Active List', titleKn: 'ಸಕ್ರಿಯ ಪಟ್ಟಿ', category: 'Circulars', fileType: 'XLSX', url: getCircularUrl('Active_list.xlsx') },
  { id: 'circ-app-preservation', tagEn: 'CIRCULAR • POLICY', tagKn: 'ಸುತ್ತೋಲೆ • ನೀತಿ', titleEn: 'Application Preservation', titleKn: 'ಅರ್ಜಿ ಸಂರಕ್ಷಣೆ', category: 'Circulars', fileType: 'PDF', url: getCircularUrl('Application Preservation.pdf') },
  { id: 'circ-aug-2017-pdf', tagEn: 'CIRCULAR • AUG 2017', tagKn: 'ಸುತ್ತೋಲೆ • ಆಗಸ್ಟ್ 2017', titleEn: 'Circular — August 2017', titleKn: 'ಸುತ್ತೋಲೆ — ಆಗಸ್ಟ್ 2017', category: 'Circulars', fileType: 'PDF', url: getCircularUrl('Aug-2017.pdf') },
  { id: 'circ-instructions', tagEn: 'CIRCULAR • GUIDELINES', tagKn: 'ಸುತ್ತೋಲೆ • ಮಾರ್ಗಸೂಚಿ', titleEn: 'Instructions', titleKn: 'ಸೂಚನೆಗಳು', category: 'Circulars', fileType: 'PDF', url: getCircularUrl('instructions.pdf') },
  { id: 'circ-jan-2018-pdf', tagEn: 'CIRCULAR • JAN 2018', tagKn: 'ಸುತ್ತೋಲೆ • ಜನವರಿ 2018', titleEn: 'Circular — January 2018', titleKn: 'ಸುತ್ತೋಲೆ — ಜನವರಿ 2018', category: 'Circulars', fileType: 'PDF', url: getCircularUrl('january-2018.pdf') },
  { id: 'circ-jun-2017', tagEn: 'CIRCULAR • JUN 2017', tagKn: 'ಸುತ್ತೋಲೆ • ಜೂನ್ 2017', titleEn: 'Circular — June 2017', titleKn: 'ಸುತ್ತೋಲೆ — ಜೂನ್ 2017', category: 'Circulars', fileType: 'PDF', url: getCircularUrl('June_2017.pdf') },
  { id: 'circ-mar-2017-xlsx', tagEn: 'CIRCULAR • MAR 2017', tagKn: 'ಸುತ್ತೋಲೆ • ಮಾರ್ಚ್ 2017', titleEn: 'Circular — March 2017 (Sheet)', titleKn: 'ಸುತ್ತೋಲೆ — ಮಾರ್ಚ್ 2017 (ಕೋಷ್ಟಕ)', category: 'Circulars', fileType: 'XLSX', url: getCircularUrl('march_2017.xlsx') },
  { id: 'circ-mar-pdf', tagEn: 'CIRCULAR • MARCH', tagKn: 'ಸುತ್ತೋಲೆ • ಮಾರ್ಚ್', titleEn: 'Circular — March', titleKn: 'ಸುತ್ತೋಲೆ — ಮಾರ್ಚ್', category: 'Circulars', fileType: 'PDF', url: getCircularUrl('March.pdf') },
];

const YASHASVINI_PUBLICATIONS: PublicationItem[] = [
  { id: 'yash-1', tagEn: 'YASHASVINI • DIRECTORY', tagKn: 'ಯಶಸ್ವಿನಿ • ಆದೇಶ', titleEn: '1. Government Order on Re-launching Yashasvini Scheme', titleKn: '1. ಯಶಸ್ವಿನಿ ಯೋಜನೆಯನ್ನು ಮರುಜಾರಿಗೊಳಿಸಿರುವ ಬಗ್ಗೆ ಸರ್ಕಾರದ ಆದೇಶ', category: 'Yashasvini', fileType: 'PDF', url: getYashasviniUrl('1_Government_Order_On_Yashwasini.pdf') },
  { id: 'yash-2', tagEn: 'YASHASVINI • DIRECTORY', tagKn: 'ಯಶಸ್ವಿನಿ • ಆದೇಶ', titleEn: '2. Government Order on Enrolling New Members', titleKn: '2. ಯಶಸ್ವಿನಿ ಯೋಜನೆಗೆ ಹೊಸ ಸದಸ್ಯರನ್ನು ನೋಂದಾಯಿಸುವ ಬಗ್ಗೆ ಸರ್ಕಾರದ ಆದೇಶ', category: 'Yashasvini', fileType: 'PDF', url: getYashasviniUrl('2_NewMember_Government_Order.pdf') },
  { id: 'yash-3', tagEn: 'YASHASVINI • DIRECTORY', tagKn: 'ಯಶಸ್ವಿನಿ • ನಮೂನೆ', titleEn: '3. New Member Registration Form (2022–23)', titleKn: '3. 2022-23 ನೇ ಸಾಲಿಗೆ ಹೊಸ ಸದಸ್ಯರ ನೋಂದಣಿ ನಮೂನೆ', category: 'Yashasvini', fileType: 'PDF', url: getYashasviniUrl('3_2022_23_New_Member_Registration.pdf') },
  { id: 'yash-4', tagEn: 'YASHASVINI • FEB 2018', tagKn: 'ಯಶಸ್ವಿನಿ • ಸುತ್ತೋಲೆ', titleEn: '4. Souharda Cooperative Yashasvini Circular', titleKn: '4. ಸಂಯುಕ್ತ ಸಹಕಾರಿಯ ಯಶಸ್ವಿನಿ ಯೋಜನೆ ಸುತ್ತೋಲೆ', category: 'Yashasvini', fileType: 'PDF', url: getYashasviniUrl('4_Souharda_Cooperative_Yeshwasini.pdf') },
  { id: 'yash-5', tagEn: 'YASHASVINI • FEB 2018', tagKn: 'ಯಶಸ್ವಿನಿ • ಲೇಖನ', titleEn: '5. Yashasvini Scheme Article', titleKn: '5. ಯಶಸ್ವಿನಿ ಯೋಜನೆ ಲೇಖನ', category: 'Yashasvini', fileType: 'PDF', url: getYashasviniUrl('5_YESHASVINI_article.pdf') },
];

const FORMAT_PUBLICATIONS: PublicationItem[] = [
  { id: 'fmt-1', tagEn: 'FORMAT • PDF', tagKn: 'ನಮೂನೆ • PDF', titleEn: 'BFM Format', titleKn: 'BFM ನಮೂನೆ', category: 'Formats', fileType: 'PDF', url: getFormatUrl('BFM.pdf') },
  { id: 'fmt-2', tagEn: 'FORMAT • PDF', tagKn: 'ನಮೂನೆ • PDF', titleEn: 'Board Details Format', titleKn: 'ಆಡಳಿತ ಮಂಡಳಿ ವಿವರ ನಮೂನೆ', category: 'Formats', fileType: 'PDF', url: getFormatUrl('Board_Details.pdf') },
  { id: 'fmt-3', tagEn: 'FORMAT • DOCX', tagKn: 'ನಮೂನೆ • DOCX', titleEn: 'Branch Format', titleKn: 'ಶಾಖೆ ನಮೂನೆ', category: 'Formats', fileType: 'DOC', url: getFormatUrl('Branch_Formate.docx') },
  { id: 'fmt-4', tagEn: 'FORMAT • DOCX', tagKn: 'ನಮೂನೆ • DOCX', titleEn: 'Branch Format (Modified)', titleKn: 'ಶಾಖೆ ನಮೂನೆ (ತಿದ್ದುಪಡಿ)', category: 'Formats', fileType: 'DOC', url: getFormatUrl('Branch_Formate(Modified).docx') },
  { id: 'fmt-5', tagEn: 'FORMAT • PDF', tagKn: 'ನಮೂನೆ • PDF', titleEn: 'Branch 01 Format', titleKn: 'ಶಾಖೆ 01 ನಮೂನೆ', category: 'Formats', fileType: 'PDF', url: getFormatUrl('branch01.pdf') },
  { id: 'fmt-6', tagEn: 'FORMAT • PDF', tagKn: 'ನಮೂನೆ • PDF', titleEn: 'Credit Souharda Format', titleKn: 'ಪತ್ತಿನ ಸೌಹಾರ್ದ ನಮೂನೆ', category: 'Formats', fileType: 'PDF', url: getFormatUrl('Credit_Souharda.pdf') },
  { id: 'fmt-7', tagEn: 'FORMAT • PDF', tagKn: 'ನಮೂನೆ • PDF', titleEn: 'Financial Details Format', titleKn: 'ಹಣಕಾಸು ವಿವರ ನಮೂನೆ', category: 'Formats', fileType: 'PDF', url: getFormatUrl('Financial_details.pdf') },
  { id: 'fmt-8', tagEn: 'FORMAT • PDF', tagKn: 'ನಮೂನೆ • PDF', titleEn: 'Form 2', titleKn: 'ನಮೂನೆ 2', category: 'Formats', fileType: 'PDF', url: getFormatUrl('From_2.pdf') },
  { id: 'fmt-9', tagEn: 'FORMAT • PDF', tagKn: 'ನಮೂನೆ • PDF', titleEn: 'Form 3', titleKn: 'ನಮೂನೆ 3', category: 'Formats', fileType: 'PDF', url: getFormatUrl('From_3.pdf') },
  { id: 'fmt-10', tagEn: 'FORMAT • PDF', tagKn: 'ನಮೂನೆ • PDF', titleEn: 'Half Year Information Format', titleKn: 'ಅರ್ಧ ವಾರ್ಷಿಕ ಮಾಹಿತಿ ನಮೂನೆ', category: 'Formats', fileType: 'PDF', url: getFormatUrl('Half_year_information.pdf') },
  { id: 'fmt-11', tagEn: 'FORMAT • PDF', tagKn: 'ನಮೂನೆ • PDF', titleEn: 'Multipurpose Souharda Format', titleKn: 'ಬಹುಉದ್ದೇಶ ಸೌಹಾರ್ದ ನಮೂನೆ', category: 'Formats', fileType: 'PDF', url: getFormatUrl('Multipurpose_Souharda.pdf') },
];

const PUBLICATIONS_ITEMS: PublicationItem[] = [
  { id: 'pub-kan-act-pdf', tagEn: 'PUBLICATION • PDF', tagKn: 'ಪ್ರಕಟಣೆ • PDF', titleEn: 'Kannada Act Book', titleKn: 'ಕನ್ನಡ ಕಾಯ್ದೆ ಪುಸ್ತಕ', category: 'Publications', fileType: 'PDF', url: getPublicationUrl('kannada_act_book.pdf') },
  { id: 'pub-eng-act-pdf', tagEn: 'PUBLICATION • PDF', tagKn: 'ಪ್ರಕಟಣೆ • PDF', titleEn: 'English Act Book', titleKn: 'ಇಂಗ್ಲಿಷ್ ಕಾಯ್ದೆ ಪುಸ್ತಕ', category: 'Publications', fileType: 'PDF', url: getPublicationUrl('english_Act_book.pdf') },
  { id: 'pub-sahakara-avalokhana', tagEn: 'PUBLICATION • PDF', tagKn: 'ಪ್ರಕಟಣೆ • PDF', titleEn: 'Sahakara Avalokhana', titleKn: 'ಸಹಕಾರ ಅವಲೋಕನ', category: 'Publications', fileType: 'PDF', url: getPublicationUrl('Sahakara_Avalokhana.pdf') },
  { id: 'pub-model-bye-law-pdf', tagEn: 'PUBLICATION • PDF', tagKn: 'ಪ್ರಕಟಣೆ • PDF', titleEn: 'Model Bye-Law', titleKn: 'ಮಾದರಿ ಉಪವಿಧಿ', category: 'Publications', fileType: 'PDF', url: getPublicationUrl('Model_Bye_Law.pdf') },
  { id: 'pub-model-bye-law-jpg', tagEn: 'PUBLICATION • COVER', tagKn: 'ಪ್ರಕಟಣೆ • ಮುಖಪುಟ', titleEn: 'Model Bye-Law (Cover)', titleKn: 'ಮಾದರಿ ಉಪವಿಧಿ (ಮುಖಪುಟ)', category: 'Publications', fileType: 'PDF', url: getPublicationUrl('ModelBylaw.JPG') },
  { id: 'pub-service-rules', tagEn: 'PUBLICATION • PDF', tagKn: 'ಪ್ರಕಟಣೆ • PDF', titleEn: 'Souharda Sahakari Model Service Rules', titleKn: 'ಸೌಹಾರ್ದ ಸಹಕಾರಿ ಮಾದರಿ ಸೇವಾ ನಿಯಮಗಳು', category: 'Publications', fileType: 'PDF', url: getJudgementUrl('09_Souharda_Sahakari_ Model_Service_Rules_compressed.pdf') },
  { id: 'pub-coop-principal', tagEn: 'PUBLICATION • PDF', tagKn: 'ಪ್ರಕಟಣೆ • PDF', titleEn: 'Cooperative Principal Book (Shashidar Yele)', titleKn: 'ಸಹಕಾರ ತತ್ವ ಪುಸ್ತಕ (ಶಶಿಧರ ಯೆಳೆ)', category: 'Publications', fileType: 'PDF', url: getJudgementUrl('05_Cooperative_Principal_Book_Shashidar_yele.pdf') },
  { id: 'pub-sdg-book', tagEn: 'PUBLICATION • PDF', tagKn: 'ಪ್ರಕಟಣೆ • PDF', titleEn: 'Sustainable Development Goals Book', titleKn: 'ಸುಸ್ಥಿರ ಅಭಿವೃದ್ಧಿ ಗುರಿಗಳ ಪುಸ್ತಕ', category: 'Publications', fileType: 'PDF', url: getJudgementUrl('06_Sustainable_Development_Goals_book.pdf') },
  { id: 'pub-ceo-handbook', tagEn: 'PUBLICATION • PDF', tagKn: 'ಪ್ರಕಟಣೆ • PDF', titleEn: 'CEO Handbook', titleKn: 'ಮುಖ್ಯ ಕಾರ್ಯನಿರ್ವಾಹಕ ಕೈಪಿಡಿ', category: 'Publications', fileType: 'PDF', url: getJudgementUrl('08_CEO_Handbook_compressed.pdf') },
  { id: 'pub-estamp-kaipidi', tagEn: 'PUBLICATION • PDF', tagKn: 'ಪ್ರಕಟಣೆ • PDF', titleEn: 'E-Stamp Kaipidi', titleKn: 'ಇ-ಸ್ಟ್ಯಾಂಪ್ ಕೈಪಿಡಿ', category: 'Publications', fileType: 'PDF', url: getJudgementUrl('10_Estamp_Kaipidi_compressed.pdf') },
  { id: 'pub-jannajothi-new', tagEn: 'PUBLICATION • PDF', tagKn: 'ಪ್ರಕಟಣೆ • PDF', titleEn: 'Jannajothi Book (New)', titleKn: 'ಜನಜ್ಯೋತಿ ಪುಸ್ತಕ (ಹೊಸದು)', category: 'Publications', fileType: 'PDF', url: getJudgementUrl('07_Jannajothibook_New.pdf') },
];

const JUDGEMENT_PUBLICATIONS: PublicationItem[] = [
  { id: 'judg-hc-en', tagEn: 'JUDGEMENTS • PDF', tagKn: 'ತೀರ್ಪುಗಳು • PDF', titleEn: 'High Court Judgement Book (English)', titleKn: 'ಹೈಕೋರ್ಟ್ ತೀರ್ಪು ಪುಸ್ತಕ (ಇಂಗ್ಲಿಷ್)', category: 'Judgements', fileType: 'PDF', url: getJudgementUrl('01_High_Court_Judgement_book.pdf') },
  { id: 'judg-it', tagEn: 'JUDGEMENTS • PDF', tagKn: 'ತೀರ್ಪುಗಳು • PDF', titleEn: 'Income Tax Judgement Book', titleKn: 'ಆದಾಯ ತೆರಿಗೆ ತೀರ್ಪು ಪುಸ್ತಕ', category: 'Judgements', fileType: 'PDF', url: getJudgementUrl('02_Income_tax_Judgement_Book.pdf') },
  { id: 'judg-hc-kn', tagEn: 'JUDGEMENTS • PDF', tagKn: 'ತೀರ್ಪುಗಳು • PDF', titleEn: 'High Court Judgement Book (Kannada)', titleKn: 'ಹೈಕೋರ್ಟ್ ತೀರ್ಪು ಪುಸ್ತಕ (ಕನ್ನಡ)', category: 'Judgements', fileType: 'PDF', url: getJudgementUrl('03_High_Court_Judgement_book_Kannada.pdf') },
];

const PUBLICATIONS: PublicationItem[] = [
  ...PUBLICATIONS_ITEMS,
  ...JUDGEMENT_PUBLICATIONS,
  ...GBM_PUBLICATIONS,
  ...OTHER_PUBLICATIONS,
  ...CIRCULAR_PUBLICATIONS,
  ...YASHASVINI_PUBLICATIONS,
  ...FORMAT_PUBLICATIONS,
];

function CategoryIcon({ category }: { category: PublicationItem['category'] }) {
  switch (category) {
    case 'Publications':
      return <BookOpen className="w-5 h-5 text-emerald-700" />;
    case 'Judgements':
      return <Gavel className="w-5 h-5 text-emerald-700" />;
    case 'GBM':
      return <Archive className="w-5 h-5 text-emerald-700" />;
    case 'Circulars':
      return <FileText className="w-5 h-5 text-emerald-700" />;
    case 'Act Books':
      return <Scale className="w-5 h-5 text-emerald-700" />;
    case 'Yashasvini':
      return <HeartHandshake className="w-5 h-5 text-emerald-700" />;
    case 'Formats':
      return <FolderKanban className="w-5 h-5 text-emerald-700" />;
  }
}

export default function PublicationsPage() {
  const { locale } = useLanguage();
  const isKn = locale === 'kn';

  const [selectedCategory, setSelectedCategory] =
    useState<PublicationCategory>('Publications');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredPublications = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return PUBLICATIONS.filter((item) => {
      const matchesCategory =
        selectedCategory === 'All' || item.category === selectedCategory;
      const matchesSearch =
        !q ||
        item.titleEn.toLowerCase().includes(q) ||
        item.titleKn.toLowerCase().includes(q) ||
        item.tagEn.toLowerCase().includes(q) ||
        item.tagKn.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q);
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">
      <EducationHero
        badgeText={isKn ? 'ಜ್ಞಾನ ನಿರ್ವಹಣೆ' : 'Knowledge Management'}
        title={isKn ? 'ಪ್ರಕಟಣೆಗಳು ಮತ್ತು ಸಂಪನ್ಮೂಲಗಳು' : 'Publications & Resources'}
        subtitle={
          isKn
            ? 'ಡಿಜಿಟಲ್ ನಾವೀನ್ಯತೆಯ ಮೂಲಕ ಸಬಲೀಕರಣ'
            : 'Empowering the World through Digital Innovation'
        }
        imageSrc="/souharda/AllAboutKSSFCL_Intro.webp"
      />

      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-5">
        <div className="flex flex-wrap items-center justify-center gap-2">
          {CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition cursor-pointer border ${
                  active
                    ? 'bg-emerald-900 text-white border-emerald-900 shadow-xs'
                    : 'bg-white text-slate-700 border-slate-200 hover:border-emerald-700 hover:text-emerald-900'
                }`}
              >
                {isKn ? CATEGORY_LABELS[category].kn : CATEGORY_LABELS[category].en}
              </button>
            );
          })}
        </div>

        <div className="bg-amber-50 border border-amber-200 rounded-xl px-4 py-3 flex items-center gap-2.5 text-xs sm:text-sm text-amber-950">
          <AlertCircle className="w-4 h-4 text-amber-700 shrink-0" />
          <p>
            {isKn
              ? 'ಕನ್ನಡ ದಾಖಲೆಗಳನ್ನು ಸರಾಗವಾಗಿ ವೀಕ್ಷಿಸಲು ದಯವಿಟ್ಟು '
              : 'To view Kannada Documents seamlessly, please '}
            <a
              href="https://nudityping.com/multi-language-nudi/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold underline hover:text-amber-800 inline-flex items-center gap-1"
            >
              {isKn ? 'ನುಡಿ ತಂತ್ರಾಂಶವನ್ನು ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ' : 'Download Nudi Software'}
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </p>
        </div>

        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={
              isKn
                ? 'ವರದಿಗಳು, ತೀರ್ಪುಗಳು, ಸುತ್ತೋಲೆಗಳು ಅಥವಾ ನಮೂನೆಗಳನ್ನು ಹುಡುಕಿ...'
                : 'Search proceedings, judgements, circulars, act books, or formats...'
            }
            className="w-full pl-10 pr-9 py-2.5 bg-white border border-slate-200 rounded-xl text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-700/20 focus:border-emerald-700"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              aria-label={isKn ? 'ಹುಡುಕಾಟ ಅಳಿಸಿ' : 'Clear search'}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        <div className="space-y-3">
          {filteredPublications.length > 0 ? (
            filteredPublications.map((item) => {
              const isImageCover = /\.(jpe?g|png|webp)$/i.test(item.url);

              return (
                <div
                  key={item.id}
                  className="bg-white rounded-xl border border-slate-200/90 px-4 sm:px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-2xs hover:border-emerald-700/50 transition"
                >
                  <div className="flex items-start sm:items-center gap-3.5 min-w-0">
                    <div className="w-10 h-10 rounded-lg bg-emerald-50 border border-emerald-100 flex items-center justify-center shrink-0">
                      <CategoryIcon category={item.category} />
                    </div>
                    <div className="min-w-0">
                      <span className="block text-[10px] font-extrabold tracking-wider uppercase text-slate-400">
                        {isKn ? item.tagKn : item.tagEn}
                      </span>
                      <h2 className="text-sm sm:text-base font-bold text-slate-900 leading-snug">
                        {isKn ? item.titleKn : item.titleEn}
                      </h2>
                    </div>
                  </div>

                  <div className="shrink-0 self-end sm:self-center">
                    {item.url ? (
                      <a
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        download={item.fileType !== 'PDF' && !isImageCover}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-slate-200 bg-slate-50 hover:bg-emerald-900 hover:text-white hover:border-emerald-900 text-xs font-bold text-slate-800 transition"
                      >
                        <Download className="w-3.5 h-3.5" />
                        <span>
                          {isKn
                            ? `ಡೌನ್‌ಲೋಡ್ ${item.fileType}`
                            : `Download ${item.fileType}`}
                        </span>
                      </a>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-amber-200 bg-amber-50 text-xs font-semibold text-amber-900">
                        <ShieldCheck className="w-3.5 h-3.5" />
                        <span>{isKn ? 'ಅಪ್‌ಲೋಡ್ ಬಾಕಿ ಇದೆ' : 'Pending Upload'}</span>
                      </span>
                    )}
                  </div>
                </div>
              );
            })
          ) : (
            <div className="bg-white rounded-xl border border-slate-200 p-8 text-center space-y-2">
              <p className="text-sm font-semibold text-slate-700">
                {isKn
                  ? 'ನಿಮ್ಮ ಆಯ್ಕೆಗೆ ಹೊಂದಿಕೆಯಾಗುವ ಯಾವುದೇ ಪ್ರಕಟಣೆಗಳಿಲ್ಲ.'
                  : 'No publications match your current filter.'}
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory('Publications');
                  setSearchQuery('');
                }}
                className="text-xs font-bold text-emerald-800 hover:underline cursor-pointer"
              >
                {isKn ? 'ಫಿಲ್ಟರ್ ಮರುಹೊಂದಿಸಿ' : 'Reset filters'}
              </button>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}