import type { Metadata } from 'next';
import { createPageMetadata } from '@/common/utils/create-page-metadata.function';
import { CheckoutForm } from '@/checkout/frontend/checkout-form';
import { PageHeading } from '@/common/components/page-heading';

export const metadata: Metadata = createPageMetadata({
	title: 'Checkout',
	description: 'Enter delivery details and place your demo order.',
	path: '/checkout',
	isHiddenFromSearch: true,
});

export default function CheckoutPage() {
	return (
		<div className="page-width py-10">
			<PageHeading
				title="Checkout"
				description="This is a demo, so use made-up details. Your name and city stay in this browser only."
			/>
			<CheckoutForm />
		</div>
	);
}
