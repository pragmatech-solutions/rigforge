import type { MemoryType, ProductOption } from '@/common/types/product.type';
import { createProduct } from './create-product.function';

type Row = [
	series: string,
	model: string,
	price: number,
	compareAtPrice: number | undefined,
	processor: string,
	graphics: string,
	memory: 16 | 32,
	memoryType: MemoryType,
	storage: '500GB' | '1TB' | '2TB',
];

const rows: Row[] = [
	[
		'Spark',
		'One',
		214900,
		undefined,
		'Ryzen 5 5600',
		'RTX 5060 8GB',
		16,
		'DDR4',
		'500GB',
	],
	[
		'Spark',
		'Two',
		239900,
		256000,
		'Core i5-12400F',
		'RX 9060 XT 16GB',
		16,
		'DDR4',
		'1TB',
	],
	[
		'Spark',
		'Three',
		264900,
		undefined,
		'Core i5-14400F',
		'RX 9060 XT 16GB',
		32,
		'DDR4',
		'1TB',
	],
	[
		'Anvil',
		'One',
		389900,
		undefined,
		'Ryzen 5 9600X',
		'RTX 5060 Ti 16GB',
		32,
		'DDR5',
		'1TB',
	],
	[
		'Anvil',
		'Two',
		459900,
		489000,
		'Ryzen 5 9600X',
		'RTX 5070 12GB',
		32,
		'DDR5',
		'1TB',
	],
	[
		'Anvil',
		'Three',
		499900,
		undefined,
		'Core i7-14700K',
		'RTX 5070 12GB',
		32,
		'DDR5',
		'1TB',
	],
	[
		'Crucible',
		'One',
		579900,
		undefined,
		'Ryzen 7 7800X3D',
		'RX 9070 XT 16GB',
		32,
		'DDR5',
		'1TB',
	],
	[
		'Crucible',
		'Two',
		634900,
		undefined,
		'Ryzen 7 7800X3D',
		'RTX 5070 Ti 16GB',
		32,
		'DDR5',
		'2TB',
	],
	[
		'Crucible',
		'Three',
		849900,
		undefined,
		'Ryzen 7 9800X3D',
		'RTX 5080 16GB',
		32,
		'DDR5',
		'2TB',
	],
];

const memoryPrices = {
	DDR4: { 16: 0, 32: 13000, 64: 39000 },
	DDR5: { 16: 0, 32: 21000, 64: 72000 },
};
const storagePrices = { '500GB': 0, '1TB': 11000, '2TB': 44000, '4TB': 98000 };

function createMemoryOption(
	base: 16 | 32,
	memoryType: MemoryType,
): ProductOption {
	const prices = memoryPrices[memoryType];
	const capacities = ([16, 32, 64] as const).filter((size) => size >= base);

	return {
		id: 'memory',
		label: 'Memory',
		choices: capacities.map((size) => ({
			id: `${size}gb`,
			label: `${size}GB ${memoryType}`,
			priceDifference: prices[size] - prices[base],
		})),
	};
}

function createStorageOption(base: '500GB' | '1TB' | '2TB'): ProductOption {
	const sizes = (['500GB', '1TB', '2TB', '4TB'] as const).filter(
		(size) => storagePrices[size] >= storagePrices[base],
	);

	return {
		id: 'storage',
		label: 'Storage',
		choices: sizes.map((size) => ({
			id: size.toLowerCase(),
			label: `${size} NVMe SSD`,
			priceDifference: storagePrices[size] - storagePrices[base],
		})),
	};
}

export const prebuilts = rows.map(
	([
		series,
		model,
		price,
		compareAtPrice,
		processor,
		graphics,
		memory,
		memoryType,
		storage,
	]) =>
		createProduct({
			brand: 'RigForge',
			name: `${series} ${model}`,
			series,
			category: 'prebuilts',
			price,
			compareAtPrice,
			summary: `${processor}, ${graphics}`,
			specifications: [
				{ label: 'Processor', value: processor },
				{ label: 'Graphics', value: graphics },
				{ label: 'Memory', value: `${memory}GB ${memoryType}` },
				{ label: 'Storage', value: `${storage} NVMe SSD` },
			],
			options: [
				createMemoryOption(memory, memoryType),
				createStorageOption(storage),
			],
		}),
);
