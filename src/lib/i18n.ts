export const locales = ['en', 'zh-tw', 'ja'] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = 'en';

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

/** Value for the HTML `lang` attribute and `hreflang`. */
export const htmlLang: Record<Locale, string> = {
  en: 'en',
  'zh-tw': 'zh-Hant-TW',
  ja: 'ja',
};

/** Each language named in itself, for the language switcher. */
export const localeName: Record<Locale, string> = {
  en: 'English',
  'zh-tw': '繁體中文',
  ja: '日本語',
};

const en = {
  siteTitle: 'Raymond Huang',
  siteDescription:
    'Raymond Huang (黃暐哲), cloud and platform engineer: infrastructure, SRE, and backend systems.',
  nav: { cv: 'CV', language: 'Language', main: 'Main', theme: 'Dark theme' },
  home: {
    now: 'Now',
    work: 'Selected work',
    readCv: 'Read the CV',
    email: 'Email',
  },
  uptime: {
    title: 'On call for production since April 2023',
    count: '0 major outages',
    summary: (months: number) =>
      `On call for production for ${months} months, from April 2023 to now, with zero major outages.`,
    month: (label: string) => `${label}: no major outage`,
  },
  cv: {
    title: 'CV',
    summary: 'Summary',
    experience: 'Experience',
    projects: 'Side project',
    skills: 'Skills',
    education: 'Education and publication',
    languages: 'Languages',
    print: 'Print or save as PDF',
    present: 'Present',
  },
  notFound: { title: 'Page not found', text: 'This address does not match any page.', home: 'Go to the home page' },
  footer: { site: 'A FORNOXYS site' },
};

export type Dictionary = typeof en;

const zhTw: Dictionary = {
  siteTitle: '黃暐哲',
  siteDescription: '黃暐哲（Raymond Huang），雲端／平台工程師：Infrastructure、SRE、後端系統。',
  nav: { cv: '履歷', language: '語言', main: '主選單', theme: '深色模式' },
  home: {
    now: '近況',
    work: '代表經歷',
    readCv: '閱讀履歷',
    email: 'Email',
  },
  uptime: {
    title: '2023 年 4 月起擔任正式環境 on-call',
    count: '重大停機 0 次',
    summary: (months) => `自 2023 年 4 月起擔任正式環境 on-call，至今 ${months} 個月，重大停機 0 次。`,
    month: (label) => `${label}：無重大停機`,
  },
  cv: {
    title: '履歷',
    summary: '專業摘要',
    experience: '工作經歷',
    projects: 'Side Project',
    skills: '技術能力',
    education: '學歷與著作',
    languages: '語言',
    print: '列印或存成 PDF',
    present: '現在',
  },
  notFound: { title: '找不到頁面', text: '這個網址沒有對應的頁面。', home: '回到首頁' },
  footer: { site: 'FORNOXYS 旗下網站' },
};

const ja: Dictionary = {
  siteTitle: '黄 暐哲',
  siteDescription:
    '黄 暐哲（HUANG Wei-Che）。クラウド／プラットフォームエンジニア。インフラ、SRE、バックエンド。',
  nav: { cv: '職務経歴書', language: '言語', main: 'メイン', theme: 'ダークモード' },
  home: {
    now: '近況',
    work: '主な実績',
    readCv: '職務経歴書を読む',
    email: 'メール',
  },
  uptime: {
    title: '2023年4月から本番環境のオンコールを担当',
    count: '大規模障害0件',
    summary: (months) =>
      `2023年4月から現在まで${months}か月間、本番環境のオンコールを担当し、大規模障害は0件です。`,
    month: (label) => `${label}：大規模障害なし`,
  },
  cv: {
    title: '職務経歴書',
    summary: '職務要約',
    experience: '職務経歴',
    projects: '個人開発',
    skills: '活かせる経験・知識・技術',
    education: '学歴・論文',
    languages: '語学',
    print: '印刷・PDFとして保存',
    present: '現在',
  },
  notFound: { title: 'ページが見つかりません', text: 'このURLに該当するページはありません。', home: 'ホームへ戻る' },
  footer: { site: 'FORNOXYSのサイト' },
};

const dictionaries: Record<Locale, Dictionary> = { en, 'zh-tw': zhTw, ja };

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}
