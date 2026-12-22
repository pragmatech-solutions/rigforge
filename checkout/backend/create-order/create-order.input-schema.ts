import { z } from 'zod';

export const createOrderInputSchema = z.object({
	lines: z
		.array(
			z.object({
				slug: z.string(),
				selectedOptions: z.record(z.string(), z.string()),
				quantity: z.number().int().min(1).max(20),
			}),
		)
		.min(1, 'Your cart is empty'),
	fullName: z.string().trim().min(2, 'Enter your full name'),
	phone: z
		.string()
		.transform((text) => text.replace(/[\s-]/g, ''))
		.pipe(
			z
				.string()
				.regex(/^(\+92|0)3\d{9}$/, 'Enter a mobile number like 0300 1234567'),
		),
	city: z.string().trim().min(2, 'Enter your city'),
	address: z.string().trim().min(8, 'Enter your full delivery address'),
	paymentMethod: z.enum(['cash-on-delivery', 'bank-transfer']),
});

export type CreateOrderInput = z.input<typeof createOrderInputSchema>;
