import type { Metadata } from 'next';
import { createPageMetadata } from '@/common/utils/create-page-metadata.function';
import { listCategories } from '@/catalogue/backend/list-categories';
import { CategoryGrid } from '@/catalogue/frontend/category-grid';
import { PageHeading } from '@/common/components/page-heading';

export const metadata: Metadata = createPageMetadata({
	title: 'Gaming Desks & Chairs in Pakistan',
	description:
		'Fixed and standing desks, plus mesh, fabric and leatherette gaming chairs for your setup.',
	path: '/desks-chairs',
});

export default function DesksChairsPage() {
	return (
		<div className="page-width py-10">
			<PageHeading title="Desks and chairs" />
			<CategoryGrid categories={listCategories(['furniture'])} />
		</div>
	);
}
