export type TenderStatus = 'Active' | 'Closed' | 'Under Review';

export interface TenderLot {
  code: string;
  titleEn: string;
  titleKn: string;
  notesEn: string;
  notesKn: string;
}

export interface MysoreElectricalTender {
  id: string;
  slug: string;
  ref: string;
  status: TenderStatus;
  lastDate: string;
  publishedDate: string;
  titleEn: string;
  titleKn: string;
  descriptionEn: string;
  descriptionKn: string;
  locationEn: string;
  locationKn: string;
  departmentEn: string;
  departmentKn: string;
  feeSummary: {
    tenderFeeNoteEn: string;
    tenderFeeNoteKn: string;
    emdNoteEn: string;
    emdNoteKn: string;
    paymentModesEn: string[];
    paymentModesKn: string[];
  };
  scopeEn: string[];
  scopeKn: string[];
  eligibilityEn: string[];
  eligibilityKn: string[];
  lots: TenderLot[];
  submissionEn: string[];
  submissionKn: string[];
  contact: {
    organizationEn: string;
    organizationKn: string;
    addressEn: string;
    addressKn: string;
  };
}

export const MYSORE_ELECTRICAL_TENDER: MysoreElectricalTender = {
  id: '1',
  slug: 'electrical-works-mysore-building',
  ref: 'KSSF/TND/2026/01',
  status: 'Active',
  lastDate: '28-Dec-2026',
  publishedDate: 'Dec-2026',
  titleEn: 'Electrical Works – KSSFCL Mysore New Building Construction',
  titleKn:
    'ಕೆ.ಎಸ್.ಎಸ್.ಎಫ್.ಸಿ.ಎಲ್. ಮೈಸೂರು ನೂತನ ಕಟ್ಟಡ ನಿರ್ಮಾಣ – ವಿದ್ಯುತ್ ಕಾಮಗಾರಿಗಳು',
  descriptionEn:
    'TENDER DOCUMENT – ELECTRICAL WORKS - KSSFCL Mysore New Building Construction',
  descriptionKn:
    'ಕೆ.ಎಸ್.ಎಸ್.ಎಫ್.ಸಿ.ಎಲ್. ಮೈಸೂರು ನೂತನ ಕಟ್ಟಡ ನಿರ್ಮಾಣ ಕಾಮಗಾರಿಗೆ ಸಂಬಂಧಿಸಿದ ವಿದ್ಯುತ್ ಕಾಮಗಾರಿಗಳ ಟೆಂಡರ್ ದಾಖಲೆ',
  locationEn: 'Mysuru, Karnataka',
  locationKn: 'ಮೈಸೂರು, ಕರ್ನಾಟಕ',
  departmentEn: 'Engineering & Infrastructure Wing, KSSFCL',
  departmentKn: 'ಎಂಜಿನಿಯರಿಂಗ್ ಮತ್ತು ಮೂಲಸೌಕರ್ಯ ವಿಭಾಗ, ಕೆ.ಎಸ್.ಎಸ್.ಎಫ್.ಸಿ.ಎಲ್.',
  feeSummary: {
    tenderFeeNoteEn: 'As specified in the official tender schedule (verify before submission).',
    tenderFeeNoteKn: 'ಅಧಿಕೃತ ಟೆಂಡರ್ ವೇಳಾಪಟ್ಟಿಯಲ್ಲಿ ನಿಗದಿಪಡಿಸಿದಂತೆ (ಸಲ್ಲಿಕೆಗೆ ಮೊದಲು ದೃಢೀಕರಿಸಿ).',
    emdNoteEn: 'As specified in the official tender notice.',
    emdNoteKn: 'ಅಧಿಕೃತ ಟೆಂಡರ್ ಪ್ರಕಟಣೆಯಲ್ಲಿ ನಿಗದಿಪಡಿಸಿದಂತೆ.',
    paymentModesEn: ['Demand Draft in favour of KSSFCL', 'Authorized bank transfer (confirm with office)'],
    paymentModesKn: ['ಕೆ.ಎಸ್.ಎಸ್.ಎಫ್.ಸಿ.ಎಲ್. ಹೆಸರಿನಲ್ಲಿ ಡಿಡಿ', 'ಅಧಿಕೃತ ಬ್ಯಾಂಕ್ ವರ್ಗಾವಣೆ (ಕಚೇರಿಯೊಂದಿಗೆ ದೃಢೀಕರಿಸಿ)'],
  },
  scopeEn: [
    'Supply, laying, termination, and testing of HT/LT power cables and distribution boards.',
    'Internal and external illumination, emergency lighting, and earthing/lightning protection.',
    'Metering, switchgear commissioning, and statutory safety clearance coordination.',
  ],
  scopeKn: [
    'ಎಚ್‌ಟಿ/ಎಲ್‌ಟಿ ವಿದ್ಯುತ್ ಕೇಬಲ್‌ಗಳು ಮತ್ತು ವಿತರಣಾ ಬೋರ್ಡ್‌ಗಳ ಪೂರೈಕೆ, ಅಳವಡಿಕೆ ಮತ್ತು ಪರೀಕ್ಷೆ.',
    'ಒಳಾಂಗಣ ಮತ್ತು ಹೊರಾಂಗಣ ದೀಪ ವ್ಯವಸ್ಥೆ, ತುರ್ತು ದೀಪಗಳು ಮತ್ತು ಅರ್ಥಿಂಗ್/ಮಿಂಚು ರಕ್ಷಣೆ.',
    'ಮೀಟರಿಂಗ್, ಸ್ವಿಚ್‌ಗೇರ್ ಕಾರ್ಯಾರಂಭ ಮತ್ತು ಶಾಸನಬದ್ಧ ಸುರಕ್ಷತಾ ಅನುಮತಿ ಸಮನ್ವಯ.',
  ],
  eligibilityEn: [
    'Valid Class-I Electrical Contractor licence issued by the Karnataka Electrical Inspectorate.',
    'Demonstrated experience in commercial, institutional, or public building electrification.',
    'GST registration, PAN, and statutory tax compliance documents.',
  ],
  eligibilityKn: [
    'ಕರ್ನಾಟಕ ವಿದ್ಯುತ್ ಪರಿವೀಕ್ಷಣಾಲಯದಿಂದ ನೀಡಲಾದ ಮಾನ್ಯ ದರ್ಜೆ-೧ ವಿದ್ಯುತ್ ಗುತ್ತಿಗೆ ಪರವಾನಗಿ.',
    'ವಾಣಿಜ್ಯ, ಸಂಸ್ಥೆಯ ಅಥವಾ ಸಾರ್ವಜನಿಕ ಕಟ್ಟಡ ವಿದ್ಯುದೀಕರಣದಲ್ಲಿ ಸಾಬೀತಾದ ಅನುಭವ.',
    'ಜಿಎಸ್‌ಟಿ ನೋಂದಣಿ, ಪ್ಯಾನ್ ಮತ್ತು ಶಾಸನಬದ್ಧ ತೆರಿಗೆ ಅನುಸರಣೆ ದಾಖಲೆಗಳು.',
  ],
  lots: [
    {
      code: 'LOT-A',
      titleEn: 'LT Panels, Cabling & Earthing',
      titleKn: 'ಎಲ್‌ಟಿ ಪ್ಯಾನಲ್‌ಗಳು, ಕೇಬಲಿಂಗ್ ಮತ್ತು ಅರ್ಥಿಂಗ್',
      notesEn: 'Main distribution panels, sub-mains, copper/GI earthing pits.',
      notesKn: 'ಮುಖ್ಯ ವಿತರಣಾ ಪ್ಯಾನಲ್‌ಗಳು, ಸಬ್-ಮೇನ್‌ಗಳು, ಅರ್ಥಿಂಗ್ ವ್ಯವಸ್ಥೆ.',
    },
    {
      code: 'LOT-B',
      titleEn: 'Lighting, Fixtures & Testing',
      titleKn: 'ದೀಪ ವ್ಯವಸ್ಥೆ, ಫಿಕ್ಸ್ಚರ್‌ಗಳು ಮತ್ತು ಪರೀಕ್ಷೆ',
      notesEn: 'LED fixtures, DB schedules, load testing, and handover documentation.',
      notesKn: 'ಎಲ್‌ಇಡಿ ಫಿಕ್ಸ್ಚರ್‌ಗಳು, ಲೋಡ್ ಪರೀಕ್ಷೆ ಮತ್ತು ಹಸ್ತಾಂತರ ದಾಖಲೆಗಳು.',
    },
  ],
  submissionEn: [
    'Submit sealed bid documents on or before 28-Dec-2026 within office hours.',
    'Include signed tender schedules, licence copies, and work-completion proofs.',
  ],
  submissionKn: [
    '೨೮-ಡಿಸೆಂಬರ್-೨೦೨೬ ರೊಳಗೆ ಕಚೇರಿ ಅವಧಿಯಲ್ಲಿ ಮೊಹರು ಮಾಡಿದ ಬಿಡ್ ದಾಖಲೆಗಳನ್ನು ಸಲ್ಲಿಸಿ.',
    'ಸಹಿ ಮಾಡಿದ ಟೆಂಡರ್ ವೇಳಾಪಟ್ಟಿ, ಪರವಾನಗಿ ಪ್ರತಿಗಳು ಮತ್ತು ಪೂರ್ಣಗೊಂಡ ಕಾಮಗಾರಿ ಪುರಾವೆಗಳನ್ನು ಲಗತ್ತಿಸಿ.',
  ],
  contact: {
    organizationEn: 'Karnataka State Souharda Federal Co-operative Ltd. (KSSFCL)',
    organizationKn: 'ಕರ್ನಾಟಕ ರಾಜ್ಯ ಸೌಹಾರ್ದ ಸಂಯುಕ್ತ ಸಹಕಾರಿ ನಿಯಮಿತ (ಕೆ.ಎಸ್.ಎಸ್.ಎಫ್.ಸಿ.ಎಲ್.)',
    addressEn:
      'Souharda Sahakari Soudha, No. 68, 18th Cross, Margosa Road, Malleswaram, Bengaluru - 560 055',
    addressKn:
      'ಸೌಹಾರ್ದ ಸಹಕಾರಿ ಸೌಧ, ನಂ. ೬೮, ೧೮ನೇ ಅಡ್ಡರಸ್ತೆ, ಮಾರ್ಗೋಸಾ ರಸ್ತೆ, ಮಲ್ಲೇಶ್ವರಂ, ಬೆಂಗಳೂರು - ೫೬೦ ೦೫೫',
  },
};