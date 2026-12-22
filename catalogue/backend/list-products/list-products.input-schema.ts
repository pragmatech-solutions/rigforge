import { z } from 'zod';

export const sortOptions = [
	{ value: 'featured', label: 'Featured' },
	{ value: 'price-low', label: 'Price: low to high' },
	{ value: 'price-high', label: 'Price: high to low' },
	{ value: 'discount', label: 'Biggest discount' },
	{ value: 'name', label: 'Name: A to Z' },
] as const;

const commaSeparatedList = z
	.string()
	.optional()
	.transform((text) => (text ? text.split(',').filter(Boolean) : []))
	.catch([]);

const flag = z
	.string()
	.optional()
	.transform((text) => text === '1')
	.catch(false);

/** Reads straight from the address bar, so bad values fall back to defaults. */
export const listProductsInputSchema = z.object({
	search: z.string().trim().max(80).optional().catch(undefined),
	categories: commaSeparatedList,
	brands: commaSeparatedList,
	maxPrice: z.coerce.number().positive().optional().catch(undefined),
	inStock: flag,
	onSale: flag,
	sort: z
		.enum(['featured', 'price-low', 'price-high', 'discount', 'name'])
		.catch('featured'),
	page: z.coerce.number().int().positive().catch(1),
});

export type ListProductsInput = z.infer<typeof listProductsInputSchema>;
