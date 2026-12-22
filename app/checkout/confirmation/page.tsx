import type { Metadata } from 'next';
import { OrderConfirmation } from '@/checkout/frontend/order-confirmation';
import { PageHeading } from '@/common/components/page-heading';

export const metadata: Metadata = { title: 'Order placed' };

export default function ConfirmationPage() {
	return (
		<div className="page-width py-10">
			<PageHeading title="Demo order placed" />
			<OrderConfirmation />
		</div>
	);
}
