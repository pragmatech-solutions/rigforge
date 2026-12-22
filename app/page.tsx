import type { Metadata } from 'next';
import { createPageMetadata } from '@/common/utils/create-page-metadata.function';
import { Home } from '@/content/frontend/home';

export const metadata: Metadata = createPageMetadata({
	title: 'Custom Gaming PCs & PC Parts in Pakistan',
	description:
		'Build a gaming PC part by part with automatic fit checks, or choose a prebuilt PC. Processors, graphics cards, monitors and gear, delivered across Pakistan.',
	path: '/',
});

export default function HomePage() {
	return <Home />;
}
