import Link from 'next/link';
import type { CategorySummary } from '@/catalogue/backend/list-categories';
import { ProductImage } from '@/common/components/product-image';

type CategoryGridProps = { categories: CategorySummary[] };

export function CategoryGrid({ categories }: CategoryGridProps) {
	return (
		<ul className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4">
			{categories.map((category) => (
				<li key={category.slug}>
					<Link
						href={`/shop/${category.slug}`}
						className="group block h-full rounded-xl border bg-card p-2 transition-colors hover:border-primary/50"
					>
						<ProductImage category={category.slug} />
						<span className="flex flex-wrap items-baseline justify-between gap-x-2 px-1 pt-3 pb-1">
							<span className="font-semibold group-hover:text-primary">
								{category.label}
							</span>
							<span className="text-sm text-muted-foreground tabular-nums">
								{category.productCount} items
							</span>
						</span>
					</Link>
				</li>
			))}
		</ul>
	);
}
