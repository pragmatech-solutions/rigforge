import { z } from 'zod';
import {
	addToCart,
	cartStore,
	changeQuantity,
	MAXIMUM_QUANTITY,
} from '@/cart/frontend/cart-store/cart-store.function';
import { calculateDelivery } from '@/common/utils/delivery.function';
import { getProductApi } from '../agent-tools.api';
import { createTool } from './create-tool.function';

export function describeCart() {
	const lines = cartStore.getValue();
	const subtotal = lines.reduce(
		(total, line) => total + line.unitPrice * line.quantity,
		0,
	);
	const delivery = lines.length > 0 ? calculateDelivery(subtotal) : 0;

	return {
		lines: lines.map(
			({ lineId, slug, name, optionSummary, unitPrice, quantity }) => ({
				lineId,
				slug,
				name,
				optionSummary,
				unitPrice,
				quantity,
			}),
		),
		subtotal,
		delivery,
		total: subtotal + delivery,
	};
}

export const cartTools = [
	createTool({
		name: 'get_cart',
		title: 'Get cart',
		description: 'Read the items, delivery charge and total in the cart.',
		isReadOnly: true,
		input: z.object({}),
		run: describeCart,
	}),
	createTool({
		name: 'add_to_cart',
		title: 'Add to cart',
		description: 'Add a product to the cart and return the updated cart.',
		isReadOnly: false,
		input: z.object({
			slug: z.string().describe('From search_products'),
			quantity: z.number().int().min(1).max(MAXIMUM_QUANTITY).default(1),
			options: z
				.record(z.string(), z.string())
				.optional()
				.describe('Option id to choice id, such as {"memory": "32gb"}'),
		}),
		async run({ slug, quantity, options }) {
			const product = await getProductApi(slug);

			if (!product.isInStock) {
				throw new Error(`${product.name} is out of stock`);
			}

			addToCart(
				Array.from({ length: quantity }, () => product),
				options,
			);

			return describeCart();
		},
	}),
	createTool({
		name: 'change_cart_quantity',
		title: 'Change cart quantity',
		description: 'Set how many of a cart line to buy. 0 removes the line.',
		isReadOnly: false,
		input: z.object({
			lineId: z.string().describe('From get_cart'),
			quantity: z.number().int().min(0).max(MAXIMUM_QUANTITY),
		}),
		run({ lineId, quantity }) {
			if (!cartStore.getValue().some((line) => line.lineId === lineId)) {
				throw new Error('No cart line has that lineId');
			}

			changeQuantity(lineId, quantity);

			return describeCart();
		},
	}),
];
