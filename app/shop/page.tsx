import type { Metadata } from 'next';
import { createPageMetadata } from '@/common/utils/create-page-metadata.function';
import { listCategories } from '@/catalogue/backend/list-categories';
import { CategoryGrid } from '@/catalogue/frontend/category-grid';
import { PageHeading } from '@/common/components/page-heading';

export const metadata: Metadata = createPageMetadata({
	title: 'PC Parts & Gaming Gear in Pakistan',
	description:
		'Browse processors, graphics cards, motherboards, memory, storage, monitors, laptops and consoles by category.',
	path: '/shop',
});

export default function ShopPage() {
	return (
		<div className="page-width py-10">
			<PageHeading title="Shop by category" />
			<h2 className="mb-4 text-xl font-bold">PC parts</h2>
			<CategoryGrid categories={listCategories(['parts'])} />
			<h2 className="mt-12 mb-4 text-xl font-bold">Gear and consoles</h2>
			<CategoryGrid categories={listCategories(['gear'])} />
		</div>
	);
}
