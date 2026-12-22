'use client';

import { useEffect, useRef, useState } from 'react';
import { useCart } from '@/cart/frontend/cart-store';
import type { Product, SelectedOptions } from '@/common/types/product.type';

const CONFIRMATION_DURATION = 1500;

export function useAddToCartButton(
	product: Product,
	selectedOptions?: SelectedOptions,
) {
	const { addToCart } = useCart();
	const [wasJustAdded, setWasJustAdded] = useState(false);
	const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

	useEffect(() => () => clearTimeout(timer.current), []);

	function handleAdd() {
		addToCart([product], selectedOptions);
		setWasJustAdded(true);
		clearTimeout(timer.current);
		timer.current = setTimeout(
			() => setWasJustAdded(false),
			CONFIRMATION_DURATION,
		);
	}

	return { wasJustAdded, handleAdd };
}
