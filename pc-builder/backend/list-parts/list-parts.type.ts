import type { CategorySlug } from '@/common/constants/categories';
import type { Product } from '@/common/types/product.type';

export type BuilderStepId = Extract<
	CategorySlug,
	| 'processors'
	| 'motherboards'
	| 'memory'
	| 'graphics-cards'
	| 'storage'
	| 'coolers'
	| 'power-supplies'
	| 'cases'
>;

export type BuilderStep = {
	id: BuilderStepId;
	label: string;
	hint: string;
	parts: Product[];
};
