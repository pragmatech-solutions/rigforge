import type { Product, SelectedOptions } from '@/common/types/product.type';

export function getDefaultOptions(product: Product): SelectedOptions {
	return Object.fromEntries(
		(product.options ?? []).map((option) => [option.id, option.choices[0].id]),
	);
}

function getSelectedChoices(product: Product, selected: SelectedOptions) {
	return (product.options ?? []).map((option) => {
		const choiceId = selected[option.id] ?? option.choices[0].id;
		const choice = option.choices.find(({ id }) => id === choiceId);

		if (!choice) {
			throw new Error(`Unknown ${option.label} option for ${product.name}`);
		}

		return { option, choice };
	});
}

export function calculateUnitPrice(
	product: Product,
	selected: SelectedOptions,
) {
	return getSelectedChoices(product, selected).reduce(
		(total, { choice }) => total + choice.priceDifference,
		product.price,
	);
}

export function describeOptions(product: Product, selected: SelectedOptions) {
	return getSelectedChoices(product, selected)
		.map(({ choice }) => choice.label)
		.join(', ');
}

/** Specifications with the chosen options applied, so they never disagree. */
export function getConfiguredSpecifications(
	product: Product,
	selected: SelectedOptions,
) {
	const chosenLabels = new Map(
		getSelectedChoices(product, selected).map(({ option, choice }) => [
			option.label,
			choice.label,
		]),
	);

	return product.specifications.map((specification) => ({
		...specification,
		value: chosenLabels.get(specification.label) ?? specification.value,
	}));
}
