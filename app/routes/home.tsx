import { useTranslation } from 'react-i18next';
import { Link } from 'react-router';

export default function Home() {
	const { t } = useTranslation();

	return (
		<div>
			<h2>Home</h2>
			<h3>{t('title')}</h3>
			<h4>{t('subtitle')}</h4>
			<div>
				<Link to="/about">About</Link>
			</div>
		</div>
	);
}
