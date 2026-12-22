import Link from 'next/link';
import { AddToCartButton } from '@/cart/frontend/add-to-cart-button';
import { Price } from '@/common/components/price';
import { ProductImage } from '@/common/components/product-image';
import type { Product } from '@/common/types/product.type';

export function ProductCard({ product }: { product: Product }) {
	return (
		<article className="group relative flex flex-col rounded-xl border bg-card p-3 transition-colors hover:border-primary/50">
			<ProductImage category={product.category} slug={product.slug} />
			<div className="flex flex-1 flex-col gap-1 px-1 pt-3 pb-3">
				<h3 className="leading-snug font-semibold">
					<Link
						href={`/product/${product.slug}`}
						className="after:absolute after:inset-0 after:rounded-xl group-hover:text-primary focus-visible:outline-none focus-visible:after:ring-3 focus-visible:after:ring-ring/50"
					>
						{product.name}
					</Link>
				</h3>
				<p className="text-sm text-muted-foreground">{product.summary}</p>
				<Price
					price={product.price}
					compareAtPrice={product.compareAtPrice}
					className="mt-auto pt-2"
				/>
			</div>
			<AddToCartButton product={product} className="relative z-10 w-full" />
		</article>
	);
}
