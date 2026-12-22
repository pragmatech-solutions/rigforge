'use client';

import { useState, type FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import { useCart } from '@/cart/frontend/cart-store';
import { saveOrder } from '@/checkout/frontend/order-store';
import { useHasMounted } from '@/common/utils/browser-store';
import { calculateDelivery } from '@/common/utils/delivery.function';
import { placeOrderApi } from './checkout-form.api';

export function useCheckoutForm() {
	const router = useRouter();
	const { lines, subtotal, clearCart } = useCart();
	const hasMounted = useHasMounted();
	const [errorMessage, setErrorMessage] = useState('');
	const [isPlacing, setIsPlacing] = useState(false);
	const delivery = calculateDelivery(subtotal);

	async function handleSubmit(event: FormEvent<HTMLFormElement>) {
		event.preventDefault();
		const form = new FormData(event.currentTarget);
		const readField = (name: string) => String(form.get(name) ?? '');
		setErrorMessage('');
		setIsPlacing(true);

		const response = await placeOrderApi({
			lines: lines.map(({ slug, selectedOptions, quantity }) => ({
				slug,
				selectedOptions,
				quantity,
			})),
			fullName: readField('fullName'),
			phone: readField('phone'),
			city: readField('city'),
			address: readField('address'),
			paymentMethod:
				readField('paymentMethod') === 'bank-transfer'
					? 'bank-transfer'
					: 'cash-on-delivery',
		});

		if (!response.success) {
			setErrorMessage(response.error);
			setIsPlacing(false);
			return;
		}

		saveOrder(response.order);
		router.push('/checkout/confirmation');
		clearCart();
	}

	return {
		lines,
		subtotal,
		delivery,
		total: subtotal + delivery,
		hasMounted,
		errorMessage,
		isPlacing,
		handleSubmit,
	};
}
