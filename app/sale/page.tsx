import type { Metadata } from 'next';
import { createPageMetadata } from '@/common/utils/create-page-metadata.function';
import {
	ProductListing,
	type RawSearchParams,
} from '@/catalogue/frontend/product-listing';
import { PageHeading } from '@/common/components/page-heading';

export const metadata: Metadata = createPageMetadata({
	title: 'PC Parts & Gaming Deals in Pakistan',
	description:
		'Discounts on graphics cards, monitors, prebuilt PCs and gaming gear. Sort by the biggest saving or filter by brand and price.',
	path: '/sale',
});

type SalePageProps = { searchParams: Promise<RawSearchParams> };

export default async function SalePage({ searchParams }: SalePageProps) {
	return (
		<div className="page-width py-10">
			<PageHeading
				title="Deals"
				description="Everything that is currently below its usual price."
			/>
			<ProductListing searchParams={await searchParams} onSale />
		</div>
	);
}
