'use client';

import Link from 'next/link';
import { FormField } from '@/common/components/form-field';
import { Button } from '@/components/ui/button';
import { useCheckoutForm } from './checkout-form.hook';
import { CheckoutSummary } from './components/checkout-summary';
import { PaymentMethods } from './components/payment-methods';

export function CheckoutForm() {
	const checkout = useCheckoutForm();

	if (
		!checkout.hasMounted ||
		(checkout.isPlacing === false && checkout.lines.length === 0)
	) {
		return checkout.hasMounted ? (
			<div>
				<p className="text-muted-foreground">
					Your cart is empty, so there is nothing to check out.
				</p>
				<Button asChild className="mt-4 h-11 px-5">
					<Link href="/shop">Shop parts</Link>
				</Button>
			</div>
		) : (
			<p className="text-muted-foreground">Loading your cart…</p>
		);
	}

	return (
		<form
			onSubmit={checkout.handleSubmit}
			className="grid gap-8 lg:grid-cols-[1fr_22rem] lg:gap-12"
		>
			<div className="grid content-start gap-5">
				<FormField
					label="Full name"
					name="fullName"
					autoComplete="name"
					minLength={2}
				/>
				<FormField
					label="Mobile number"
					name="phone"
					type="tel"
					autoComplete="tel"
					placeholder="0300 1234567"
				/>
				<FormField
					label="City"
					name="city"
					autoComplete="address-level2"
					minLength={2}
				/>
				<FormField
					label="Delivery address"
					name="address"
					autoComplete="street-address"
					minLength={8}
				/>
				<PaymentMethods />
			</div>
			<CheckoutSummary
				lines={checkout.lines}
				subtotal={checkout.subtotal}
				delivery={checkout.delivery}
				total={checkout.total}
			>
				<p
					role="alert"
					className="mt-4 text-sm font-medium text-destructive empty:hidden"
				>
					{checkout.errorMessage}
				</p>
				<Button
					type="submit"
					disabled={checkout.isPlacing}
					className="mt-4 h-12 w-full text-base"
				>
					{checkout.isPlacing ? 'Placing order…' : 'Place demo order'}
				</Button>
			</CheckoutSummary>
		</form>
	);
}
