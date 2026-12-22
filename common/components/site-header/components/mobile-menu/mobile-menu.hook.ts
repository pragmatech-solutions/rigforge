'use client';

import { useState } from 'react';
import { usePathname, useSearchParams } from 'next/navigation';

/** The menu belongs to the address it was opened on, so navigating closes it. */
export function useMobileMenu() {
	const address = `${usePathname()}?${useSearchParams()}`;
	const [openedAtAddress, setOpenedAtAddress] = useState<string | null>(null);

	return {
		isOpen: openedAtAddress === address,
		setIsOpen: (isOpen: boolean) => setOpenedAtAddress(isOpen ? address : null),
	};
}
