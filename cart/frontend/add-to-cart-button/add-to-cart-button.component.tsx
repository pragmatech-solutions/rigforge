'use client';

import { Check, ShoppingCart } from 'lucide-react';
import type { Product, SelectedOptions } from '@/common/types/product.type';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { useAddToCartButton } from './add-to-cart-button.hook';

type AddToCartButtonProps = {
	product: Product;
	selectedOptions?: SelectedOptions;
	className?: string;
};

export function AddToCartButton({
	product,
	selectedOptions,
	className,
}: AddToCartButtonProps) {
	const { wasJustAdded, handleAdd } = useAddToCartButton(
		product,
		selectedOptions,
	);

	if (!product.isInStock) {
		return (
			<Button disabled variant="secondary" className={cn('h-11', className)}>
				Out of stock
			</Button>
		);
	}

	return (
		<Button
			onClick={handleAdd}
			aria-label={`Add ${product.name} to cart`}
			className={cn('h-11 hover:bg-primary/90', className)}
		>
			{wasJustAdded ? <Check /> : <ShoppingCart />}
			<span aria-live="polite">{wasJustAdded ? 'Added' : 'Add to cart'}</span>
		</Button>
	);
}
