import Link from 'next/link';
import {
	listProducts,
	listProductsInputSchema,
} from '@/catalogue/backend/list-products';
import { ProductCard } from '@/common/components/product-card';
import { FilterPanel } from './components/filter-panel';
import { ListingPagination } from './components/listing-pagination';

export type RawSearchParams = Record<string, string | string[] | undefined>;

type ProductListingProps = {
	searchParams: RawSearchParams;
	category?: string;
	onSale?: boolean;
};

export function ProductListing({
	searchParams,
	category,
	onSale,
}: ProductListingProps) {
	const input = listProductsInputSchema.parse(searchParams);
	const result = listProducts(input, { category, onSale });

	return (
		<div className="grid gap-6 lg:grid-cols-[15rem_1fr] lg:gap-8">
			<FilterPanel
				input={input}
				availableBrands={result.availableBrands}
				availableCategories={category ? [] : result.availableCategories}
				highestPrice={result.highestPrice}
				total={result.total}
			/>
			<div>
				{result.items.length > 0 ? (
					<ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
						{result.items.map((product) => (
							<li key={product.slug} className="grid">
								<ProductCard product={product} />
							</li>
						))}
					</ul>
				) : (
					<div className="rounded-xl border border-dashed p-8">
						<h2 className="text-lg font-semibold">No products match</h2>
						<p className="mt-1 text-muted-foreground">
							Try fewer filters, or{' '}
							<Link href="/shop" className="font-medium text-primary underline">
								browse every category
							</Link>
							.
						</p>
					</div>
				)}
				<ListingPagination
					page={result.page}
					totalPages={result.totalPages}
					total={result.total}
					limit={result.pageSize}
				/>
			</div>
		</div>
	);
}
