import type { CategorySlug } from '@/common/constants/categories';
import { createProduct } from './create-product.function';

type Row = [
	category: CategorySlug,
	brand: string,
	name: string,
	price: number,
	compareAtPrice: number | undefined,
	specifications: [label: string, value: string][],
];

const rows: Row[] = [
	[
		'keyboards',
		'Keychron',
		'V1 Max',
		28900,
		undefined,
		[
			['Layout', '75%'],
			['Connection', 'Wireless and USB-C'],
		],
	],
	[
		'keyboards',
		'Redragon',
		'K552 Kumara',
		8900,
		10500,
		[
			['Layout', 'Tenkeyless'],
			['Connection', 'USB'],
		],
	],
	[
		'mice',
		'Logitech',
		'G Pro X Superlight 2',
		37900,
		undefined,
		[
			['Weight', '60 g'],
			['Connection', 'Wireless'],
		],
	],
	[
		'mice',
		'Razer',
		'DeathAdder Essential',
		6900,
		undefined,
		[
			['Weight', '96 g'],
			['Connection', 'USB'],
		],
	],
	[
		'headsets',
		'HyperX',
		'Cloud III',
		24900,
		27900,
		[
			['Drivers', '53 mm'],
			['Connection', '3.5 mm and USB'],
		],
	],
	[
		'headsets',
		'SteelSeries',
		'Arctis Nova 7',
		52900,
		undefined,
		[
			['Drivers', '40 mm'],
			['Connection', 'Wireless'],
		],
	],
	[
		'consoles',
		'Sony',
		'PlayStation 5 Slim',
		169900,
		undefined,
		[
			['Storage', '1TB'],
			['Disc drive', 'Yes'],
		],
	],
	[
		'consoles',
		'Microsoft',
		'Xbox Series X',
		179900,
		undefined,
		[
			['Storage', '1TB'],
			['Disc drive', 'Yes'],
		],
	],
	[
		'consoles',
		'Nintendo',
		'Switch 2',
		154900,
		undefined,
		[
			['Storage', '256GB'],
			['Display', '7.9-inch, 120 Hz'],
		],
	],
	[
		'desks',
		'Forge',
		'Bench 120 Desk',
		27900,
		undefined,
		[
			['Width', '120 cm'],
			['Frame', 'Steel'],
		],
	],
	[
		'desks',
		'Forge',
		'Bench 160 Standing Desk',
		74900,
		82000,
		[
			['Width', '160 cm'],
			['Height', '72 to 118 cm, electric'],
		],
	],
	[
		'chairs',
		'Forge',
		'Mesh One Chair',
		34900,
		undefined,
		[
			['Back', 'Breathable mesh'],
			['Armrests', '3D adjustable'],
		],
	],
	[
		'chairs',
		'Forge',
		'Racer Fabric Chair',
		46900,
		undefined,
		[
			['Back', 'Fabric, reclines to 155°'],
			['Armrests', '4D adjustable'],
		],
	],
	[
		'chairs',
		'Forge',
		'Racer Leatherette Chair',
		42900,
		49900,
		[
			['Back', 'Leatherette, reclines to 155°'],
			['Armrests', '2D adjustable'],
		],
	],
];

export const accessories = rows.map(
	([category, brand, name, price, compareAtPrice, specifications]) =>
		createProduct({
			brand,
			name: `${brand} ${name}`,
			category,
			price,
			compareAtPrice,
			isInStock: name !== 'Switch 2',
			summary: specifications.map(([, value]) => value).join(', '),
			specifications: specifications.map(([label, value]) => ({
				label,
				value,
			})),
		}),
);
