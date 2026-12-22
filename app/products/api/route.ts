import { NextResponse } from 'next/server';
import {
	listProducts,
	listProductsInputSchema,
} from '@/catalogue/backend/list-products';

export function GET(request: Request) {
	const { searchParams } = new URL(request.url);
	const input = listProductsInputSchema.parse(Object.fromEntries(searchParams));
	const { items, total, page, totalPages } = listProducts(input);

	return NextResponse.json({
		success: true,
		data: { items, total, page, totalPages },
	});
}
