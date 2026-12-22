'use client';

import Link from 'next/link';
import { useOrders } from '@/checkout/frontend/order-store';
import { OrderCard } from '@/checkout/frontend/order-card';
import { formatPrice } from '@/common/utils/format-price.function';
import { createWhatsappLink } from '@/common/utils/whatsapp.function';
import { Button } from '@/components/ui/button';

export function OrderConfirmation() {
	const [latestOrder] = useOrders();

	if (!latestOrder) {
		return <p>No recent order in this browser.</p>;
	}

	const message = [
		`Demo order ${latestOrder.orderNumber}`,
		...latestOrder.lines.map((line) => `${line.quantity} x ${line.name}`),
		`Total: ${formatPrice(latestOrder.total)}`,
	].join('\n');

	return (
		<div className="max-w-2xl">
			<p className="mb-6">
				Thanks, {latestOrder.fullName}. Because this is a demo, nothing will be
				charged or shipped.
			</p>
			<OrderCard order={latestOrder} />
			<div className="mt-6 flex flex-wrap gap-3">
				<Button asChild className="h-11 px-5">
					<a
						href={createWhatsappLink(message)}
						target="_blank"
						rel="noreferrer"
					>
						Send order on WhatsApp
					</a>
				</Button>
				<Button asChild variant="outline" className="h-11 px-5">
					<Link href="/shop">Keep shopping</Link>
				</Button>
			</div>
		</div>
	);
}
