const languages = ['ru', 'en', 'ar'] as const;
export const supportedLanguages = [...languages];
export const fallbackLang = 'en';
export type Language = (typeof languages)[number];
export const isSupportedLang = (lang: string | null | undefined) => {
	if (lang) return supportedLanguages.includes(lang as Language);
	return false;
};
