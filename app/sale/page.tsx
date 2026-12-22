import type { Metadata } from 'next';
import {
	ProductListing,
	type RawSearchParams,
} from '@/catalogue/frontend/product-listing';
import { PageHeading } from '@/common/components/page-heading';

export const metadata: Metadata = { title: 'Deals' };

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
