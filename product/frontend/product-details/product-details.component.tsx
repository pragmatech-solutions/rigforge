'use client';

import { AddToCartButton } from '@/cart/frontend/add-to-cart-button';
import { OptionSelect } from '@/common/components/option-select';
import { Price } from '@/common/components/price';
import { ProductImage } from '@/common/components/product-image';
import type { Product } from '@/common/types/product.type';
import { Button } from '@/components/ui/button';
import { SpecificationTable } from './components/specification-table';
import { useProductDetails } from './product-details.hook';

export function ProductDetails({ product }: { product: Product }) {
	const {
		selectedOptions,
		selectOption,
		unitPrice,
		compareAtPrice,
		specifications,
		enquiryLink,
		shareLabel,
		handleShare,
	} = useProductDetails(product);

	return (
		<div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
			<ProductImage
				category={product.category}
				slug={product.slug}
				isPriority
				sizes="(min-width: 1024px) 50vw, 100vw"
				className="rounded-2xl lg:sticky lg:top-36 lg:self-start"
			/>
			<div>
				<p className="font-medium text-muted-foreground">{product.brand}</p>
				<h1 className="heading mt-1 text-3xl text-balance">{product.name}</h1>
				<Price
					price={unitPrice}
					compareAtPrice={compareAtPrice}
					className="mt-4 text-2xl"
				/>
				<p
					className={
						product.isInStock
							? 'mt-2 font-medium text-primary'
							: 'mt-2 font-medium text-copper'
					}
				>
					{product.isInStock ? 'In stock' : 'Out of stock'}
				</p>
				{product.options ? (
					<div className="mt-6 grid gap-4 sm:grid-cols-2">
						{product.options.map((option) => (
							<OptionSelect
								key={option.id}
								label={option.label}
								value={selectedOptions[option.id]}
								choices={option.choices}
								onChange={(choiceId) => selectOption(option.id, choiceId)}
							/>
						))}
					</div>
				) : null}
				<div className="mt-6 flex flex-wrap gap-3">
					<AddToCartButton
						product={product}
						selectedOptions={selectedOptions}
						className="h-12 flex-1 px-6 text-base"
					/>
					<Button asChild variant="outline" className="h-12 px-5 text-base">
						<a href={enquiryLink} target="_blank" rel="noreferrer">
							Ask on WhatsApp
						</a>
					</Button>
					<Button
						variant="ghost"
						onClick={handleShare}
						className="h-12 px-4 text-base"
					>
						{shareLabel}
					</Button>
				</div>
				<h2 className="mt-10 mb-3 text-xl font-bold">Specifications</h2>
				<SpecificationTable specifications={specifications} />
				<p className="mt-3 text-sm text-muted-foreground">
					The photo shows this type of product. The exact model may look
					different.
				</p>
			</div>
		</div>
	);
}
