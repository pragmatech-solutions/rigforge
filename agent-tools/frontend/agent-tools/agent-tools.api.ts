import type { Product } from '@/common/types/product.type';
import type { BuilderStep } from '@/pc-builder/backend/list-parts';

type ApiResponse<Data> =
	{ success: true; data: Data } | { success: false; error: string };

async function readApi<Data>(path: string) {
	const response = await fetch(path);
	const body = (await response.json()) as ApiResponse<Data>;

	if (!body.success) {
		throw new Error(body.error);
	}

	return body.data;
}

type ProductPage = {
	items: Product[];
	total: number;
	page: number;
	totalPages: number;
};

export function searchProductsApi(filters: URLSearchParams) {
	return readApi<ProductPage>(`/products/api?${filters}`);
}

export function getProductApi(slug: string) {
	return readApi<Product>(`/products/${encodeURIComponent(slug)}/api`);
}

export function getBuilderStepsApi() {
	return readApi<BuilderStep[]>('/pc-builder/api');
}
