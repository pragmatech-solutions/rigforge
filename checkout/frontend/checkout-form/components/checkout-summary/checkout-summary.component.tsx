import type { ReactNode } from 'react';
import type { CartLine } from '@/cart/frontend/cart-store';
import { formatPrice } from '@/common/utils/format-price.function';

type CheckoutSummaryProps = {
	lines: CartLine[];
	subtotal: number;
	delivery: number;
	total: number;
	children: ReactNode;
};

export function CheckoutSummary({
	lines,
	subtotal,
	delivery,
	total,
	children,
}: CheckoutSummaryProps) {
	return (
		<aside className="self-start rounded-xl border bg-card p-5">
			<h2 className="text-xl font-bold">Order summary</h2>
			<ul className="mt-3 divide-y text-sm">
				{lines.map((line) => (
					<li key={line.lineId} className="flex justify-between gap-4 py-2.5">
						<span>
							<span className="font-medium">
								{line.quantity} x {line.name}
							</span>
							<span className="block text-muted-foreground">
								{line.optionSummary}
							</span>
						</span>
						<span className="whitespace-nowrap tabular-nums">
							{formatPrice(line.unitPrice * line.quantity)}
						</span>
					</li>
				))}
			</ul>
			<dl className="mt-3 space-y-1.5 border-t pt-3 tabular-nums">
				<div className="flex justify-between">
					<dt>Subtotal</dt>
					<dd>{formatPrice(subtotal)}</dd>
				</div>
				<div className="flex justify-between">
					<dt>Delivery</dt>
					<dd>{delivery === 0 ? 'Free' : formatPrice(delivery)}</dd>
				</div>
				<div className="flex justify-between pt-1 text-lg font-bold">
					<dt>Total</dt>
					<dd>{formatPrice(total)}</dd>
				</div>
			</dl>
			{children}
		</aside>
	);
}
