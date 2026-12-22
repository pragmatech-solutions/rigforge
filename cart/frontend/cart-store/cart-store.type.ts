import type { CategorySlug } from '@/common/constants/categories';
import type { SelectedOptions } from '@/common/types/product.type';

export type CartLine = {
	lineId: string;
	slug: string;
	name: string;
	category: CategorySlug;
	optionSummary: string;
	selectedOptions: SelectedOptions;
	unitPrice: number;
	quantity: number;
};
