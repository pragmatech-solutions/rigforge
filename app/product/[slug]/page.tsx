import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
	getProduct,
	getRelatedProducts,
} from '@/catalogue/backend/get-product';
import { ProductCard } from '@/common/components/product-card';
import { findCategory } from '@/common/constants/categories';
import { ProductDetails } from '@/product/frontend/product-details';
import { ProductReviews } from '@/product/frontend/product-reviews';

type ProductPageProps = { params: Promise<{ slug: string }> };

export async function generateMetadata({
	params,
}: ProductPageProps): Promise<Metadata> {
	return { title: getProduct((await params).slug)?.name };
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
