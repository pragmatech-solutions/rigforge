import { getProduct } from '@/catalogue/backend/get-product';
import { calculateDelivery } from '@/common/utils/delivery.function';
import {
	calculateUnitPrice,
	describeOptions,
} from '@/common/utils/product-options.function';
import {
	createOrderInputSchema,
	type CreateOrderInput,
} from './create-order.input-schema';
import type { Order, OrderLine } from './create-order.type';

/** Prices always come from the catalogue, never from the browser. */
export function createOrder(input: CreateOrderInput): Order {
	const order = createOrderInputSchema.parse(input);

	const lines: OrderLine[] = order.lines.map((line) => {
		const product = getProduct(line.slug);

		if (!product) {
			throw new Error('An item in your cart is no longer available');
		}

		if (!product.isInStock) {
			throw new Error(`${product.name} is out of stock`);
		}

		return {
			name: product.name,
			optionSummary: describeOptions(product, line.selectedOptions),
			quantity: line.quantity,
			lineTotal:
				calculateUnitPrice(product, line.selectedOptions) * line.quantity,
		};
	});
	const subtotal = lines.reduce((total, line) => total + line.lineTotal, 0);
	const delivery = calculateDelivery(subtotal);

	return {
		orderNumber: `RF-${Date.now().toString(36).toUpperCase()}`,
		placedAt: new Date().toISOString(),
		fullName: order.fullName,
		city: order.city,
		paymentMethod: order.paymentMethod,
		lines,
		subtotal,
		delivery,
		total: subtotal + delivery,
	};
}
