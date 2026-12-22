import {
	formatPrice,
	getDiscountPercentage,
} from '@/common/utils/format-price.function';
import { cn } from '@/lib/utils';

type PriceProps = {
	price: number;
	compareAtPrice?: number;
	className?: string;
};

export function Price({ price, compareAtPrice, className }: PriceProps) {
	const discount = getDiscountPercentage(price, compareAtPrice);

	return (
		<p className={cn('flex flex-wrap items-baseline gap-x-2', className)}>
			<span className="font-bold tabular-nums">{formatPrice(price)}</span>
			{compareAtPrice && discount > 0 ? (
				<>
					<s className="text-sm text-muted-foreground tabular-nums">
						<span className="sr-only">was </span>
						{formatPrice(compareAtPrice)}
					</s>
					<span className="text-sm font-semibold text-copper">
						Save {discount}%
					</span>
				</>
			) : null}
		</p>
	);
}
