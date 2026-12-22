'use client';

import Link from 'next/link';
import { ShoppingCart } from 'lucide-react';
import { useCart } from '@/cart/frontend/cart-store';
import { formatPrice } from '@/common/utils/format-price.function';
import { Button } from '@/components/ui/button';
import {
	Sheet,
	SheetClose,
	SheetContent,
	SheetDescription,
	SheetTitle,
	SheetTrigger,
} from '@/components/ui/sheet';
import { CartLineItem } from './components/cart-line-item';

export function CartDrawer() {
	const { lines, itemCount, subtotal, clearCart } = useCart();

	return (
		<Sheet>
			<SheetTrigger asChild>
				<Button
					variant="ghost"
					aria-label={`Open cart, ${itemCount} items`}
					className="relative size-11"
				>
					<ShoppingCart className="size-5" />
					{itemCount > 0 ? (
						<span className="absolute top-0.5 right-0 flex h-5 min-w-5 items-center justify-center rounded-full bg-copper px-1 text-xs font-bold text-background tabular-nums">
							{itemCount}
						</span>
					) : null}
				</Button>
			</SheetTrigger>
			<SheetContent>
				<SheetTitle className="border-b p-5">Your cart</SheetTitle>
				<SheetDescription className="sr-only">
					Items you have added and their total
				</SheetDescription>
				{lines.length === 0 ? (
					<div className="p-5">
						<p className="text-muted-foreground">Nothing in here yet.</p>
						<SheetClose asChild>
							<Button asChild className="mt-4 h-11 px-5">
								<Link href="/shop">Shop parts</Link>
							</Button>
						</SheetClose>
					</div>
				) : (
					<>
						<ul className="flex-1 divide-y overflow-y-auto px-5">
							{lines.map((line) => (
								<CartLineItem key={line.lineId} line={line} />
							))}
						</ul>
						<div className="border-t p-5">
							<p className="flex justify-between text-lg font-bold">
								Subtotal
								<span className="tabular-nums">{formatPrice(subtotal)}</span>
							</p>
							<SheetClose asChild>
								<Button asChild className="mt-4 h-12 w-full text-base">
									<Link href="/checkout">Checkout</Link>
								</Button>
							</SheetClose>
							<Button
								variant="ghost"
								onClick={clearCart}
								className="mt-2 h-10 w-full"
							>
								Clear cart
							</Button>
						</div>
					</>
				)}
			</SheetContent>
		</Sheet>
	);
}
