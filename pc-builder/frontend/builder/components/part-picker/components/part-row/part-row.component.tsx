import { ProductImage } from '@/common/components/product-image';
import type { Product } from '@/common/types/product.type';
import { formatPrice } from '@/common/utils/format-price.function';
import { cn } from '@/lib/utils';

type PartRowProps = {
	part: Product;
	conflict: string | null;
	isSelected: boolean;
	onChoose: () => void;
};

export function PartRow({
	part,
	conflict,
	isSelected,
	onChoose,
}: PartRowProps) {
	return (
		<button
			type="button"
			aria-pressed={isSelected}
			disabled={conflict !== null}
			onClick={onChoose}
			className={cn(
				'flex w-full items-center gap-3 rounded-xl border bg-card p-2 text-left focus-visible:ring-3 focus-visible:ring-ring/50 enabled:hover:border-primary/50 disabled:cursor-not-allowed disabled:bg-muted sm:gap-4',
				isSelected && 'border-primary ring-1 ring-primary',
			)}
		>
			<ProductImage
				category={part.category}
				slug={part.slug}
				sizes="80px"
				className={cn('w-16 shrink-0 sm:w-20', conflict && 'opacity-50')}
			/>
			<span className="min-w-0 flex-1">
				<span className="block font-semibold">{part.name}</span>
				<span
					className={cn(
						'block text-sm',
						conflict ? 'text-copper' : 'text-muted-foreground',
					)}
				>
					{conflict ?? part.summary}
				</span>
			</span>
			<span className="pr-2 text-right text-sm font-semibold whitespace-nowrap tabular-nums sm:text-base">
				{formatPrice(part.price)}
				{isSelected ? (
					<span className="block text-sm text-primary">Selected</span>
				) : null}
			</span>
		</button>
	);
}
