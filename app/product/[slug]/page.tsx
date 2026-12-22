import type { Metadata } from 'next';
import { createPageMetadata } from '@/common/utils/create-page-metadata.function';
import { formatPrice } from '@/common/utils/format-price.function';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
	getProduct,
	getRelatedProducts,
} from '@/catalogue/backend/get-product';
import { ProductCard } from '@/common/components/product-card';
import {
	categoryPhotos,
	productPhotos,
} from '@/common/constants/product-photos';
import { findCategory } from '@/common/constants/categories';
import { ProductDetails } from '@/product/frontend/product-details';
import { ProductReviews } from '@/product/frontend/product-reviews';

/** Longer names would push the title past what search results show. */
const LONGEST_NAME_WITH_SUFFIX = 32;

type ProductPageProps = { params: Promise<{ slug: string }> };

export async function generateMetadata({
	params,
}: ProductPageProps): Promise<Metadata> {
	const product = getProduct((await params).slug);

	if (!product) {
		return {};
	}

	const category = findCategory(product.category)?.label;

	return createPageMetadata({
		title:
			product.name.length <= LONGEST_NAME_WITH_SUFFIX
				? `${product.name} Price in Pakistan`
				: `${product.name} Price`,
		description: `${product.name}: ${product.summary}. ${formatPrice(product.price)}, ${product.isInStock ? 'in stock' : 'out of stock'}. See specifications and more in ${category}.`,
		path: `/product/${product.slug}`,
		imagePath: `/products/${productPhotos[product.slug] ?? categoryPhotos[product.category]}.webp`,
	});
}

export default async function ProductPage({ params }: ProductPageProps) {
	const product = getProduct((await params).slug);

	if (!product) {
		notFound();
	}

	return (
		<div className="page-width py-6 sm:py-10">
			<nav aria-label="Breadcrumb" className="mb-6 text-sm">
				<Link
					href={
						product.category === 'prebuilts'
							? '/prebuilts'
							: `/shop/${product.category}`
					}
					className="font-medium text-primary underline underline-offset-4"
				>
					{findCategory(product.category)?.label}
				</Link>
			</nav>
			<ProductDetails key={product.slug} product={product} />
			<ProductReviews slug={product.slug} />
			<section className="mt-16">
				<h2 className="heading mb-5 text-2xl">Similar products</h2>
				<div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
					{getRelatedProducts(product).map((relatedProduct) => (
						<ProductCard key={relatedProduct.slug} product={relatedProduct} />
					))}
				</div>
			</section>
		</div>
	);
}
