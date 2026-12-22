import type { Product } from '@/common/types/product.type';

type NewProduct = Omit<Product, 'slug' | 'isInStock'> & { isInStock?: boolean };

export function createProduct(product: NewProduct): Product {
	const slug = product.name
		.toLowerCase()
		.replace(/[^a-z0-9]+/g, '-')
		.replace(/^-|-$/g, '');

	return { isInStock: true, ...product, slug };
}
