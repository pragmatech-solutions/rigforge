import type { CreateOrderInput, Order } from '@/checkout/backend/create-order';

type PlaceOrderResponse =
	{ success: true; order: Order } | { success: false; error: string };

export async function placeOrderApi(
	input: CreateOrderInput,
): Promise<PlaceOrderResponse> {
	try {
		const response = await fetch('/checkout/api', {
			method: 'POST',
			headers: { 'Content-Type': 'application/json' },
			body: JSON.stringify(input),
		});

		return (await response.json()) as PlaceOrderResponse;
	} catch {
		return {
			success: false,
			error: 'Could not reach the store. Check your connection and try again.',
		};
	}
}
