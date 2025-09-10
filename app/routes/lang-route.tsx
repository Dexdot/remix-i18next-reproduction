import { data, Outlet } from 'react-router';
import { type Route } from '.react-router/types/app/routes/+types/lang-route';
import { getLocale } from '@/middleware/i18next';

export async function loader({ context, params }: Route.LoaderArgs) {
	const contextLang = getLocale(context);
	const paramLang = params.lang;
	console.log({ contextLang, paramLang });

	return data({});
}

export default function LangRoute() {
	return <Outlet />;
}
