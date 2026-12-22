'use client';

import { useEffect, useSyncExternalStore } from 'react';
import { useBrowserStore, useHasMounted } from '@/common/utils/browser-store';
import {
	getDeviceTheme,
	subscribeToDeviceTheme,
	themeStore,
	type Theme,
} from './theme-toggle.function';

export function useThemeToggle() {
	const hasMounted = useHasMounted();
	const savedTheme = useBrowserStore(themeStore);
	const deviceTheme = useSyncExternalStore<Theme>(
		subscribeToDeviceTheme,
		getDeviceTheme,
		() => 'light',
	);
	const isDark = (savedTheme ?? deviceTheme) === 'dark';

	useEffect(() => {
		if (hasMounted) {
			document.documentElement.classList.toggle('dark', isDark);
		}
	}, [hasMounted, isDark]);

	function toggleTheme() {
		const nextTheme: Theme = isDark ? 'light' : 'dark';

		// Matching the device again means following it again.
		themeStore.setValue(nextTheme === deviceTheme ? null : nextTheme);
	}

	return { isDark, toggleTheme };
}
