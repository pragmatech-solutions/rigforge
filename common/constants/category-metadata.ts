import type { CategorySlug } from './categories';

/** Page titles stay under 48 characters, so the store name still fits. */
export const categoryMetadata: Record<
	CategorySlug,
	{ title: string; description: string }
> = {
	processors: {
		title: 'Processor Prices in Pakistan: AMD & Intel',
		description:
			'Compare AMD Ryzen and Intel Core processors by price, cores, boost clock and socket, then check what fits in the PC builder.',
	},
	'graphics-cards': {
		title: 'Graphics Card Prices in Pakistan',
		description:
			'GeForce RTX and Radeon RX graphics cards with memory, length and power listed, so you know they fit your case and power supply.',
	},
	motherboards: {
		title: 'Motherboard Prices in Pakistan',
		description:
			'AM4, AM5, LGA1700 and LGA1851 motherboards. Filter by brand and price, with socket, memory type and board size on every one.',
	},
	memory: {
		title: 'RAM Prices in Pakistan: DDR4 & DDR5',
		description:
			'DDR4 and DDR5 memory kits from 16GB to 64GB. Compare capacity, speed and price, and match them to your motherboard.',
	},
	storage: {
		title: 'NVMe SSD Prices in Pakistan',
		description:
			'M.2 NVMe SSDs from 500GB to 2TB. Compare read speed, capacity and price for your next build or upgrade.',
	},
	'power-supplies': {
		title: 'PC Power Supply Prices in Pakistan',
		description:
			'Bronze and Gold rated power supplies from 550 W to 1000 W. Our PC builder tells you how much power your parts need.',
	},
	coolers: {
		title: 'CPU Cooler Prices in Pakistan',
		description:
			'Air and liquid CPU coolers for AMD and Intel sockets, each with its cooling capacity so you can match it to your processor.',
	},
	cases: {
		title: 'PC Case Prices in Pakistan',
		description:
			'Compact and full-size PC cases with board sizes and the longest graphics card each one takes.',
	},
	monitors: {
		title: 'Gaming Monitor Prices in Pakistan',
		description:
			'1080p, 1440p, ultrawide and 4K gaming monitors. Compare resolution, refresh rate, panel type and price.',
	},
	laptops: {
		title: 'Gaming Laptop Prices in Pakistan',
		description:
			'RTX gaming laptops with a choice of 16GB or 32GB memory. Compare processor, graphics, display and price.',
	},
	keyboards: {
		title: 'Gaming Keyboard Prices in Pakistan',
		description:
			'Wired and wireless mechanical keyboards. Compare layout, connection and price.',
	},
	mice: {
		title: 'Gaming Mouse Prices in Pakistan',
		description:
			'Wired and wireless gaming mice. Compare weight, connection and price.',
	},
	headsets: {
		title: 'Gaming Headset Prices in Pakistan',
		description:
			'Wired and wireless gaming headsets. Compare drivers, connection and price.',
	},
	consoles: {
		title: 'Gaming Console Prices in Pakistan',
		description:
			'PlayStation, Xbox and Nintendo consoles with storage and stock status shown up front.',
	},
	desks: {
		title: 'Gaming Desk Prices in Pakistan',
		description:
			'Fixed and electric standing desks for gaming and work. Compare width, height range and price.',
	},
	chairs: {
		title: 'Gaming Chair Prices in Pakistan',
		description:
			'Mesh, fabric and leatherette gaming chairs. Compare back, recline, armrests and price.',
	},
	prebuilts: {
		title: 'Gaming PC Prices in Pakistan: Prebuilt PCs',
		description:
			'Prebuilt gaming PCs for 1080p, 1440p and 4K. Choose your memory and storage and see the price change as you go.',
	},
};
