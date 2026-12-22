import { NextResponse } from 'next/server';
import { getProduct } from '@/catalogue/backend/get-product';

type RouteContext = { params: Promise<{ slug: string }> };

export async function GET(_request: Request, { params }: RouteContext) {
	const product = getProduct((await params).slug);

	return product
		? NextResponse.json({ success: true, data: product })
		: NextResponse.json(
				{ success: false, error: 'No product has that slug' },
				{ status: 404 },
			);
}
