import type { Metadata } from 'next';
import { listCategories } from '@/catalogue/backend/list-categories';
import { CategoryGrid } from '@/catalogue/frontend/category-grid';
import { PageHeading } from '@/common/components/page-heading';

export const metadata: Metadata = { title: 'Desks and chairs' };

export default function DesksChairsPage() {
	return (
		<div className="page-width py-10">
			<PageHeading title="Desks and chairs" />
			<CategoryGrid categories={listCategories(['furniture'])} />
		</div>
	);
}
