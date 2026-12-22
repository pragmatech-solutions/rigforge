import type { MemoryType } from '@/common/types/product.type';
import { createProduct } from './create-product.function';

type MemoryRow = [
	brand: string,
	name: string,
	price: number,
	capacity: string,
	memoryType: MemoryType,
	speed: string,
];

const memoryRows: MemoryRow[] = [
	[
		'Kingston',
		'Fury Beast 16GB DDR4 Kit',
		16900,
		'16GB (2 x 8GB)',
		'DDR4',
		'3200 MT/s',
	],
	[
		'Corsair',
		'Vengeance LPX 32GB DDR4 Kit',
		29900,
		'32GB (2 x 16GB)',
		'DDR4',
		'3600 MT/s',
	],
	[
		'Kingston',
		'Fury Beast 32GB DDR5 Kit',
		44900,
		'32GB (2 x 16GB)',
		'DDR5',
		'5600 MT/s',
	],
	[
		'G.Skill',
		'Flare X5 32GB DDR5 Kit',
		52900,
		'32GB (2 x 16GB)',
		'DDR5',
		'6000 MT/s',
	],
	[
		'Corsair',
		'Vengeance RGB 64GB DDR5 Kit',
		98900,
		'64GB (2 x 32GB)',
		'DDR5',
		'6000 MT/s',
	],
];

type StorageRow = [
	brand: string,
	name: string,
	price: number,
	compareAtPrice: number | undefined,
	capacity: string,
	readSpeed: string,
];

const storageRows: StorageRow[] = [
	['Kingston', 'NV3 500GB', 14900, undefined, '500GB', '5,000 MB/s'],
	['WD', 'Blue SN5100 1TB', 25900, 29500, '1TB', '7,100 MB/s'],
	['Samsung', '990 Pro 2TB', 58900, undefined, '2TB', '7,450 MB/s'],
	['Samsung', '9100 Pro 2TB', 84900, undefined, '2TB', '14,700 MB/s'],
];

export const memoryKits = memoryRows.map(
	([brand, name, price, capacity, memoryType, speed]) =>
		createProduct({
			brand,
			name: `${brand} ${name}`,
			category: 'memory',
			price,
			summary: `${capacity}, ${memoryType}, ${speed}`,
			specifications: [
				{ label: 'Capacity', value: capacity },
				{ label: 'Memory type', value: memoryType },
				{ label: 'Speed', value: speed },
			],
			part: { memoryType, powerDraw: 10 },
		}),
);

export const storageDrives = storageRows.map(
	([brand, name, price, compareAtPrice, capacity, readSpeed]) =>
		createProduct({
			brand,
			name: `${brand} ${name} NVMe SSD`,
			category: 'storage',
			price,
			compareAtPrice,
			summary: `${capacity} M.2, reads up to ${readSpeed}`,
			specifications: [
				{ label: 'Capacity', value: capacity },
				{ label: 'Read speed', value: readSpeed },
				{ label: 'Format', value: 'M.2 2280' },
			],
			part: { powerDraw: 10 },
		}),
);
