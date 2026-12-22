const priceFormatter = new Intl.NumberFormat('en-US');

export function formatPrice(amount: number) {
	return `Rs. ${priceFormatter.format(amount)}`;
}

export function getDiscountPercentage(price: number, compareAtPrice?: number) {
	if (!compareAtPrice || compareAtPrice <= price) {
		return 0;
	}

	return Math.round(((compareAtPrice - price) / compareAtPrice) * 100);
}
