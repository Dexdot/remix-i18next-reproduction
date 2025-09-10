import { unstable_createI18nextMiddleware } from 'remix-i18next/middleware';
import { fallbackLang, supportedLanguages } from '@/i18n/consts';
import ar from '@/locales/ar';
import en from '@/locales/en';
import ru from '@/locales/ru';

export const [i18nextMiddleware, getLocale, getInstance] =
	unstable_createI18nextMiddleware({
		detection: {
			supportedLanguages: supportedLanguages,
			fallbackLanguage: fallbackLang,
			findLocale: (request) => {
				let locale = new URL(request.url).pathname.split('/').at(1);
				return Promise.resolve(locale || fallbackLang);
			}
		},
		i18next: {
			resources: {
				en: { translation: en },
				ru: { translation: ru },
				ar: { translation: ar }
			}
		}
	});
