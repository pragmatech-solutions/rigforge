const paymentMethods = [
	{
		value: 'cash-on-delivery',
		label: 'Cash on delivery',
		detail: 'Pay the courier when it arrives.',
	},
	{
		value: 'bank-transfer',
		label: 'Bank transfer',
		detail: 'A live store would show account details after the order.',
	},
];

export function PaymentMethods() {
	return (
		<fieldset>
			<legend className="mb-2 font-semibold">Payment</legend>
			<div className="grid gap-2">
				{paymentMethods.map((method, index) => (
					<label
						key={method.value}
						className="flex cursor-pointer gap-3 rounded-xl border p-4 has-checked:border-primary has-checked:bg-accent"
					>
						<input
							type="radio"
							name="paymentMethod"
							value={method.value}
							defaultChecked={index === 0}
							className="mt-1 size-4 accent-primary"
						/>
						<span>
							<span className="block font-medium">{method.label}</span>
							<span className="text-sm text-muted-foreground">
								{method.detail}
							</span>
						</span>
					</label>
				))}
			</div>
		</fieldset>
	);
}
