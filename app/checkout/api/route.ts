import { NextResponse } from 'next/server';
import { z } from 'zod';
import { createOrder } from '@/checkout/backend/create-order';

export async function POST(request: Request) {
	try {
		const order = createOrder(await request.json());

		return NextResponse.json({ success: true, order });
	} catch (error: unknown) {
		const message =
			error instanceof z.ZodError
				? error.issues[0].message
				: error instanceof Error
					? error.message
					: 'Your order could not be placed';

		return NextResponse.json(
			{ success: false, error: message },
			{ status: 400 },
		);
	}
}
