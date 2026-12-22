import { createProduct } from './create-product.function';

type MonitorRow = [
	brand: string,
	name: string,
	price: number,
	compareAtPrice: number | undefined,
	resolution: string,
	refreshRate: string,
	panel: string,
];

const monitorRows: MonitorRow[] = [
	['AOC', '24G4 24-inch', 39900, undefined, '1920 x 1080', '180 Hz', 'IPS'],
	[
		'ASUS',
		'TUF VG27AQ5A 27-inch',
		58900,
		67500,
		'2560 x 1440',
		'210 Hz',
		'IPS',
	],
	[
		'Samsung',
		'Odyssey G5 32-inch',
		74900,
		undefined,
		'2560 x 1440',
		'165 Hz',
		'VA',
	],
	[
		'LG',
		'UltraGear 34-inch Ultrawide',
		164900,
		182000,
		'3440 x 1440',
		'160 Hz',
		'VA',
	],
	[
		'MSI',
		'MAG 321UPX 32-inch',
		329900,
		undefined,
		'3840 x 2160',
		'240 Hz',
		'QD-OLED',
	],
];

type LaptopRow = [
	brand: string,
	name: string,
	price: number,
	processor: string,
	graphics: string,
	display: string,
];

const laptopRows: LaptopRow[] = [
	[
		'Lenovo',
		'LOQ 15',
		289900,
		'Core i5-13450HX',
		'RTX 5050 8GB',
		'15.6-inch, 144 Hz',
	],
	[
		'ASUS',
		'TUF Gaming A16',
		389900,
		'Ryzen 7 260',
		'RTX 5060 8GB',
		'16-inch, 165 Hz',
	],
	[
		'HP',
		'Omen 16',
		459900,
		'Core i7-14650HX',
		'RTX 5060 8GB',
		'16.1-inch, 144 Hz',
	],
	[
		'Lenovo',
		'Legion 5i',
		549900,
		'Core i7-14700HX',
		'RTX 5070 8GB',
		'15.1-inch OLED, 165 Hz',
	],
];

export const monitors = monitorRows.map(
	([brand, name, price, compareAtPrice, resolution, refreshRate, panel]) =>
		createProduct({
			brand,
			name: `${brand} ${name}`,
			category: 'monitors',
			price,
			compareAtPrice,
			summary: `${resolution}, ${refreshRate}, ${panel}`,
			specifications: [
				{ label: 'Resolution', value: resolution },
				{ label: 'Refresh rate', value: refreshRate },
				{ label: 'Panel', value: panel },
			],
		}),
);

export const laptops = laptopRows.map(
	([brand, name, price, processor, graphics, display]) =>
		createProduct({
			brand,
			name: `${brand} ${name}`,
			category: 'laptops',
			price,
			summary: `${processor}, ${graphics}`,
			specifications: [
				{ label: 'Processor', value: processor },
				{ label: 'Graphics', value: graphics },
				{ label: 'Display', value: display },
				{ label: 'Memory', value: '16GB DDR5' },
			],
			options: [
				{
					id: 'memory',
					label: 'Memory',
					choices: [
						{ id: '16gb', label: '16GB DDR5', priceDifference: 0 },
						{ id: '32gb', label: '32GB DDR5', priceDifference: 21000 },
					],
				},
			],
		}),
);
