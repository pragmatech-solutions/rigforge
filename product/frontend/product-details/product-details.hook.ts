'use client';

import { useState } from 'react';
import type { Product } from '@/common/types/product.type';
import { formatPrice } from '@/common/utils/format-price.function';
import {
	calculateUnitPrice,
	getConfiguredSpecifications,
	getDefaultOptions,
} from '@/common/utils/product-options.function';
import { createWhatsappLink } from '@/common/utils/whatsapp.function';

export function useProductDetails(product: Product) {
	const [selectedOptions, setSelectedOptions] = useState(() =>
		getDefaultOptions(product),
	);
	const [shareLabel, setShareLabel] = useState('Share');
	const unitPrice = calculateUnitPrice(product, selectedOptions);
	const specifications = getConfiguredSpecifications(product, selectedOptions);
	const enquiry = [
		`Hi! I'm interested in the ${product.name}.`,
		...specifications.map(({ label, value }) => `${label}: ${value}`),
		`Price: ${formatPrice(unitPrice)}`,
	].join('\n');

	function selectOption(optionId: string, choiceId: string) {
		setSelectedOptions((current) => ({ ...current, [optionId]: choiceId }));
	}

	async function handleShare() {
		const url = window.location.href;

		try {
			if (navigator.share) {
				await navigator.share({ title: product.name, url });
			} else {
				await navigator.clipboard.writeText(url);
				setShareLabel('Link copied');
			}
		} catch (error: unknown) {
			const wasDismissed =
				error instanceof DOMException && error.name === 'AbortError';

			if (!wasDismissed) {
				setShareLabel('Copy the address bar link');
			}
		}
	}

	return {
		selectedOptions,
		selectOption,
		unitPrice,
		compareAtPrice: product.compareAtPrice
			? product.compareAtPrice + unitPrice - product.price
			: undefined,
		specifications,
		enquiryLink: createWhatsappLink(enquiry),
		shareLabel,
		handleShare,
	};
}
