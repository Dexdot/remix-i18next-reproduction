import { useTranslation } from 'react-i18next';
import { Link } from 'react-router';

export default function About() {
	const { t } = useTranslation();
	return (
		<div>
			<h2>About</h2>
			<h3>{t('title')}</h3>
			<h4>{t('subtitle')}</h4>
			<div>
				<Link to="/">Home</Link>
			</div>
		</div>
	);
}
