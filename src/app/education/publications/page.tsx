'use client';

import React, { useState, useMemo } from 'react';
import {
  FileText,
  Download,
  ExternalLink,
  AlertCircle,
  Search,
  BookOpen,
  Archive,
  Scale,
  ShieldCheck,
  HeartHandshake,
  FolderKanban,
  X,
} from 'lucide-react';

type PublicationCategory =
  | 'All'
  | 'Publications'
  | 'GBM'
  | 'Circulars'
  | 'Act Books'
  | 'Yashasvini'
  | 'Formats';

interface SubDocument {
  label: string;
  url: string;
  ready?: boolean;
}

interface GBMGroup {
  id: string;
  title: string;
  year: string;
  subDocs: SubDocument[];
}

interface PublicationItem {
  id: string;
  tag: string;
  title: string;
category: Exclude<PublicationCategory, 'All'>;
  fileType: 'PDF' | 'DOC' | 'XLSX';
  url: string;
}

const CATEGORIES: PublicationCategory[] = [
  'All',
  'Publications',
  'GBM',
  'Circulars',
  'Act Books',
  'Yashasvini',
  'Formats',
];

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

const GBM_GROUPS: GBMGroup[] = [
  {
    id: '25th',
    title: '25th General Body Meeting (25ನೇ ವಾರ್ಷಿಕ ಸಾಮಾನ್ಯ ಸಭೆ)',
    year: '2025',
    subDocs: [
      {
        label: '1. 25ನೇ ವಾರ್ಷಿಕ ಸಾಮಾನ್ಯ ಸಭೆಯ ವರದಿ (25th GB Book)',
        url: getPdfUrl('25thGBM', '25th_GB_BOOK.pdf'),
        ready: true,
      },
      {
        label: '2. 25th GB Minutes',
        url: getPdfUrl('25thGBM', 'KSSFCL_25th_GB_Minutes_08_09_2026.pdf'),
        ready: true,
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
        url: getPdfUrl('22ndGBM', 'KSSFCL_22nd_GB_Minutes.pdf'),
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

const GBM_PUBLICATIONS: PublicationItem[] = GBM_GROUPS.flatMap((group) =>
  group.subDocs.map((doc, idx) => {
    const folderMatch = doc.url.match(/\/documents\/gbm\/([^/]+)\//);
    const folder = folderMatch?.[1] ?? '';
    const isReady = Boolean(doc.ready || READY_GBM_FOLDERS.has(folder));

    return {
      id: `gbm-${group.id}-${idx}`,
      tag: `${group.year} • GBM`,
      title: `${group.title} — ${doc.label}`,
      category: 'GBM',
      fileType: 'PDF',
      url: isReady ? doc.url : '',
    };
  })
);

const OTHER_PUBLICATIONS: PublicationItem[] = [
  {
    id: 'act-upavidhi-2026',
    tag: 'BYE-LAW AMENDMENT • 2026',
    title: 'ಸಂಯುಕ್ತ ಸಹಕಾರಿಯ ಉಪವಿಧಿ ತಿದ್ದುಪಡಿ ಪ್ರತಿ (Bye-Law Amendment Approval Order)',
    category: 'Act Books',
    fileType: 'PDF',
    url: getActPdfUrl('Upavidhi_Thiddupadi_Souharda.pdf'),
  },
  {
    id: 'act-byelaw-kn',
    tag: 'BYE-LAW AMENDMENTS',
    title: 'Bye-Law Amendments Points (Kannada)',
    category: 'Act Books',
    fileType: 'PDF',
    url: getActPdfUrl('Byelaw_Amendments_Points_kannada1.pdf'),
  },
  {
    id: 'act-amend-points-docx',
    tag: 'ACT AMENDMENTS',
    title: 'Act Amendment Points (DOCX)',
    category: 'Formats',
    fileType: 'DOC',
    url: getActPdfUrl('Act Amendement Points.docx'),
  },
  {
    id: 'act-kn',
    tag: 'KANNADA ACT BOOK',
    title: 'Karnataka Souharda Sahakari Act Book (Kannada)',
    category: 'Act Books',
    fileType: 'PDF',
    url: getActPdfUrl('kannada_act_book.pdf'),
  },
  {
    id: 'act-en',
    tag: 'ENGLISH ACT BOOK',
    title: 'Karnataka Souharda Sahakari Act Book (English)',
    category: 'Act Books',
    fileType: 'PDF',
    url: getActPdfUrl('english_Act_book.pdf'),
  },
  {
    id: 'act-1997',
    tag: 'PRINCIPAL ACT • 1997',
    title: 'The Karnataka Souharda Sahakari Act, 1997',
    category: 'Act Books',
    fileType: 'PDF',
    url: getActPdfUrl('The_Karnataka_Souharda_Sahakari_Act1997.pdf'),
  },
  {
    id: 'act-2012',
    tag: 'AMENDMENT ACT • 2012',
    title: 'Souharda Act Amendment - 2012',
    category: 'Act Books',
    fileType: 'PDF',
    url: getActPdfUrl('Souharda_Act_Amendment - 2012..pdf'),
  },
  {
    id: 'act-2014-pdf',
    tag: 'AMENDMENT • 2014',
    title: 'Karnataka Souharda (Amendment) Act 2014 Main Points',
    category: 'Act Books',
    fileType: 'PDF',
    url: getActPdfUrl('Karnataka Souharda(Amendment)Act-2014 Main points.pdf'),
  },
  {
    id: 'act-2014-doc',
    tag: 'AMENDMENT • 2014',
    title: 'Karnataka Souharda (Amendment) Act 2014 Main Points (DOC)',
    category: 'Formats',
    fileType: 'DOC',
    url: getActPdfUrl('Karnataka Souharda(Amendment)Act-2014 Main points.doc'),
  },
  {
    id: 'act-2016',
    tag: 'AMENDMENT ACT • 2016',
    title: 'Karnataka Souharda Sahakari Amendment Act 2016',
    category: 'Act Books',
    fileType: 'PDF',
    url: getActPdfUrl('Karnataka_Souharda_Sahakari_Amendment_Act_2016.pdf'),
  },
  {
    id: 'rules-2015-gazette',
    tag: 'GAZETTE • 2015',
    title: 'Gazette Notification of Souharda Rules 2015',
    category: 'Circulars',
    fileType: 'PDF',
    url: getActPdfUrl('g_notification_2015.pdf'),
  },
  {
    id: 'rules-2015-draft',
    tag: 'RULES • 2015',
    title: 'Karnataka Souharda Co-op Rules 2015 (Draft)',
    category: 'Act Books',
    fileType: 'PDF',
    url: getActPdfUrl('karnataka souhardha co-op. rules 2015(draft).pdf'),
  },
  {
    id: 'rules-final',
    tag: 'RULES • FINAL',
    title: 'Souharda Rules Final Notification',
    category: 'Act Books',
    fileType: 'PDF',
    url: getActPdfUrl('Souharda Rules Final Co 15 CLM 2013.pdf'),
  },
];

const CIRCULAR_PUBLICATIONS: PublicationItem[] = [
  {
    id: 'circ-acc-place',
    tag: 'ACC • DIRECTORY',
    title: 'ACC Place',
    category: 'Circulars',
    fileType: 'PDF',
    url: getCircularUrl('ACC Place.pdf'),
  },
  {
    id: 'circ-acc-center-list',
    tag: 'ACC • DIRECTORY',
    title: 'ACC Center List',
    category: 'Circulars',
    fileType: 'PDF',
    url: getCircularUrl('ACC_Center_List.pdf'),
  },
  {
    id: 'circ-acc-feb-2018',
    tag: 'ACC • FEB 2018',
    title: 'ACC Centers List (Till Feb 2018)',
    category: 'Circulars',
    fileType: 'XLSX',
    url: getCircularUrl('ACC_Centers_List_(TILL_Feb_2018).xlsx'),
  },
  {
    id: 'circ-acc-may-2018-xlsx',
    tag: 'ACC • MAY 2018',
    title: 'ACC Centers List (Till May 2018)',
    category: 'Circulars',
    fileType: 'XLSX',
    url: getCircularUrl('ACC_Centers_list_(TILL-May-2018).xlsx'),
  },
  {
    id: 'circ-acc-aug-2017-xlsx',
    tag: 'ACC • AUG 2017',
    title: 'ACC Centers List (Aug 2017)',
    category: 'Circulars',
    fileType: 'XLSX',
    url: getCircularUrl('ACC_Centers_list-AUG2017.xlsx'),
  },
  {
    id: 'circ-acc-nov-2017',
    tag: 'ACC • NOV 2017',
    title: 'ACC Centers List (Till 30th Nov 2017)',
    category: 'Circulars',
    fileType: 'XLSX',
    url: getCircularUrl('ACC_Centers_list1_(TILL_30TH_NOV_2017).xlsx'),
  },
  {
    id: 'circ-acc-apr-2019',
    tag: 'ACC • APR 2019',
    title: 'ACC Centers List (Till April 2019)',
    category: 'Circulars',
    fileType: 'XLSX',
    url: getCircularUrl('ACC_Centers_list1_(TILL_APRIL_2019).xlsx'),
  },
  {
    id: 'circ-acc-jan-2018-xlsx',
    tag: 'ACC • JAN 2018',
    title: 'ACC Centers List (Till Jan 2018)',
    category: 'Circulars',
    fileType: 'XLSX',
    url: getCircularUrl('ACC_Centers_list1_(TILL_JAN_2018).xlsx'),
  },
  {
    id: 'circ-acc-may-2018-pdf',
    tag: 'ACC • MAY 2018',
    title: 'ACC Details as on May 2018',
    category: 'Circulars',
    fileType: 'PDF',
    url: getCircularUrl('ACC_Details_as_on_May_2018.pdf'),
  },
  {
    id: 'circ-active-list',
    tag: 'CIRCULAR • LIST',
    title: 'Active List',
    category: 'Circulars',
    fileType: 'XLSX',
    url: getCircularUrl('Active_list.xlsx'),
  },
  {
    id: 'circ-app-preservation',
    tag: 'CIRCULAR • POLICY',
    title: 'Application Preservation',
    category: 'Circulars',
    fileType: 'PDF',
    url: getCircularUrl('Application Preservation.pdf'),
  },
  {
    id: 'circ-aug-2017-pdf',
    tag: 'CIRCULAR • AUG 2017',
    title: 'Circular — August 2017',
    category: 'Circulars',
    fileType: 'PDF',
    url: getCircularUrl('Aug-2017.pdf'),
  },
  {
    id: 'circ-instructions',
    tag: 'CIRCULAR • GUIDELINES',
    title: 'Instructions',
    category: 'Circulars',
    fileType: 'PDF',
    url: getCircularUrl('instructions.pdf'),
  },
  {
    id: 'circ-jan-2018-pdf',
    tag: 'CIRCULAR • JAN 2018',
    title: 'Circular — January 2018',
    category: 'Circulars',
    fileType: 'PDF',
    url: getCircularUrl('january-2018.pdf'),
  },
  {
    id: 'circ-jun-2017',
    tag: 'CIRCULAR • JUN 2017',
    title: 'Circular — June 2017',
    category: 'Circulars',
    fileType: 'PDF',
    url: getCircularUrl('June_2017.pdf'),
  },
  {
    id: 'circ-mar-2017-xlsx',
    tag: 'CIRCULAR • MAR 2017',
    title: 'Circular — March 2017 (Sheet)',
    category: 'Circulars',
    fileType: 'XLSX',
    url: getCircularUrl('march_2017.xlsx'),
  },
  {
    id: 'circ-mar-pdf',
    tag: 'CIRCULAR • MARCH',
    title: 'Circular — March',
    category: 'Circulars',
    fileType: 'PDF',
    url: getCircularUrl('March.pdf'),
  },
];

const YASHASVINI_PUBLICATIONS: PublicationItem[] = [
  {
    id: 'yash-1',
    tag: 'YASHASVINI • DIRECTORY',
    title: '1. ಯಶಸ್ವಿನಿ ಯೋಜನೆಯನ್ನು ಮರುಜಾರಿಗೊಳಿಸಿರುವ ಬಗ್ಗೆ ಸರ್ಕಾರದ ಆದೇಶ',
    category: 'Yashasvini',
    fileType: 'PDF',
    url: getYashasviniUrl('1_Government_Order_On_Yashwasini.pdf'),
  },
  {
    id: 'yash-2',
    tag: 'YASHASVINI • DIRECTORY',
    title: '2.ಯಶಸ್ವಿನಿ ಯೋಜನೆಗೆ ಹೊಸ ಸದಸ್ಯರನ್ನು ನೋಂದಾಯಿಸುವ ಬಗ್ಗೆ ಸರ್ಕಾರದ ಆದೇಶ',
    category: 'Yashasvini',
    fileType: 'PDF',
    url: getYashasviniUrl('2_NewMember_Government_Order.pdf'),
  },
  {
    id: 'yash-3',
    tag: 'YASHASVINI • DIRECTORY',
    title: '3.2022-23 ನೇ ಸಾಲಿಗೆ ಹೊಸ ಸದಸ್ಯರ ನೋಂದಣಿ ನಮೂನೆ.',
    category: 'Yashasvini',
    fileType: 'PDF',
    url: getYashasviniUrl('3_2022_23_New_Member_Registration.pdf'),
  },
  {
    id: 'yash-4',
    tag: 'YASHASVINI • FEB 2018',
    title: '4.ಸಂಯುಕ್ತ ಸಹಕಾರಿಯ ಯಶಸ್ವನಿ ಯೋಜನೆ ಸುತ್ತೋಲೆ.',
    category: 'Yashasvini',
    fileType: 'PDF',
    url: getYashasviniUrl('4_Souharda_Cooperative_Yeshwasini.pdf'),
  },
  {
    id: 'yash-5',
    tag: 'YASHASVINI • FEB 2018',
    title: '5.ಯಶಸ್ವಿನಿ ಯೋಜನೆ ಲೇಖನ',
    category: 'Yashasvini',
    fileType: 'PDF',
    url: getYashasviniUrl('5_YESHASVINI_article.pdf'),
  },
];

const FORMAT_PUBLICATIONS: PublicationItem[] = [
  {
    id: 'fmt-1',
    tag: 'FORMAT • PDF',
    title: 'BFM Format',
    category: 'Formats',
    fileType: 'PDF',
    url: getFormatUrl('BFM.pdf'),
  },
  {
    id: 'fmt-2',
    tag: 'FORMAT • PDF',
    title: 'Board Details Format',
    category: 'Formats',
    fileType: 'PDF',
    url: getFormatUrl('Board_Details.pdf'),
  },
  {
    id: 'fmt-3',
    tag: 'FORMAT • DOCX',
    title: 'Branch Format',
    category: 'Formats',
    fileType: 'DOC',
    url: getFormatUrl('Branch_Formate.docx'),
  },
  {
    id: 'fmt-4',
    tag: 'FORMAT • DOCX',
    title: 'Branch Format (Modified)',
    category: 'Formats',
    fileType: 'DOC',
    url: getFormatUrl('Branch_Formate(Modified).docx'),
  },
  {
    id: 'fmt-5',
    tag: 'FORMAT • PDF',
    title: 'Branch 01 Format',
    category: 'Formats',
    fileType: 'PDF',
    url: getFormatUrl('branch01.pdf'),
  },
  {
    id: 'fmt-6',
    tag: 'FORMAT • PDF',
    title: 'Credit Souharda Format',
    category: 'Formats',
    fileType: 'PDF',
    url: getFormatUrl('Credit_Souharda.pdf'),
  },
  {
    id: 'fmt-7',
    tag: 'FORMAT • PDF',
    title: 'Financial Details Format',
    category: 'Formats',
    fileType: 'PDF',
    url: getFormatUrl('Financial_details.pdf'),
  },
  {
    id: 'fmt-8',
    tag: 'FORMAT • PDF',
    title: 'Form 2',
    category: 'Formats',
    fileType: 'PDF',
    url: getFormatUrl('From_2.pdf'),
  },
  {
    id: 'fmt-9',
    tag: 'FORMAT • PDF',
    title: 'Form 3',
    category: 'Formats',
    fileType: 'PDF',
    url: getFormatUrl('From_3.pdf'),
  },
  {
    id: 'fmt-10',
    tag: 'FORMAT • PDF',
    title: 'Half Year Information Format',
    category: 'Formats',
    fileType: 'PDF',
    url: getFormatUrl('Half_year_information.pdf'),
  },
  {
    id: 'fmt-11',
    tag: 'FORMAT • PDF',
    title: 'Multipurpose Souharda Format',
    category: 'Formats',
    fileType: 'PDF',
    url: getFormatUrl('Multipurpose_Souharda.pdf'),
  },
];

const LOCAL_PUBLICATIONS_BASE = '/documents/publications';
const getPublicationUrl = (fileName: string) =>
  `${LOCAL_PUBLICATIONS_BASE}/${encodeURIComponent(fileName)}`;
const getJudgementUrl = (fileName: string) =>
  `${LOCAL_PUBLICATIONS_BASE}/judgements/${encodeURIComponent(fileName)}`;

const PUBLICATIONS_ITEMS: PublicationItem[] = [
  {
    id: 'pub-sahakara-avalokhana',
    tag: 'PUBLICATION • PDF',
    title: 'Sahakara Avalokhana',
    category: 'Publications',
    fileType: 'PDF',
    url: getPublicationUrl('Sahakara_Avalokhana.pdf'),
  },
  {
    id: 'pub-model-bye-law-pdf',
    tag: 'PUBLICATION • PDF',
    title: 'Model Bye-Law',
    category: 'Publications',
    fileType: 'PDF',
    url: getPublicationUrl('Model_Bye_Law.pdf'),
  },
  {
    id: 'pub-model-bye-law-jpg',
    tag: 'PUBLICATION • COVER',
    title: 'Model Bye-Law (Cover)',
    category: 'Publications',
    fileType: 'PDF',
    url: getPublicationUrl('ModelBylaw.JPG'),
  },
  {
    id: 'pub-eng-act-pdf',
    tag: 'PUBLICATION • PDF',
    title: 'English Act Book',
    category: 'Publications',
    fileType: 'PDF',
    url: getPublicationUrl('english_Act_book.pdf'),
  },
  {
    id: 'pub-kan-act-pdf',
    tag: 'PUBLICATION • PDF',
    title: 'Kannada Act Book',
    category: 'Publications',
    fileType: 'PDF',
    url: getPublicationUrl('kannada_act_book.pdf'),
  },
  {
    id: 'pub-hc-judgement-en',
    tag: 'JUDGEMENTS • PDF',
    title: 'High Court Judgement Book (English)',
    category: 'Publications',
    fileType: 'PDF',
    url: getJudgementUrl('01_High_Court_Judgement_book.pdf'),
  },
  {
    id: 'pub-it-judgement',
    tag: 'JUDGEMENTS • PDF',
    title: 'Income Tax Judgement Book',
    category: 'Publications',
    fileType: 'PDF',
    url: getJudgementUrl('02_Income_tax_Judgement_Book.pdf'),
  },
  {
    id: 'pub-hc-judgement-kn',
    tag: 'JUDGEMENTS • PDF',
    title: 'High Court Judgement Book (Kannada)',
    category: 'Publications',
    fileType: 'PDF',
    url: getJudgementUrl('03_High_Court_Judgement_book_Kannada.pdf'),
  },
  {
    id: 'pub-coop-principal',
    tag: 'JUDGEMENTS • PDF',
    title: 'Cooperative Principal Book (Shashidar Yele)',
    category: 'Publications',
    fileType: 'PDF',
    url: getJudgementUrl('05_Cooperative_Principal_Book_Shashidar_yele.pdf'),
  },
  {
    id: 'pub-sdg-book',
    tag: 'JUDGEMENTS • PDF',
    title: 'Sustainable Development Goals Book',
    category: 'Publications',
    fileType: 'PDF',
    url: getJudgementUrl('06_Sustainable_Development_Goals_book.pdf'),
  },
  {
    id: 'pub-jannajothi-new',
    tag: 'JUDGEMENTS • PDF',
    title: 'Jannajothi Book (New)',
    category: 'Publications',
    fileType: 'PDF',
    url: getJudgementUrl('07_Jannajothibook_New.pdf'),
  },
  {
    id: 'pub-ceo-handbook',
    tag: 'JUDGEMENTS • PDF',
    title: 'CEO Handbook',
    category: 'Publications',
    fileType: 'PDF',
    url: getJudgementUrl('08_CEO_Handbook_compressed.pdf'),
  },
  {
    id: 'pub-service-rules',
    tag: 'JUDGEMENTS • PDF',
    title: 'Souharda Sahakari Model Service Rules',
    category: 'Publications',
    fileType: 'PDF',
    url: getJudgementUrl('09_Souharda_Sahakari_ Model_Service_Rules_compressed.pdf'),
  },
  {
    id: 'pub-estamp-kaipidi',
    tag: 'JUDGEMENTS • PDF',
    title: 'E-Stamp Kaipidi',
    category: 'Publications',
    fileType: 'PDF',
    url: getJudgementUrl('10_Estamp_Kaipidi_compressed.pdf'),
  },
];

const PUBLICATIONS: PublicationItem[] = [
  ...PUBLICATIONS_ITEMS,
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
    default:
      return <BookOpen className="w-5 h-5 text-emerald-700" />;
  }
}

export default function PublicationsPage() {
  const [selectedCategory, setSelectedCategory] =
    useState<PublicationCategory>('Publications');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredPublications = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return PUBLICATIONS.filter((item) => {
      const matchesCategory =
       selectedCategory === 'All' ||
        item.category === selectedCategory;
      const matchesSearch =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.tag.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q);
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">
      <section className="relative bg-gradient-to-br from-emerald-950 via-emerald-900 to-slate-900 text-white py-14 px-4 sm:px-6 lg:px-8 border-b border-emerald-800/60">
        <div className="max-w-5xl mx-auto text-center space-y-3">
          <span className="inline-block text-[11px] font-bold tracking-widest uppercase px-3 py-1 rounded-full bg-emerald-800/70 border border-emerald-500/40 text-emerald-100">
            Knowledge Management
          </span>
          <h1 className="text-2xl sm:text-4xl font-black tracking-wide uppercase">
            Publications &amp; Resources
          </h1>
          <p className="text-xs sm:text-sm text-emerald-100/90 max-w-2xl mx-auto">
            Empowering the World through Digital Innovation
          </p>
        </div>
      </section>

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
                {category}
              </button>
            );
          })}
        </div>

        <div className="bg-amber-50 border border-amber-200 rounded-xl px-4 py-3 flex items-center gap-2.5 text-xs sm:text-sm text-amber-950">
          <AlertCircle className="w-4 h-4 text-amber-700 shrink-0" />
          <p>
            To view Kannada Documents seamlessly, please{' '}
            <a
              href="https://nudityping.com/multi-language-nudi/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold underline hover:text-amber-800 inline-flex items-center gap-1"
            >
              Download Nudi Software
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
            placeholder="Search proceedings, circulars, act books, or formats..."
            className="w-full pl-10 pr-9 py-2.5 bg-white border border-slate-200 rounded-xl text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-700/20 focus:border-emerald-700"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              aria-label="Clear search"
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        <div className="space-y-3">
          {filteredPublications.length > 0 ? (
            filteredPublications.map((item) => (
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
                      {item.tag}
                    </span>
                    <h2 className="text-sm sm:text-base font-bold text-slate-900 leading-snug">
                      {item.title}
                    </h2>
                  </div>
                </div>

                <div className="shrink-0 self-end sm:self-center">
                  {item.url ? (
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      download={item.fileType !== 'PDF'}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-slate-200 bg-slate-50 hover:bg-emerald-900 hover:text-white hover:border-emerald-900 text-xs font-bold text-slate-800 transition"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>Download {item.fileType}</span>
                    </a>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-amber-200 bg-amber-50 text-xs font-semibold text-amber-900">
                      <ShieldCheck className="w-3.5 h-3.5" />
                      <span>Pending Upload</span>
                    </span>
                  )}
                </div>
              </div>
            ))
          ) : (
            <div className="bg-white rounded-xl border border-slate-200 p-8 text-center space-y-2">
              <p className="text-sm font-semibold text-slate-700">
                No publications match your current filter.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory('Publications');
                  setSearchQuery('');
                }}
                className="text-xs font-bold text-emerald-800 hover:underline cursor-pointer"
              >
                Reset filters
              </button>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}





