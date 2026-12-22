import { z } from 'zod';
import { categories, type CategorySlug } from '@/common/constants/categories';
import type { Product } from '@/common/types/product.type';
import { getProductApi, searchProductsApi } from '../agent-tools.api';
import { createTool } from './create-tool.function';

const categorySlugs = categories.map(({ slug }) => slug) as [
	CategorySlug,
	...CategorySlug[],
];

function summarizeProduct(product: Product) {
	const { slug, name, category, price, compareAtPrice, isInStock, summary } =
		product;

	return { slug, name, category, price, compareAtPrice, isInStock, summary };
}

const searchInput = z.object({
	search: z.string().optional().describe('Words to match, such as "RTX 5070"'),
	category: z.enum(categorySlugs).optional(),
	maxPrice: z.number().positive().optional().describe('In Pakistani rupees'),
	inStockOnly: z.boolean().optional(),
	onSaleOnly: z.boolean().optional(),
	sort: z
		.enum(['featured', 'price-low', 'price-high', 'discount', 'name'])
		.optional(),
	page: z.number().int().positive().optional().describe('12 products a page'),
});

export const catalogueTools = [
	createTool({
		name: 'search_products',
		title: 'Search products',
		description:
			'Find PC parts, prebuilt PCs and gaming gear. Prices are in Pakistani rupees. This is a demo store, so prices are samples.',
		isReadOnly: true,
		input: searchInput,
		async run(input) {
			const filters = new URLSearchParams();
			const add = (name: string, value?: string | number) =>
				value !== undefined && filters.set(name, String(value));
			add('search', input.search);
			add('categories', input.category);
			add('maxPrice', input.maxPrice);
			add('inStock', input.inStockOnly ? 1 : undefined);
			add('onSale', input.onSaleOnly ? 1 : undefined);
			add('sort', input.sort);
			add('page', input.page);

			const { items, ...pageDetails } = await searchProductsApi(filters);

			return { ...pageDetails, products: items.map(summarizeProduct) };
		},
	}),
	createTool({
		name: 'get_product',
		title: 'Get product details',
		description:
			'Read one product’s specifications, stock and options. Options list the choice ids that add_to_cart accepts.',
		isReadOnly: true,
		input: z.object({ slug: z.string().describe('From search_products') }),
		async run({ slug }) {
			const product = await getProductApi(slug);
			const { specifications, options = [] } = product;

			return { ...summarizeProduct(product), specifications, options };
		},
	}),
];
