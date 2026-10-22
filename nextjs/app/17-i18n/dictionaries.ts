const dictionaries = {
  ko: () => Promise.resolve({ title: '안녕하세요', description: '다국어 공부' }),
  en: () => Promise.resolve({ title: 'Hello', description: 'i18n study' }),
  ja: () => Promise.resolve({ title: 'こんにちは', description: '多言語の勉強' }),
};

export type Locale = keyof typeof dictionaries;
export const getDictionary = (locale: Locale) => dictionaries[locale]();
