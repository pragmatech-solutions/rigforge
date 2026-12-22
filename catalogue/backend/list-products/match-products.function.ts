import { findCategory } from '@/common/constants/categories';
import type { Product } from '@/common/types/product.type';
import type { ListProductsInput } from './list-products.input-schema';

export function matchesSearch(product: Product, search?: string) {
	if (!search) {
		return true;
	}

	const searchableText = [
		product.name,
		product.brand,
		product.summary,
		findCategory(product.category)?.label,
	]
		.join(' ')
		.toLowerCase();

	return search
		.toLowerCase()
		.split(/\s+/)
		.every((word) => searchableText.includes(word));
}

export function matchesFilters(product: Product, input: ListProductsInput) {
	const { categories, brands, maxPrice, inStock, onSale } = input;

	return (
		(categories.length === 0 || categories.includes(product.category)) &&
		(brands.length === 0 || brands.includes(product.brand)) &&
		(maxPrice === undefined || product.price <= maxPrice) &&
		(!inStock || product.isInStock) &&
		(!onSale || product.compareAtPrice !== undefined)
	);
}
