import { products } from '@/catalogue/backend/data';
import { getTotalPages } from '@/common/components/pagination/pagination.function';
import { categories } from '@/common/constants/categories';
import { sortProducts } from './sort-products.function';
import { matchesFilters, matchesSearch } from './match-products.function';
import type { ListProductsInput } from './list-products.input-schema';
import type { ListProductsResult } from './list-products.type';

const PAGE_SIZE = 12;

type FixedFilters = { category?: string; onSale?: boolean };

/** `fixed` comes from the page itself; `input` from the visitor's filters. */
export function listProducts(
	input: ListProductsInput,
	fixed: FixedFilters = {},
): ListProductsResult {
	const pageProducts = products.filter(
		(product) =>
			(!fixed.category || product.category === fixed.category) &&
			(!fixed.onSale || product.compareAtPrice !== undefined) &&
			matchesSearch(product, input.search),
	);
	const matching = sortProducts(
		pageProducts.filter((product) => matchesFilters(product, input)),
		input.sort,
	);
	const totalPages = getTotalPages(matching.length, PAGE_SIZE);
	const page = Math.min(input.page, totalPages);
	const usedCategories = new Set(pageProducts.map(({ category }) => category));

	return {
		items: matching.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE),
		total: matching.length,
		page,
		pageSize: PAGE_SIZE,
		totalPages,
		availableBrands: [
			...new Set(pageProducts.map(({ brand }) => brand)),
		].sort(),
		availableCategories: categories.filter(({ slug }) =>
			usedCategories.has(slug),
		),
		highestPrice: Math.max(0, ...pageProducts.map(({ price }) => price)),
	};
}
