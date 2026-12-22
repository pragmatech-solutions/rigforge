import type { CategorySlug } from '@/common/constants/categories';

export type ProductSpecification = { label: string; value: string };

export type ProductOptionChoice = {
	id: string;
	label: string;
	priceDifference: number;
};

/** The first choice always matches the specification the product ships with. */
export type ProductOption = {
	id: string;
	label: string;
	choices: ProductOptionChoice[];
};

export type SelectedOptions = Record<string, string>;

export type MemoryType = 'DDR4' | 'DDR5';
export type BoardSize = 'ATX' | 'Micro-ATX' | 'Mini-ITX';

/** Facts the PC builder needs to decide whether parts fit together. */
export type PartDetails = {
	socket?: string;
	supportedSockets?: string[];
	memoryType?: MemoryType;
	boardSize?: BoardSize;
	supportedBoardSizes?: BoardSize[];
	powerDraw?: number;
	powerCapacity?: number;
	coolingCapacity?: number;
	lengthInMillimetres?: number;
	maximumCardLength?: number;
	performanceScore?: number;
};

export type Product = {
	slug: string;
	name: string;
	brand: string;
	category: CategorySlug;
	price: number;
	compareAtPrice?: number;
	isInStock: boolean;
	summary: string;
	specifications: ProductSpecification[];
	options?: ProductOption[];
	series?: string;
	part?: PartDetails;
};
