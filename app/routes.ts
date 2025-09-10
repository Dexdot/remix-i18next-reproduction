import { type RouteConfig, index, route } from '@react-router/dev/routes';

export default [
	route(':lang?', './routes/lang-route.tsx', [
		index('./routes/home.tsx'),
		route('about', './routes/about.tsx'),

		route(':username', './routes/profile-detail.tsx'),
		route(':username/posts', './routes/profile-detail-posts.tsx')
	]),
	route('api/locales/:lng/:ns', './routes/locales.ts')
] satisfies RouteConfig;

// export default [
// 	index('./routes/home.tsx'),
// 	route('about', './routes/about.tsx'),
// 	route('api/locales/:lng/:ns', './routes/locales.ts'),

// 	route(':username', './routes/profile-detail.tsx'),
// 	route(':username', './routes/profile-detail.tsx'),
// 	route(':username/posts', './routes/profile-detail-posts.tsx')
// ] satisfies RouteConfig;
