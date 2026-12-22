import type { Product } from '@/common/types/product.type';
import { accessories } from './accessories.data';
import { laptops, monitors } from './displays-laptops.data';
import { graphicsCards } from './graphics-cards.data';
import { memoryKits, storageDrives } from './memory-storage.data';
import { motherboards } from './motherboards.data';
import { cases, coolers, powerSupplies } from './power-cooling-cases.data';
import { prebuilts } from './prebuilts.data';
import { processors } from './processors.data';

/** Sample catalogue. Swap this for database reads when a database is added. */
export const products: Product[] = [
	...prebuilts,
	...processors,
	...graphicsCards,
	...motherboards,
	...memoryKits,
	...storageDrives,
	...powerSupplies,
	...coolers,
	...cases,
	...monitors,
	...laptops,
	...accessories,
];
