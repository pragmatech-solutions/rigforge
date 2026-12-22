export type BrowserStore<Value> = {
	getValue: () => Value;
	getInitialValue: () => Value;
	setValue: (value: Value) => void;
	subscribe: (listener: () => void) => () => void;
};

/** A small value kept in localStorage that React components can subscribe to. */
export function createBrowserStore<Value>(
	storageKey: string,
	initialValue: Value,
): BrowserStore<Value> {
	const listeners = new Set<() => void>();
	let storedText: string | null = null;
	let currentValue = initialValue;

	function getValue() {
		if (typeof window === 'undefined') {
			return initialValue;
		}

		try {
			const latestText = window.localStorage.getItem(storageKey);

			if (latestText !== storedText) {
				storedText = latestText;
				currentValue = latestText
					? (JSON.parse(latestText) as Value)
					: initialValue;
			}
		} catch {
			// Storage is blocked or unreadable: keep the in-memory value.
		}

		return currentValue;
	}

	function setValue(value: Value) {
		currentValue = value;

		try {
			const nextText = JSON.stringify(value);
			window.localStorage.setItem(storageKey, nextText);
			storedText = nextText;
		} catch {
			// Storage is blocked: the value still works until the tab closes.
		}

		listeners.forEach((listener) => listener());
	}

	function subscribe(listener: () => void) {
		listeners.add(listener);
		window.addEventListener('storage', listener);

		return () => {
			listeners.delete(listener);
			window.removeEventListener('storage', listener);
		};
	}

	return { getValue, getInitialValue: () => initialValue, setValue, subscribe };
}
