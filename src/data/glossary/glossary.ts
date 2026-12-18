import type { LocalizedText } from '@/src/types';

export interface FalseFriendEntry {
  id: string;
  englishTerm: string;
  trapMeaning: LocalizedText;
  actualMeaning: LocalizedText;
  correctAlternativeEn: string;
  exampleEn: string;
}

export const FALSE_FRIENDS_AND_TRAPS: FalseFriendEntry[] = [
  {
    id: 'ff-1',
    englishTerm: 'technique vs. machinery',
    trapMeaning: {
      uz: '«Техника» deganda koʻpchilik «technique» deydi, lekin u usul/mahorat maʼnosini beradi.',
      en: 'Saying "farm technique" when you mean physical tractors and harvesters.',
      ru: 'Слово «technique» означает приём или метод работы, а не физические машины.',
    },
    actualMeaning: {
      uz: 'Qishloq xoʻjaligi mashinalari uchun «agricultural machinery» yoki «farm equipment» ishlating.',
      en: 'Use "agricultural machinery" or "farm equipment" for physical machines.',
      ru: 'Для сельхозмашин используйте «agricultural machinery» или «farm equipment».',
    },
    correctAlternativeEn: 'agricultural machinery / farm equipment',
    exampleEn: 'The farm invested in modern agricultural machinery.',
  },
  {
    id: 'ff-2',
    englishTerm: 'control vs. check / inspect',
    trapMeaning: {
      uz: '«Контроль» soʻzini «control oil level» deb tarjima qilish xato boʻlishi mumkin.',
      en: '"Control" means to command or steer, not to verify a fluid level.',
      ru: '«Control» означает «управлять», а не «проверять/осматривать».',
    },
    actualMeaning: {
      uz: 'Tekshirish uchun «check» yoki «inspect» feʼlini ishlating.',
      en: 'Use "check" or "inspect" for verifying oil, pressure, or bolts.',
      ru: 'Для проверки уровня масла, давления или крепежа используйте «check» или «inspect».',
    },
    correctAlternativeEn: 'check / inspect',
    exampleEn: 'Always check the engine oil level before starting the tractor.',
  },
  {
    id: 'ff-3',
    englishTerm: 'engine vs. motor',
    trapMeaning: {
      uz: 'Ikkalasini ham bir xil deb oʻylash.',
      en: 'Using "motor" for a tractor’s diesel combustion unit.',
      ru: 'Путаница между «engine» и «motor».',
    },
    actualMeaning: {
      uz: 'Yonilgʻi yoquvchi ichki yonuv dvigateli — «engine»; elektr yuritma — «electric motor».',
      en: 'Internal combustion units run on fuel ("diesel engine"); electric units are "motors".',
      ru: 'Двигатель внутреннего сгорания — «diesel engine»; электродвигатель — «electric motor».',
    },
    correctAlternativeEn: 'diesel engine / electric motor',
    exampleEn: 'The 120-horsepower diesel engine drives the hydraulic pump.',
  },
  {
    id: 'ff-4',
    englishTerm: 'actual vs. current / up-to-date',
    trapMeaning: {
      uz: '«Актуальный» soʻzini «actual» deb olish.',
      en: '"Actual" means real or true, not "current / modern".',
      ru: '«Actual» означает «фактический/реальный», а не «актуальный».',
    },
    actualMeaning: {
      uz: 'Hozirgi/dolzarb maʼnosida «current» yoki «relevant» ishlating.',
      en: 'Use "current" or "up-to-date" for modern specifications.',
      ru: 'Для значения «текущий/актуальный» используйте «current» или «up-to-date».',
    },
    correctAlternativeEn: 'current / up-to-date',
    exampleEn: 'Please check the current service schedule in the manual.',
  },
  {
    id: 'ff-5',
    englishTerm: 'cabin vs. cab',
    trapMeaning: {
      uz: 'Kema yoki samolyot kabinasi maʼnosidagi «cabin»ni traktorga qoʻllash.',
      en: 'Using "cabin" (ship/wood house) instead of tractor "cab".',
      ru: 'Использование «cabin» вместо профессионального «operator cab».',
    },
    actualMeaning: {
      uz: 'Traktor va kombayn uchun qisqa «cab» yoki «operator cab» qoʻllanadi.',
      en: 'Agricultural machines have an "operator cab" (or simply "cab").',
      ru: 'Для трактора и комбайна правильно говорить «cab» или «operator cab».',
    },
    correctAlternativeEn: 'operator cab',
    exampleEn: 'The air-conditioned operator cab reduces driver fatigue.',
  },
  {
    id: 'ff-6',
    englishTerm: 'gas vs. diesel / fuel',
    trapMeaning: {
      uz: '«Газ» yoki «бензин» bilan adashtirish.',
      en: 'Calling diesel fuel "gas" in a tractor workshop.',
      ru: 'Называть дизельное топливо словом «gas».',
    },
    actualMeaning: {
      uz: 'Traktorlar odatda «diesel fuel»da ishlaydi; «gas» (US) esa benzinni anglatadi.',
      en: 'Tractors typically run on "diesel fuel" (not gasoline/"gas").',
      ru: 'Тракторы работают на «diesel fuel», а «gas» в США означает бензин.',
    },
    correctAlternativeEn: 'diesel fuel',
    exampleEn: 'Fill the tank with clean diesel fuel before field work.',
  },
];
