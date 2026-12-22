'use client';

import { useSyncExternalStore } from 'react';
import type { BrowserStore } from './browser-store.function';

export function useBrowserStore<Value>(store: BrowserStore<Value>) {
	return useSyncExternalStore(
		store.subscribe,
		store.getValue,
		store.getInitialValue,
	);
}

const subscribeToNothing = () => () => {};

/** False on the server and first render, true once browser data is readable. */
export function useHasMounted() {
	return useSyncExternalStore(
		subscribeToNothing,
		() => true,
		() => false,
	);
}
