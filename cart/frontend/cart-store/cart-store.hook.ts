'use client';

import { useBrowserStore } from '@/common/utils/browser-store';
import {
	addToCart,
	cartStore,
	changeQuantity,
	clearCart,
} from './cart-store.function';

export function useCart() {
	const lines = useBrowserStore(cartStore);

	return {
		lines,
		itemCount: lines.reduce((count, line) => count + line.quantity, 0),
		subtotal: lines.reduce(
			(total, line) => total + line.unitPrice * line.quantity,
			0,
		),
		addToCart,
		changeQuantity,
		clearCart,
	};
}
