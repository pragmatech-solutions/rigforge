import type { Order } from '@/checkout/backend/create-order';
import { formatPrice } from '@/common/utils/format-price.function';

export function OrderCard({ order }: { order: Order }) {
	return (
		<article className="rounded-xl border bg-card p-5">
			<h2 className="flex flex-wrap justify-between gap-2 font-bold">
				Order {order.orderNumber}
				<time
					dateTime={order.placedAt}
					className="font-normal text-muted-foreground"
				>
					{new Date(order.placedAt).toLocaleDateString('en-GB')}
				</time>
			</h2>
			<ul className="mt-3 divide-y text-sm">
				{order.lines.map((line) => (
					<li
						key={`${line.name}-${line.optionSummary}`}
						className="flex justify-between gap-4 py-2"
					>
						<span>
							{line.quantity} x {line.name}
							<span className="block text-muted-foreground">
								{line.optionSummary}
							</span>
						</span>
						<span className="whitespace-nowrap tabular-nums">
							{formatPrice(line.lineTotal)}
						</span>
					</li>
				))}
			</ul>
			<p className="mt-2 flex justify-between border-t pt-3 text-sm">
				Delivery to {order.city}
				<span className="tabular-nums">
					{order.delivery === 0 ? 'Free' : formatPrice(order.delivery)}
				</span>
			</p>
			<p className="mt-1 flex justify-between font-bold">
				Total
				<span className="tabular-nums">{formatPrice(order.total)}</span>
			</p>
		</article>
	);
}
