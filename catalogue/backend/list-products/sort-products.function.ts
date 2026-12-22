import type { Product } from '@/common/types/product.type';
import { getDiscountPercentage } from '@/common/utils/format-price.function';
import type { ListProductsInput } from './list-products.input-schema';

function getDiscount(product: Product) {
	return getDiscountPercentage(product.price, product.compareAtPrice);
}

export function sortProducts(
	productList: Product[],
	sort: ListProductsInput['sort'],
) {
	switch (sort) {
		case 'price-low':
			return productList.toSorted((a, b) => a.price - b.price);
		case 'price-high':
			return productList.toSorted((a, b) => b.price - a.price);
		case 'discount':
			return productList.toSorted((a, b) => getDiscount(b) - getDiscount(a));
		case 'name':
			return productList.toSorted((a, b) => a.name.localeCompare(b.name));
		default:
			return productList;
	}
}
