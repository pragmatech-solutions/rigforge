import type { BoardSize, MemoryType } from '@/common/types/product.type';
import { createProduct } from './create-product.function';

type Row = [
	brand: string,
	name: string,
	price: number,
	socket: string,
	memoryType: MemoryType,
	boardSize: BoardSize,
	wireless: string,
];

const rows: Row[] = [
	['MSI', 'B550M Pro-VDH WiFi', 33900, 'AM4', 'DDR4', 'Micro-ATX', 'Wi-Fi 5'],
	[
		'Gigabyte',
		'B650M Gaming WiFi',
		47900,
		'AM5',
		'DDR5',
		'Micro-ATX',
		'Wi-Fi 6E',
	],
	['ASUS', 'TUF Gaming B850-Plus WiFi', 74900, 'AM5', 'DDR5', 'ATX', 'Wi-Fi 7'],
	[
		'ASRock',
		'B650I Lightning WiFi',
		69900,
		'AM5',
		'DDR5',
		'Mini-ITX',
		'Wi-Fi 6E',
	],
	['ASUS', 'Prime B760M-K D4', 32900, 'LGA1700', 'DDR4', 'Micro-ATX', 'None'],
	['MSI', 'Pro B760-P WiFi', 52900, 'LGA1700', 'DDR5', 'ATX', 'Wi-Fi 6E'],
	['Gigabyte', 'Z890 Eagle WiFi7', 79900, 'LGA1851', 'DDR5', 'ATX', 'Wi-Fi 7'],
];

export const motherboards = rows.map(
	([brand, name, price, socket, memoryType, boardSize, wireless]) =>
		createProduct({
			brand,
			name: `${brand} ${name}`,
			category: 'motherboards',
			price,
			summary: `${socket}, ${memoryType}, ${boardSize}`,
			specifications: [
				{ label: 'Socket', value: socket },
				{ label: 'Memory type', value: memoryType },
				{ label: 'Board size', value: boardSize },
				{ label: 'Wireless', value: wireless },
			],
			part: { socket, memoryType, boardSize },
		}),
);
