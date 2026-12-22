export const categories = [
	{ slug: 'processors', label: 'Processors', group: 'parts' },
	{ slug: 'graphics-cards', label: 'Graphics cards', group: 'parts' },
	{ slug: 'motherboards', label: 'Motherboards', group: 'parts' },
	{ slug: 'memory', label: 'Memory', group: 'parts' },
	{ slug: 'storage', label: 'Storage', group: 'parts' },
	{ slug: 'power-supplies', label: 'Power supplies', group: 'parts' },
	{ slug: 'coolers', label: 'CPU coolers', group: 'parts' },
	{ slug: 'cases', label: 'Cases', group: 'parts' },
	{ slug: 'monitors', label: 'Monitors', group: 'gear' },
	{ slug: 'laptops', label: 'Gaming laptops', group: 'gear' },
	{ slug: 'keyboards', label: 'Keyboards', group: 'gear' },
	{ slug: 'mice', label: 'Mice', group: 'gear' },
	{ slug: 'headsets', label: 'Headsets', group: 'gear' },
	{ slug: 'consoles', label: 'Consoles', group: 'gear' },
	{ slug: 'desks', label: 'Gaming desks', group: 'furniture' },
	{ slug: 'chairs', label: 'Gaming chairs', group: 'furniture' },
	{ slug: 'prebuilts', label: 'Prebuilt PCs', group: 'systems' },
] as const;

export type Category = (typeof categories)[number];
export type CategorySlug = Category['slug'];
export type CategoryGroup = Category['group'];

export function findCategory(slug: string) {
	return categories.find((category) => category.slug === slug);
}
