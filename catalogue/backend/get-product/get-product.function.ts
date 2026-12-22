import { products } from '@/catalogue/backend/data';
import type { Product } from '@/common/types/product.type';

export function getProduct(slug: string) {
	return products.find((product) => product.slug === slug);
}

export function getRelatedProducts(product: Product, limit = 4) {
	return products
		.filter(
			(candidate) =>
				candidate.category === product.category &&
				candidate.slug !== product.slug,
		)
		.sort(
			(first, second) =>
				Math.abs(first.price - product.price) -
				Math.abs(second.price - product.price),
		)
		.slice(0, limit);
}
