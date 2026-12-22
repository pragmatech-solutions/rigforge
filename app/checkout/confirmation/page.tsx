import type { Metadata } from 'next';
import { createPageMetadata } from '@/common/utils/create-page-metadata.function';
import { OrderConfirmation } from '@/checkout/frontend/order-confirmation';
import { PageHeading } from '@/common/components/page-heading';

export const metadata: Metadata = createPageMetadata({
	title: 'Order Placed',
	description: 'Your demo order summary.',
	path: '/checkout/confirmation',
	isHiddenFromSearch: true,
});

export default function ConfirmationPage() {
	return (
		<div className="page-width py-10">
			<PageHeading title="Demo order placed" />
			<OrderConfirmation />
		</div>
	);
}
