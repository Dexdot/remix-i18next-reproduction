import { useTranslation } from 'react-i18next';
import { Link, Outlet, useParams } from 'react-router';
import { type Route } from '.react-router/types/app/routes/+types/profile-detail';

export default function Profile(_: Route.ComponentProps) {
	const { t } = useTranslation();
	const { username } = useParams();

	return (
		<div>
			<h3>
				{t('profile')}: {username}
			</h3>
			<div>
				<Link to="/">Home</Link>
			</div>

			<Outlet />
		</div>
	);
}
