export type OrderLine = {
	name: string;
	optionSummary: string;
	quantity: number;
	lineTotal: number;
};

export type Order = {
	orderNumber: string;
	placedAt: string;
	fullName: string;
	city: string;
	paymentMethod: 'cash-on-delivery' | 'bank-transfer';
	lines: OrderLine[];
	subtotal: number;
	delivery: number;
	total: number;
};
