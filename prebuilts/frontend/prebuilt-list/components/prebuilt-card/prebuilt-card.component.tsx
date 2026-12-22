'use client';

import { useState } from 'react';
import Link from 'next/link';
import { AddToCartButton } from '@/cart/frontend/add-to-cart-button';
import { OptionSelect } from '@/common/components/option-select';
import { Price } from '@/common/components/price';
import { ProductImage } from '@/common/components/product-image';
import type { Product } from '@/common/types/product.type';
import {
	calculateUnitPrice,
	getDefaultOptions,
} from '@/common/utils/product-options.function';

export function PrebuiltCard({ prebuilt }: { prebuilt: Product }) {
	const [selectedOptions, setSelectedOptions] = useState(() =>
		getDefaultOptions(prebuilt),
	);
	const unitPrice = calculateUnitPrice(prebuilt, selectedOptions);

	return (
		<article className="flex flex-col rounded-xl border bg-card p-3">
			<ProductImage category="prebuilts" slug={prebuilt.slug} />
			<div className="@container flex flex-1 flex-col gap-3 p-1 pt-4">
				<h2 className="heading text-xl">
					<Link
						href={`/product/${prebuilt.slug}`}
						className="hover:text-primary hover:underline"
					>
						{prebuilt.name}
					</Link>
				</h2>
				<ul className="text-sm">
					{prebuilt.specifications.slice(0, 2).map(({ label, value }) => (
						<li key={label}>{value}</li>
					))}
				</ul>
				<div className="grid gap-2 @min-[20.5rem]:grid-cols-2">
					{(prebuilt.options ?? []).map((option) => (
						<OptionSelect
							key={option.id}
							label={option.label}
							value={selectedOptions[option.id]}
							choices={option.choices}
							onChange={(choiceId) =>
								setSelectedOptions((current) => ({
									...current,
									[option.id]: choiceId,
								}))
							}
						/>
					))}
				</div>
				<Price
					price={unitPrice}
					compareAtPrice={
						prebuilt.compareAtPrice &&
						prebuilt.compareAtPrice + unitPrice - prebuilt.price
					}
					className="mt-auto text-lg"
				/>
				<AddToCartButton product={prebuilt} selectedOptions={selectedOptions} />
			</div>
		</article>
	);
}
