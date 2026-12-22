import type { Product, SelectedOptions } from '@/common/types/product.type';
import { createBrowserStore } from '@/common/utils/browser-store';
import {
	calculateUnitPrice,
	describeOptions,
	getDefaultOptions,
} from '@/common/utils/product-options.function';
import type { CartLine } from './cart-store.type';

export const MAXIMUM_QUANTITY = 20;

export const cartStore = createBrowserStore<CartLine[]>('rigforge.cart', []);

function createCartLine(product: Product, options?: SelectedOptions): CartLine {
	const selectedOptions = { ...getDefaultOptions(product), ...options };

	return {
		lineId: [product.slug, ...Object.values(selectedOptions)].join('|'),
		slug: product.slug,
		name: product.name,
		category: product.category,
		optionSummary: describeOptions(product, selectedOptions),
		selectedOptions,
		unitPrice: calculateUnitPrice(product, selectedOptions),
		quantity: 1,
	};
}

export function addToCart(products: Product[], options?: SelectedOptions) {
	const lines = products.reduce((currentLines, product) => {
		const newLine = createCartLine(product, options);
		const isAlreadyInCart = currentLines.some(
			(line) => line.lineId === newLine.lineId,
		);

		return isAlreadyInCart
			? currentLines.map((line) =>
					line.lineId === newLine.lineId
						? {
								...line,
								quantity: Math.min(MAXIMUM_QUANTITY, line.quantity + 1),
							}
						: line,
				)
			: [...currentLines, newLine];
	}, cartStore.getValue());

	cartStore.setValue(lines);
}

export function changeQuantity(lineId: string, quantity: number) {
	cartStore.setValue(
		cartStore
			.getValue()
			.map((line) =>
				line.lineId === lineId
					? { ...line, quantity: Math.min(MAXIMUM_QUANTITY, quantity) }
					: line,
			)
			.filter((line) => line.quantity > 0),
	);
}

export function clearCart() {
	cartStore.setValue([]);
}
