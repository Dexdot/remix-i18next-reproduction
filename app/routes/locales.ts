import { cacheHeader } from 'pretty-cache-header';
import { data } from 'react-router';
import { type Route } from '.react-router/types/app/routes/+types/locales';
import { isSupportedLang, type Language } from '@/i18n/consts';
import arTranslation from '@/locales/ar';
import enTranslation from '@/locales/en';
import ruTranslation from '@/locales/ru';

const resources = {
	en: { translation: enTranslation },
	ru: { translation: ruTranslation },
	ar: { translation: arTranslation }
};

export async function loader({ params }: Route.LoaderArgs) {
	const isValidLang = !!params.lng && isSupportedLang(params.lng);
	if (!isValidLang) return data({ error: 'Invalid lng' }, { status: 400 });

	const lng = params.lng as Language;
	const namespaces = resources[lng];
	const headers = new Headers();

	// On production, we want to add cache headers to the response
	if (process.env.NODE_ENV === 'production') {
		headers.set(
			'Cache-Control',
			cacheHeader({
				maxAge: '5m', // Cache in the browser for 5 minutes
				sMaxage: '1d', // Cache in the CDN for 1 day
				// Serve stale content while revalidating for 7 days
				staleWhileRevalidate: '7d',
				// Serve stale content if there's an error for 7 days
				staleIfError: '7d'
			})
		);
	}

	return data(namespaces.translation, { headers });
}
