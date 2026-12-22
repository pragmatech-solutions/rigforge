import type { Metadata } from 'next';
import {
	ProductListing,
	type RawSearchParams,
} from '@/catalogue/frontend/product-listing';
import { PageHeading } from '@/common/components/page-heading';

export const metadata: Metadata = { title: 'Search' };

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
