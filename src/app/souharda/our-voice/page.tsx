'use client';

import React, { useState } from 'react';
import { Phone } from 'lucide-react';
import PageHero from '@/components/common/PageHero';
import { useLanguage } from '@/context/LanguageContext';

const PRESIDENT_IMAGE = '/souharda/President_Message.webp';
const MD_IMAGE = '/souharda/MD_Message.webp';

export default function OurVoicePage() {
  const { locale } = useLanguage();
  const [presidentImgError, setPresidentImgError] = useState(false);
  const [mdImgError, setMdImgError] = useState(false);

  const presidentParagraphsKn = [
    'ಸೌಹಾರ್ದ ಸಹಕಾರಿಗಳು ಉಳಿಗಾಲದ ಜೊತೆಗೆ ಸದಸ್ಯರಿಗೆ ಹೆಚ್ಚಿನ ಸೇವಾ ಸೌಲಭ್ಯಗಳನ್ನು ಒದಗಿಸುವ ಗುರಿ ಹೊಂದುವುದು ಹಾಗೂ ಬದ್ಧ ಸಹಕಾರಿ ಸಂಸ್ಥೆಗಳಾಗಿ ಕಾರ್ಯನಿರ್ವಹಿಸುವುದು ಇಂದಿನ ಅಗತ್ಯತ.',
    'ರಾಜ್ಯದ ಸೌಹಾರ್ದ ಸಹಕಾರಿಗಳ ಸಂಖ್ಯೆ ಈಗ 6300ರ ಗಡಿ ದಾಟಿದೆ. ಸೌಹಾರ್ದ ಸಹಕಾರಿಗಳಿಂದಲೇ ರಾಜ್ಯದಲ್ಲಿ ಅತಿ ಹೆಚ್ಚು ಅಂದರೆ 1646 ಬ್ಯಾಂಕಿಂಗ್ ಕೇಂದ್ರಗಳು ಕಾರ್ಯನಿರ್ವಹಿಸುತ್ತಿವೆ. ಸಹಕಾರಿಗಳ ಸಂಖ್ಯೆ ಹೆಚ್ಚಾದಂತೆ ಸೌಹಾರ್ದ ಸಹಕಾರಿ ಕ್ಷೇತ್ರದ ಜವಾಬ್ದಾರಿಯೂ ಹೆಚ್ಚುತ್ತ ಹೋಗುತ್ತದೆ. ಸಾರ್ವಜನಿಕರ ಸಹಕಾರಿಗಳ ಮಧ್ಯೆ ವಜ್ರದಂತೆ ತನ್ನ ಜನಪ್ರಿಯತೆಯನ್ನು ವೃದ್ಧಿಸಿಕೊಳ್ಳುತ್ತ ಸಹಕಾರಿ ಕ್ಷೇತ್ರದ ಮುಖ್ಯವಾಹಿನಿಯಲ್ಲಿ ಬೆರೆತು ತನ್ನ ಅಸ್ತಿತ್ವವನ್ನು ತೋರ್ಪಡಿಸುತ್ತ ಇತರರನ್ನು ಆಕರ್ಷಿಸುತ್ತ ಅನೇಕ ಮಹತ್ತರ ಸೇವೆಯ ಸಾಧನೆಗಳನ್ನು ಮಾಡುತ್ತ ಸಾಗುತ್ತಿರುವುದು ಸ್ವಾಗತಾರ್ಹ ಹಾಗೂ ಸಂತೋಷದಾಯಕ ವಿಷಯ. ಇನ್ನೂ ಹೆಚ್ಚು ವರಮಾನಕಾರಿಯಾಗಿ ದೊರೆವೇಕಿತವಾಗಿ ಜಾರಿದಕತಕೆಯೊಂದಿಗೆ ಜೊತಿರಬೇಕುಂದು ಸಂಯುಕ್ತ ಸಹಕಾರಿಯ ಅಪೇಕ್ಷೆಯಾಗಿದೆ.',
    'ಸದಸ್ಯರಿಗೆ ಕೆಲವು ವಿರೋಧದ ಸೌಲಭ್ಯಗಳನ್ನು ಒದಗಿಸುವ ಬಗ್ಗೆ ಚಿಂತಿಸುವಾಗ ಸೌಹಾರ್ದ ಸಹಕಾರಿಗಳ ಆಡಳಿತ ಮಂಡಳಿಯವರು ತಮ್ಮ ಸಂಸ್ಥೆಯ ಉದ್ದೇಶಗಳನ್ನು, ಪರಸ್ಪರ ಆಶಯಗಳನ್ನು, ಸಹಕಾರಿಯ ನಡಾವಳಿಗಳನ್ನು, ಸಹಕಾರಿಗೆ ಲಭ್ಯವಿರುವ ಸೌಲಭ್ಯಗಳನ್ನು ಸಮುಪಯೋಗಪಡಿಸಿಕೊಂಡು, ಸಹಕಾರಿಯ ಅವಕಾಶಗಳನ್ನು ಮತ್ತು ಮಾರುಕಟ್ಟೆಯ ಧೋರಣೆಗಳನ್ನು ಅರಿತು ಸಂಪೂರ್ಣ ವೃತ್ತಿಪರತೆಯಿಂದ ಹಾಗೂ ಜಾರಿದಕತಕೆಯೊಂದಿಗೆ ಕೆಲಸಮಾಡುವುದನ್ನು ರೂಢಿಸಿಕೊಳ್ಳಬೇಕಾಗಿದೆ. ನಮ್ಮ ಸಹಕಾರಿಯ ಕಾರ್ಯಚಟುವಟಿಕೆಗಳ ಬಗ್ಗೆ ಸದಸ್ಯರನ್ನು ನಿರಂತರ ಜಾಗೃತಗೊಳಿಸುತ್ತಿರುವ ಕಾರ್ಯ ನಡೆಯಬೇಕು. ಅವರು ನಮ್ಮ ಮಾಲೀಕರು. ಸದಸ್ಯರಿಂದ ಸದಸ್ಯರಿಗಾಗಿ ಸದಸ್ಯರೇ ನಿರ್ಮಿಸುವ ಸೌಹಾರ್ದ ಪರವಾಗಿ ಆಡಳಿತ ಮಂಡಳಿಯವರು ನಿರ್ವಹಿಸುವ ವ್ಯವಸ್ಥೆಯಿದು ಎಂಬುದು ಆಡಳಿತ ಮಂಡಳಿಯವರ ಗಮನದಲ್ಲಿರಬೇಕು. ಅವರು ವಹಿಸಿಕೊಂಡಿರುವ ಜವಾಬ್ದಾರಿಯನ್ನು ನಿರ್ವಹಿಸುವುದು ಆಡಳಿತ ಮಂಡಳಿಯವರ ಕೆಲಸವು. ಆಡಳಿತ ಮಂಡಳಿಯವರು ಸಾರುವ ಜವಾಬ್ದಾರಿಯನ್ನು ನಿರ್ವಹಿಸುವುದು ಸಿಬ್ಬಂದಿಯವರ ಕರ್ತವ್ಯವಾಗಿದೆ.',
    'ಈ ರೀತಿಯ ಯಶಸ್ವಿ ಕಾರ್ಯನಿರ್ವಹಣೆಗೆ ಪೂರಕ ಕಿರಿದ ಕಿಕ್ಕಿನ ತರಬೇತಿ ಕಾರ್ಯಕ್ರಮಗಳನ್ನು ಹಮ್ಮಿಕೊಂಡು ಸೌಹಾರ್ದ ಸಹಕಾರಿಗಳು ತಮ್ಮ ಸದಸ್ಯರಿಗೆ ಅಗತ್ಯವಿರುವ ಎಲ್ಲ ಸೌಲಭ್ಯಗಳನ್ನು ಒದಗಿಸುವ ಎಲ್ಲಾ ಪ್ರಯತ್ನಮಾಡುವರಾಗಿ ಆಶಿಸುತ್ತೇನೆ. ರಾಜ್ಯದ ಎಲ್ಲ ಸೌಹಾರ್ದ ಸಹಕಾರಿಗಳು ಕಾನೂನಿನ ವ್ಯಾಪ್ತಿಯೊಳಗೆ ಶಿಸ್ತು ಹಾಗೂ ಬದ್ಧತೆಯಿಂದ ಸೌಹಾರ್ದ ಸಹಕಾರಿ ಕ್ಷೇತ್ರದ ಬೆಳವಣಿಗೆ ಕಾರ್ಯನಿರ್ವಹಿಸಲಿರಾಗಿ ಆಶಿಸುತ್ತೇನೆ. ಸೌಹಾರ್ದ ಸಹಕಾರಿ ಕ್ಷೇತ್ರ ಅತ್ಯಂತ ಉತ್ತಮ ಗುಣಮಟ್ಟವನ್ನು ಹೊಂದಿ ಬೆಳೆಯಬೇಕು. ಅದಕ್ಕಾಗಿ ನೀವು ಬೆಳೆಯಬೇಕು. ನಿಮ್ಮ ಹಾಗೂ ಸೌಹಾರ್ದ ಸಹಕಾರಿ ಕ್ಷೇತ್ರದ ಬೆಳವಣಿಗೆ ನಮ್ಮ ಆಶಯ. ಬನ್ನಿ ನಾವು ನೀವು ಎಲ್ಲರೂ ಸೇರಿ ಈ ರಥವನ್ನು ಅಭಿವೃದ್ಧಿ ಪಥದಲ್ಲಿ ಸಾಗಿಸೋಣ.',
  ];

  const mdParagraphsKn = [
    'ಸದಸ್ಯರಿಗೆ/ಸಾರ್ವಜನಿಕರಿಗೆ ಆರ್ಥಿಕ ಹಾಗೂ ಸಾಮಾಜಿಕ ಅಭಿವೃದ್ಧಿಗೆ ಪೂರಕವಾಗಿ ಸಹಕಾರ ಕ್ಷೇತ್ರ ಕಾರ್ಯನಿರ್ವಹಿಸುತ್ತಾ ಬಂದಿದೆ. ಸರಕಾರದ ಅನೇಕ ಕಾರ್ಯಕ್ರಮಗಳ ನಿರ್ವಹಣೆಯನ್ನು ಸಹಕಾರ ಕ್ಷೇತ್ರ ಸಮರ್ಪಕವಾಗಿ ನಿರ್ವಹಿಸುತಾ ಬಂದಿದೆ ಇದಕ್ಕೆ ಪರ್ಯಾಯವಾದ ವ್ಯವಸ್ಥೆ ಇನ್ನೊಂದಿಲ್ಲ. ಹತ್ತು ಹಲವು ವಿಧವಾದ ಸಹಕಾರಿ ಸಂಸ್ಥೆಗಳು ಹಲವಾರು ವಿಧವಾದ ಚಟುವಟಿಕೆಗಳು ಈ ಕ್ಷೇತ್ರದಲ್ಲಿದ್ದು, ಸಹಕಾರಿ ಚಳುವಳಿ ಜನರ ಜೀವನ ಪದ್ಧತಿಯಾಗಿದೆ.',
    'ಶ್ರೀ ಸಿದ್ದನಗೌಡ ಸಣ್ಣರಾಮನಗೌಡ ಪಾಟೀಲ, ಶ್ರೀ ಶಿವರಾಮ ಮಾವಳ್ಳಿ, ಶ್ರೀ ಕೆ.ಹೆಚ್.ಪಾಟೀಲ, ಶ್ರೀ ಎಸ್.ಎಸ್. ಪಾಟೀಲ, ಶ್ರೀ ಕಡವೆ ಹೆಗಡೆ, ಶ್ರೀ ಅಜ್ಜಿಬಾಳ ಹೆಗಡೆ, ಶ್ರೀ ಬಂಟ್ವಾಳ ನಾರಾಯಣ ನಾಯಕ, ಶ್ರೀ ಕೆ.ವಿ.ಶಂಕರೇಗೌಡ, ಶ್ರೀ ವೀರಶೆಟ್ಟಿ ಕುಶನೂರ, ಶ್ರೀ ಧರ್ಮರಾವ ಅಫಝಲಪೂರ ಮುಂತಾದ ಅನೇಕ ಅಗ್ರಗಣ್ಯ ನಾಯಕರು ಹಾಗೂ ರಾಷ್ಟ್ರಮಟ್ಟದಲ್ಲಿ ಡಾ. ಡಿ.ಆರ್.ಗಾಡ್ಗಿಳ, ಶ್ರೀ ವೈಕುಂಠ ಮೆಹತಾ, ಡಾ. ಕುರಿಯನ್, ಶ್ರೀ ಎಲ್.ಸಿ.ಜೈನ್, ಶ್ರೀ ಮೋಹನ ಧಾರಿಯಾರವರಂತಹ ಅನೇಕ ಉತ್ತಮ ನಾಯಕತ್ವದಿಂದಲೆ ಇವತ್ತು ಸಹಕಾರ ಕ್ಷೇತ್ರ ಭದ್ರ ಬುನಾದಿಯೊಂದಿಗೆ ದೇಶದ ಅಭಿವೃದ್ಧಿಗೆ ಉತ್ತಮ ಆರ್ಥಿಕ ವ್ಯವಸ್ಥೆಯಾಗಿ ಕಾರ್ಯನಿರ್ವಹಿಸುತ್ತಿದೆ ಹಾಗೂ ಸಹಕಾರ ವ್ಯವಸ್ಥೆ ಜೀವನದ ಪದ್ಧತಿಯಾಗಿ ಬೆಳೆದಿದೆ.',
    'ಯಾವುದೇ ದೇಶದ ಯಾವುದೇ ಸಂಘ ಸಂಸ್ಥೆಗಳ ಸಂಘಟನೆಗಳ ಸಾಧನೆ, ಪ್ರಗತಿ ಅಭಿವೃದ್ಧಿಗಳಲ್ಲಿ ಮೂರು ವಿಷಯಗಳಿಗೆ ಪ್ರಾಧಾನ್ಯತೆ ನೀಡುವುದು ಅವಶ್ಯಕ. ಪ್ರಜೆಗಳ/ ಸಾರ್ವಜನಿಕರ/ ಸದಸ್ಯರ/ ಸಕ್ರಿಯ ಪಾಲುಗಾರಿಕೆ, ದಕ್ಷ/ ನಿಷ್ಠಾವಂತ/ ಕ್ರಿಯಾಶೀಲ ಹಾಗೂ ಪ್ರಾಮಾಣಿಕ ಸಿಬ್ಬಂದಿ ಮತ್ತು ಉತ್ತಮ ಪಾರದರ್ಶಕ/ ವೃತ್ತಿಪರ ಹಾಗೂ ದೂರದೃಷ್ಟಿಯುಳ್ಳ ಅನುಭವಿ ಆಡಳಿತ ಮಂಡಳಿ. ಈ ಎಲ್ಲವನ್ನು ಅರಿತಿರುವ ಹಾಗೂ ಸಮೂಹವನ್ನು ತನ್ನ ಜೊತೆಗೆ ನಡೆಸಿಕೊಂಡು ಹೋಗುವ ಅನುಭವಿ ಮತ್ತು ಪರಿಣಾಮಕಾರಿ ನಾಯಕತ್ವದಿಂದ ಮಾತ್ರ ಸಾಧನೆ ಸಾಧ್ಯ ಎಂಬುದು ಎಲ್ಲ ಸಾಧಕರ ಅನುಭವದ ಮಾತು. ಸಹಕಾರಿ ಕ್ಷೇತ್ರದಲ್ಲಿ ಇದಕ್ಕೆ ಹೆಚ್ಚಿನ ಮಹತ್ವ ಮತ್ತು ಮನ್ನಣೆ ಇದೆ.',
    'ರಾಜ್ಯದಲ್ಲಿ ಸೌಹಾರ್ದ ಸಹಕಾರಿಗಳ ನೋಂದಣಿ ಸಂಖ್ಯೆ 6300ಕ್ಕೆ ತಲುಪಿದೆ. ಸೌಹಾರ್ದ ಸಹಕಾರಿ ಕ್ಷೇತ್ರದ ಬೆಳವಣಿಗೆ ವೇಗವಾಗಿ ಸಾಗಿದೆ. ಜನ ಮನ್ನಣೆ, ಸರಕಾರದ ಪ್ರೋತ್ಸಾಹ ಹಾಗೂ ಸಹಕಾರಿಗಳ ಮತ್ತು ಸಾರ್ವಜನಿಕರ ಬೆಂಬಲದೊಂದಿಗೆ ನಾವು ಮುನ್ನಡೆಯುತ್ತಿದ್ದೇವೆ. ಬದಲಾವಣೆ ಜಗದ ನಿಯಮ. ಬದಲಾವಣೆಗೆ ಹೊಂದದ ವ್ಯಕ್ತಿ, ಸಂಸ್ಥೆ ಅಥವಾ ಸರಕಾರಗಳು ಅಭಿವೃದ್ಧಿಯನ್ನು ಸಾಧಿಸಲಾರವು. ಬದಲಿಗೆ ಅಸ್ತಿತ್ವವನ್ನು ಕಳೆದುಕೊಳ್ಳುವ ಭೀತಿಯನ್ನು ಅನುಭವಿಸಬೇಕಾಗುತ್ತದೆ. ಆದ್ದರಿಂದ, ಬದಲಾವಣೆಗೆ ಹೊಂದಿಕೊಳ್ಳುವುದು ಇಂದಿನ ಅಗತ್ಯತೆ ಮತ್ತು ಅವಶ್ಯಕತೆ',
    'ಉದಾರೀಕರಣ, ಜಾಗತೀಕರಣ ಹಾಗೂ ಖಾಸಗೀಕರಣ ನೀತಿಗಳು ವಿಶ್ವದ ವ್ಯವಸ್ಥೆಯಾಗಿರುವಾಗ ಸಹಕಾರಿ ಸಂಸ್ಥೆಗಳು ಸಹ ವ್ಯವಸ್ಥೆಯ ಜೊತೆಯಲ್ಲಿ ಕಾರ್ಯನಿರ್ವಹಿಸುವ ಸಾಮಥ್ರ್ಯವನ್ನು ಬೆಳೆಸಿಕೊಳ್ಳಬೇಕಾಗುತ್ತದೆ. ಜಾಗತಿಕ ಆರ್ಥಿಕ ಹಿನ್ನೆಡೆಯ ಸಂದರ್ಭದಲ್ಲೂ ಸಹ ಸಹಕಾರಿ ಸಂಸ್ಥೆಗಳು ಹಿನ್ನೆಡೆಯನ್ನು ಕಂಡಿರುವುದಿಲ್ಲ ಎಂದು ಹಿರಿಯ ಸಹಕಾರಿಗಳ ಮಾತು. “ಸಹಕಾರ ಸಂಸ್ಥೆಗಳು ಉತ್ತಮ ರಾಷ್ಟ್ರವನ್ನು ನಿರ್ಮಾಣ ಮಾಡಬಲ್ಲವು ಮತ್ತು ವಿಪತ್ತಿನಲ್ಲೂ ಉತ್ತಮ ಕಾರ್ಯನಿರ್ವಹಿಸಬಲ್ಲವು” ಎಂದು ವಿಶ್ವ ಸಂಸ್ಥೆ ಹಾಗೂ ಅಂತರರಾಷ್ಟ್ರೀಯ ಸಹಕಾರ ಮೈತ್ರಿ ಸಂಸ್ಥೆಯವರ ವರದಿಗಳು ಹೇಳಿವೆ. ಆದ್ದರಿಂದ ಈ ಕ್ಷೇತ್ರವನ್ನು ಬಲಪಡಿಸುವ ಪ್ರಯತ್ನ ನಿರಂತರವಾಗಿ ನಡೆಯಬೇಕು ಅಲ್ಲದೇ ಸಹಕಾರಿ ಸಂಸ್ಥೆಗಳು ಸಹ ತಂತ್ರಜ್ಞಾನ ಉಪಯೋಗವನ್ನು ಪಡೆದುಕೊಂಡು ಸಹಕಾರಿಯ ಕಾರ್ಯಶೈಲಿಯಲ್ಲಿ ವೈವಿಧ್ಯೆತೆಯನ್ನು ಮತ್ತು ಹೊಸತನವನ್ನು ಅಳವಡಿಸಿಕೊಂಡು ಮುಂದೆ ಸಾಗಬೇಕು ಮತ್ತು ಸಹಕಾರ ಚಳುವಳಿಯನ್ನು ಇನ್ನಷ್ಟು ಬಲಿಷ್ಟವಾಗಿಸಬೇಕು ಎಂಬುದು ನನ್ನ ಬಯಕೆ. ಇನ್ನೂ ಹೆಚ್ಚಿನ ಆರ್ಥಿಕ ಶಿಸ್ತನ್ನು ಮತ್ತು ವೃತ್ತಿ ನೈಪುಣ್ಯ ಕೌಶಲ್ಯತೆಗಳನ್ನು ತಾಂತ್ರಿಕತೆಯೊಂದಿಗೆ ಅಳವಡಿಸಿಕೊಂಡು ಕಾರ್ಯನಿರ್ವಹಿಸಿದಾಗ ಸಹಕಾರ ಚಳುವಳಿಯ ಸುಸ್ಥಿರ ಬೆಳವಣಿಗೆ ಆಗಿ ಹೆಚ್ಚು ಪರಿಣಾಮಕಾರಿಯಾಗಿ ಕೆಲಸ ಮಾಡಲು ಸಾಧ್ಯ ಎಂಬುದು ನನ್ನ ಅಭಿಪ್ರಾಯ. ನಾವು ಸಂಖ್ಯಾತ್ಮಕವಾಗಿ ಬೆಳೆಯಬೇಕುನಿಜ ಆದರೆ, ಗುಣಾತ್ಮಕ ಬೆಳವಣಿಗೆಯಿಂದ ಮಾತ್ರ ಸುಸ್ಥಿರ ಬೆಳವಣಿಗೆ ಎಂದು ನಾನು ನಂಬಿದ್ದೇನೆ. ಆದ್ದರಿಂದಲೇ “ಸೌಹಾರ್ದ ಸಹಕಾರಿಗಳ ನಡೆ ಗುಣಮಟ್ಟದ ಕಡೆ” ಎಂದು ಸಂಯುಕ್ತ ಸಹಕಾರಿಯ ಅತ್ಯಂತ ಮಹತ್ವದ ಪ್ರಸ್ತಕ ಗೋಷ ವಾಕ್ಯವನ್ನು ವಿನೂತನವಾಗಿ ಹೆಸರಿಸಿದೆ.',
  ];

  return (
    <main className="min-h-screen bg-[#071e38] text-slate-100">
      <PageHero
        breadcrumbs={[
          { label: locale === 'kn' ? 'ಮುಖಪುಟ' : 'Home', href: '/' },
          { label: locale === 'kn' ? 'ಸೌಹಾರ್ದ' : 'Souharda', href: '/souharda' },
          { label: locale === 'kn' ? 'ನಮ್ಮ ಧ್ವನಿ' : 'Our Voice' },
        ]}
        title={locale === 'kn' ? 'ನಮ್ಮ ಧ್ವನಿ — ಅಧ್ಯಕ್ಷರು ಮತ್ತು ವ್ಯವಸ್ಥಾಪಕ ನಿರ್ದೇಶಕರು' : 'Our Voice — President & MD'}
        subtitle={
          locale === 'kn'
            ? 'ಕರ್ನಾಟಕ ರಾಜ್ಯ ಸೌಹಾರ್ದ ಸಂಯುಕ್ತ ಸಹಕಾರಿ ನಿಯಮಿತ — ಅಧ್ಯಕ್ಷರು ಹಾಗೂ ವ್ಯವಸ್ಥಾಪಕ ನಿರ್ದೇಶಕರ ಸಂದೇಶಗಳು'
            : 'Karnataka State Souharda Federal Co-operative Ltd. — Messages from the President and Managing Director'
        }
        themeColor="blue"
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12 space-y-12">
        {/* 1. President Section: Photo on Left, Message on Right */}
        <section aria-labelledby="president-message-heading">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <aside className="lg:col-span-4 bg-[#0d3560] border border-sky-400/25 rounded-xl p-5 sm:p-6 shadow-lg space-y-5">
              <div className="w-full aspect-[3/4] rounded-lg overflow-hidden bg-[#082442] border border-sky-400/20">
                {!presidentImgError ? (
                  <img
                    src={PRESIDENT_IMAGE}
                    alt={locale === 'kn' ? 'ಶ್ರೀ ಜಿ. ನಂಜನಗೌಡ - ಅಧ್ಯಕ್ಷರು' : 'Sri G Nanajangouda - President'}
                    className="w-full h-full object-cover object-top"
                    onError={() => setPresidentImgError(true)}
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-xs font-semibold text-sky-200/80 p-4 text-center">
                    {locale === 'kn' ? 'ಭಾವಚಿತ್ರ ಲಭ್ಯವಿಲ್ಲ' : 'President portrait unavailable'}
                  </div>
                )}
              </div>

              <div>
                <h2 id="president-message-heading" className="text-xl font-bold text-amber-300">
                  {locale === 'kn' ? 'ಶ್ರೀ ಜಿ. ನಂಜನಗೌಡ' : 'Sri G Nanajangouda'}
                </h2>
                <p className="mt-1 text-sm font-semibold text-white">
                  {locale === 'kn' ? 'ಅಧ್ಯಕ್ಷರು' : 'President'}
                </p>
                <p className="mt-1 text-sm text-sky-100/90">
                  {locale === 'kn' ? 'ವಿಜಯನಗರ' : 'Vijayanagar'}
                </p>

                <a
                  href="tel:8095419712"
                  className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-sky-200 hover:text-amber-300 transition-colors"
                >
                  <Phone className="w-4 h-4 text-amber-300" />
                  80954 19712
                </a>
              </div>
            </aside>

            <article className="lg:col-span-8 bg-[#0c3159] border border-sky-400/25 rounded-xl p-6 sm:p-8 shadow-lg space-y-5">
              <div className="border-b border-sky-400/20 pb-4">
                <span className="text-xs font-bold uppercase tracking-wider text-sky-200/80">
                  {locale === 'kn' ? 'ಅಧ್ಯಕ್ಷರ ಸಂದೇಶ' : 'President Message'}
                </span>
                <p className="mt-2 text-base sm:text-lg font-bold text-amber-300 leading-relaxed">
                  ಆಡಳಿತ ಮಂಡಳಿಯವರ ಜವಾಬ್ದಾರಿಯುತ ಕಾರ್ಯನಿರ್ವಹಣೆ - ಸಿಬ್ಬಂದಿಯವರ ಶಿಸ್ತು ಬದ್ಧತೆ, ಲಾಭ-ಸೇವೆ ಕಲ್ಪಿತ ಸಹಕಾರ ಕ್ಷೇತ್ರದ ನಿರ್ಮಾಣ..
                </p>
              </div>

              <div className="space-y-4 text-sm sm:text-[15px] leading-8 text-slate-100">
                {presidentParagraphsKn.map((text, index) => (
                  <p key={index}>{text}</p>
                ))}
              </div>

              <div className="pt-4 border-t border-sky-400/20 text-right space-y-1">
                <p className="text-base font-bold text-amber-300">(ಜಿ. ನಂಜನಗೌಡ )</p>
                <p className="text-sm font-semibold text-sky-100">ಅಧ್ಯಕ್ಷರು</p>
              </div>
            </article>
          </div>
        </section>

        {/* 2. MD Section: Content on Left, Photo on Right */}
        <section aria-labelledby="md-message-heading" className="pt-4 border-t border-sky-400/20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <article className="order-2 lg:order-1 lg:col-span-8 bg-[#0c3159] border border-sky-400/25 rounded-xl p-6 sm:p-8 shadow-lg space-y-5">
              <div className="border-b border-sky-400/20 pb-4">
                <span className="text-xs font-bold uppercase tracking-wider text-sky-200/80">
                  {locale === 'kn' ? 'ವ್ಯವಸ್ಥಾಪಕ ನಿರ್ದೇಶಕರ ಸಂದೇಶ' : 'Managing Director Message'}
                </span>
                <p className="mt-2 text-base sm:text-lg font-bold text-amber-300 leading-relaxed">
                  ಆರ್ಥಿಕ ಶಿಸ್ತು ಹಾಗೂ ವೃತ್ತಿ ನೈಪುಣ್ಯ ಕೌಶಲ್ಯಗಳಿಂದ ವೈವಿಧ್ಯಮಯ ಕಾರ್ಯನಿರ್ವಹಣೆಯೇ ನಮ್ಮ ಅಸ್ತಿತ್ವ ಮತ್ತು ಪ್ರಗತಿಯ ಸಂಕೇತ.
                </p>
              </div>

              <div className="space-y-4 text-sm sm:text-[15px] leading-8 text-slate-100">
                {mdParagraphsKn.map((text, index) => (
                  <p key={index}>{text}</p>
                ))}
              </div>

              <div className="pt-4 border-t border-sky-400/20 text-right space-y-1">
                <p className="text-sm font-semibold text-sky-100">ವಂದನೆಗಳೊಂದಿಗೆ</p>
                <p className="text-sm font-semibold text-sky-100">ಇಂತಿ ತಮ್ಮ ಸಹಕಾರಿ ಬಂಧು</p>
                <p className="text-base font-bold text-amber-300">ಶರಣಗೌಡ ಜಿ. ಪಾಟೀಲ</p>
              </div>
            </article>

            <aside className="order-1 lg:order-2 lg:col-span-4 bg-[#0d3560] border border-sky-400/25 rounded-xl p-5 sm:p-6 shadow-lg space-y-5">
              <div className="w-full aspect-[3/4] rounded-lg overflow-hidden bg-[#082442] border border-sky-400/20">
                {!mdImgError ? (
                  <img
                    src={MD_IMAGE}
                    alt={locale === 'kn' ? 'ಶರಣಗೌಡ ಜಿ. ಪಾಟೀಲ - ವ್ಯವಸ್ಥಾಪಕ ನಿರ್ದೇಶಕರು' : 'Sharanagouda G Patil - Managing Director'}
                    className="w-full h-full object-cover object-top"
                    onError={() => setMdImgError(true)}
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-xs font-semibold text-sky-200/80 p-4 text-center">
                    {locale === 'kn' ? 'ಭಾವಚಿತ್ರ ಲಭ್ಯವಿಲ್ಲ' : 'MD portrait unavailable'}
                  </div>
                )}
              </div>

              <div>
                <h2 id="md-message-heading" className="text-xl font-bold text-amber-300">
                  {locale === 'kn' ? 'ಶರಣಗೌಡ ಜಿ. ಪಾಟೀಲ' : 'Sharanagouda G Patil'}
                </h2>
                <p className="mt-1 text-sm font-semibold text-white">
                  {locale === 'kn' ? 'ವ್ಯವಸ್ಥಾಪಕ ನಿರ್ದೇಶಕರು' : 'Managing Director'}
                </p>
              </div>
            </aside>
          </div>
        </section>
      </div>
    </main>
  );
}