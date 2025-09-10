import { useTranslation } from 'react-i18next';
import { Link, useParams } from 'react-router';
import { type Route } from '.react-router/types/app/routes/+types/profile-detail-posts';

export default function ProfilePosts(_: Route.ComponentProps) {
	const { t } = useTranslation();
	const { username } = useParams();

	return (
		<div>
			<h3>
				{t('profile')} posts: {username}
			</h3>
			<div>
				<Link to="/">Home</Link>
			</div>
		</div>
	);
}
