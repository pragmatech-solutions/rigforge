import Image from 'next/image';
import type { CategorySlug } from '@/common/constants/categories';
import {
	categoryPhotos,
	productPhotos,
} from '@/common/constants/product-photos';
import { cn } from '@/lib/utils';

type ProductImageProps = {
	category: CategorySlug;
	/** Product slug. Without one, the category's own photo is shown. */
	slug?: string;
	/** How wide the photo is on screen, so phones load a smaller file. */
	sizes?: string;
	isPriority?: boolean;
	className?: string;
};

/** Decorative: the product name is always written next to the photo. */
export function ProductImage({
	category,
	slug,
	sizes = '(min-width: 1024px) 25vw, 50vw',
	isPriority = false,
	className,
}: ProductImageProps) {
	const photo = (slug && productPhotos[slug]) || categoryPhotos[category];

	return (
		<div
			className={cn(
				'relative aspect-[4/3] overflow-hidden rounded-lg bg-muted',
				className,
			)}
		>
			<Image
				src={`/products/${photo}.webp`}
				alt=""
				fill
				sizes={sizes}
				preload={isPriority}
				className="object-cover"
			/>
		</div>
	);
}
