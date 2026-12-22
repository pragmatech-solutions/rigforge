'use client';

import { Minus, Plus } from 'lucide-react';
import { useCart, type CartLine } from '@/cart/frontend/cart-store';
import { ProductImage } from '@/common/components/product-image';
import { formatPrice } from '@/common/utils/format-price.function';
import { Button } from '@/components/ui/button';

export function CartLineItem({ line }: { line: CartLine }) {
	const { changeQuantity } = useCart();

	return (
		<li className="flex gap-3 py-4">
			<ProductImage
				category={line.category}
				slug={line.slug}
				sizes="80px"
				className="h-16 w-20 shrink-0"
			/>
			<div className="min-w-0 flex-1">
				<p className="leading-snug font-semibold">{line.name}</p>
				{line.optionSummary ? (
					<p className="text-sm text-muted-foreground">{line.optionSummary}</p>
				) : null}
				<div className="mt-2 flex flex-wrap items-center justify-between gap-2">
					<div className="flex items-center gap-1">
						<Button
							variant="outline"
							aria-label={`Remove one ${line.name}`}
							onClick={() => changeQuantity(line.lineId, line.quantity - 1)}
							className="size-9"
						>
							<Minus />
						</Button>
						<span className="w-8 text-center tabular-nums">
							{line.quantity}
						</span>
						<Button
							variant="outline"
							aria-label={`Add one ${line.name}`}
							onClick={() => changeQuantity(line.lineId, line.quantity + 1)}
							className="size-9"
						>
							<Plus />
						</Button>
					</div>
					<span className="font-semibold tabular-nums">
						{formatPrice(line.unitPrice * line.quantity)}
					</span>
				</div>
			</div>
		</li>
	);
}
