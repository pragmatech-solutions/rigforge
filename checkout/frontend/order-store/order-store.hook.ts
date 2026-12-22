'use client';

import type { Order } from '@/checkout/backend/create-order';
import {
	createBrowserStore,
	useBrowserStore,
} from '@/common/utils/browser-store';

const orderStore = createBrowserStore<Order[]>('rigforge.orders', []);

export function saveOrder(order: Order) {
	orderStore.setValue([order, ...orderStore.getValue()]);
}

/** Orders placed in this browser, newest first. */
export function useOrders() {
	return useBrowserStore(orderStore);
}
