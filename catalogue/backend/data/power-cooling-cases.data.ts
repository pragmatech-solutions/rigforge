import type { BoardSize } from '@/common/types/product.type';
import { createProduct } from './create-product.function';

const allSockets = ['AM4', 'AM5', 'LGA1700', 'LGA1851'];

const powerRows: [string, string, number, number, string][] = [
	['Cooler Master', 'MWE 550 Bronze', 15900, 550, '80+ Bronze'],
	['MSI', 'MAG A650BN', 18900, 650, '80+ Bronze'],
	['Corsair', 'RM750e', 33900, 750, '80+ Gold'],
	['Corsair', 'RM1000e', 49900, 1000, '80+ Gold'],
];

const coolerRows: [string, string, number, string, number][] = [
	['DeepCool', 'AK400', 9900, 'Single tower air', 150],
	['Thermalright', 'Peerless Assassin 120 SE', 14900, 'Twin tower air', 220],
	['ARCTIC', 'Liquid Freezer III 360', 36900, '360 mm liquid', 300],
];

const caseRows: [string, string, number, BoardSize[], number][] = [
	['DeepCool', 'CH160', 17900, ['Mini-ITX', 'Micro-ATX'], 305],
	['Montech', 'Air 903 Base', 21900, ['Mini-ITX', 'Micro-ATX', 'ATX'], 400],
	['Lian Li', 'Lancool 216', 34900, ['Mini-ITX', 'Micro-ATX', 'ATX'], 392],
	['NZXT', 'H9 Flow', 56900, ['Mini-ITX', 'Micro-ATX', 'ATX'], 459],
];

export const powerSupplies = powerRows.map(
	([brand, name, price, capacity, rating]) =>
		createProduct({
			brand,
			name: `${brand} ${name}`,
			category: 'power-supplies',
			price,
			summary: `${capacity} W, ${rating}`,
			specifications: [
				{ label: 'Capacity', value: `${capacity} W` },
				{ label: 'Efficiency', value: rating },
			],
			part: { powerCapacity: capacity },
		}),
);

export const coolers = coolerRows.map(
	([brand, name, price, coolerType, coolingCapacity]) =>
		createProduct({
			brand,
			name: `${brand} ${name}`,
			category: 'coolers',
			price,
			summary: `${coolerType}, handles up to ${coolingCapacity} W`,
			specifications: [
				{ label: 'Type', value: coolerType },
				{ label: 'Cooling capacity', value: `${coolingCapacity} W` },
				{ label: 'Sockets', value: allSockets.join(', ') },
			],
			part: { supportedSockets: allSockets, coolingCapacity, powerDraw: 10 },
		}),
);

export const cases = caseRows.map(
	([brand, name, price, supportedBoardSizes, maximumCardLength]) =>
		createProduct({
			brand,
			name: `${brand} ${name}`,
			category: 'cases',
			price,
			summary: `Cards up to ${maximumCardLength} mm, ${supportedBoardSizes.at(-1)} boards`,
			specifications: [
				{ label: 'Board sizes', value: supportedBoardSizes.join(', ') },
				{ label: 'Longest card', value: `${maximumCardLength} mm` },
			],
			part: { supportedBoardSizes, maximumCardLength },
		}),
);
