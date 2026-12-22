import { z } from 'zod';
import { createTool } from './create-tool.function';

const pages = {
	home: '/',
	shop: '/shop',
	prebuilts: '/prebuilts',
	'pc-builder': '/pc-builder',
	deals: '/sale',
	checkout: '/checkout',
	account: '/account',
} as const;

const pageNames = Object.keys(pages) as [
	keyof typeof pages,
	...(keyof typeof pages)[],
];

export function createNavigationTools(openPath: (path: string) => void) {
	return [
		createTool({
			name: 'open_page',
			title: 'Open a page',
			description:
				'Show the visitor a store page, or a product when productSlug is given. Checkout only opens the form: the visitor fills it in and places the order.',
			isReadOnly: false,
			input: z.object({
				page: z.enum(pageNames).optional(),
				productSlug: z.string().optional(),
			}),
			run({ page, productSlug }) {
				if (!page && !productSlug) {
					throw new Error('Give a page or a productSlug');
				}

				const path = productSlug
					? `/product/${encodeURIComponent(productSlug)}`
					: pages[page ?? 'home'];
				openPath(path);

				return { openedPath: path };
			},
		}),
	];
}
