import type { Metadata } from 'next';
import { createPageMetadata } from '@/common/utils/create-page-metadata.function';
import {
	ProductListing,
	type RawSearchParams,
} from '@/catalogue/frontend/product-listing';
import { PageHeading } from '@/common/components/page-heading';

export const metadata: Metadata = createPageMetadata({
	title: 'Search Products',
	description:
		'Search PC parts, prebuilt PCs and gaming gear by name, brand or specification.',
	path: '/search',
	isHiddenFromSearch: true,
});

type SearchPageProps = { searchParams: Promise<RawSearchParams> };

export default async function SearchPage({ searchParams }: SearchPageProps) {
	const filters = await searchParams;
	const search = typeof filters.search === 'string' ? filters.search : '';

	return (
		<div className="page-width py-10">
			<PageHeading
				title={search ? `Results for “${search}”` : 'All products'}
			/>
			<ProductListing searchParams={filters} />
		</div>
	);
}
