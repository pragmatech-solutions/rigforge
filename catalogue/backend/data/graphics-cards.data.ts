import { createProduct } from './create-product.function';

type Row = [
	brand: string,
	name: string,
	price: number,
	compareAtPrice: number | undefined,
	memory: string,
	lengthInMillimetres: number,
	powerDraw: number,
	performanceScore: number,
];

const rows: Row[] = [
	[
		'ASUS',
		'Dual GeForce RTX 5060 8GB',
		104900,
		undefined,
		'8GB GDDR7',
		229,
		145,
		42,
	],
	[
		'Sapphire',
		'Pulse Radeon RX 9060 XT 16GB',
		124900,
		136500,
		'16GB GDDR6',
		240,
		160,
		46,
	],
	[
		'MSI',
		'Ventus GeForce RTX 5060 Ti 16GB',
		149900,
		undefined,
		'16GB GDDR7',
		227,
		180,
		50,
	],
	[
		'ASUS',
		'Prime GeForce RTX 5070 12GB',
		208900,
		undefined,
		'12GB GDDR7',
		304,
		250,
		66,
	],
	[
		'Sapphire',
		'Pulse Radeon RX 9070 XT 16GB',
		249900,
		268000,
		'16GB GDDR6',
		320,
		304,
		80,
	],
	[
		'Gigabyte',
		'Windforce GeForce RTX 5070 Ti 16GB',
		294900,
		undefined,
		'16GB GDDR7',
		304,
		300,
		82,
	],
	[
		'MSI',
		'Gaming Trio GeForce RTX 5080 16GB',
		429900,
		undefined,
		'16GB GDDR7',
		338,
		360,
		100,
	],
];

export const graphicsCards = rows.map(
	([brand, name, price, compareAtPrice, memory, length, powerDraw, score]) =>
		createProduct({
			brand,
			name: `${brand} ${name}`,
			category: 'graphics-cards',
			price,
			compareAtPrice,
			isInStock: !name.includes('5060 Ti'),
			summary: `${memory}, ${length} mm long, ${powerDraw} W`,
			specifications: [
				{ label: 'Video memory', value: memory },
				{ label: 'Card length', value: `${length} mm` },
				{ label: 'Board power', value: `${powerDraw} W` },
			],
			part: {
				powerDraw,
				lengthInMillimetres: length,
				performanceScore: score,
			},
		}),
);
