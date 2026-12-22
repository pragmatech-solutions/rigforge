'use client';

import {
	createBrowserStore,
	useBrowserStore,
	useHasMounted,
} from '@/common/utils/browser-store';

export type DemoUser = { name: string; email: string };

/** Demo accounts live in this browser only. Passwords are never kept. */
const knownUserStore = createBrowserStore<DemoUser[]>('rigforge.users', []);
const currentUserStore = createBrowserStore<DemoUser | null>(
	'rigforge.current-user',
	null,
);

export function useCurrentUser() {
	const currentUser = useBrowserStore(currentUserStore);
	const hasMounted = useHasMounted();

	function register(user: DemoUser) {
		const otherUsers = knownUserStore
			.getValue()
			.filter(({ email }) => email !== user.email);

		knownUserStore.setValue([...otherUsers, user]);
		currentUserStore.setValue(user);
	}

	function login(email: string) {
		const user = knownUserStore
			.getValue()
			.find((knownUser) => knownUser.email === email);

		if (user) {
			currentUserStore.setValue(user);
		}

		return user !== undefined;
	}

	return {
		currentUser,
		hasMounted,
		register,
		login,
		logout: () => currentUserStore.setValue(null),
	};
}
