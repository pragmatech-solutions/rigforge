import type { CategorySlug } from '@/common/constants/categories';
import type { Product } from '@/common/types/product.type';

export type ListProductsResult = {
	items: Product[];
	total: number;
	page: number;
	pageSize: number;
	totalPages: number;
	/** Choices for the filter panel, before the visitor's own filters. */
	availableBrands: string[];
	availableCategories: { slug: CategorySlug; label: string }[];
	highestPrice: number;
};
