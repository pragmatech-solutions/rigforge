import { createBrowserStore } from '@/common/utils/browser-store/browser-store.function';

export type Theme = 'light' | 'dark';

const STORAGE_KEY = 'rigforge.theme';
const DARK_DEVICE_QUERY = '(prefers-color-scheme: dark)';

/** Null means the visitor made no choice, so the device setting applies. */
export const themeStore = createBrowserStore<Theme | null>(STORAGE_KEY, null);

export function getDeviceTheme(): Theme {
	return window.matchMedia(DARK_DEVICE_QUERY).matches ? 'dark' : 'light';
}

export function subscribeToDeviceTheme(listener: () => void) {
	const deviceQuery = window.matchMedia(DARK_DEVICE_QUERY);
	deviceQuery.addEventListener('change', listener);

	return () => deviceQuery.removeEventListener('change', listener);
}

/** Runs before the first paint, so a dark page never flashes white. */
export const applySavedThemeScript = `(function () {
	var saved = null;
	try { saved = JSON.parse(localStorage.getItem('${STORAGE_KEY}')); } catch (error) {}
	var isDark = saved ? saved === 'dark' : matchMedia('${DARK_DEVICE_QUERY}').matches;
	document.documentElement.classList.toggle('dark', isDark);
})();`;
