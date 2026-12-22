import type { CategorySlug } from '@/common/constants/categories';
import { cn } from '@/lib/utils';
import { coreIllustrations } from './components/core-illustrations.component';
import { deviceIllustrations } from './components/device-illustrations.component';
import { housingIllustrations } from './components/housing-illustrations.component';

const illustrations = {
	...coreIllustrations,
	...housingIllustrations,
	...deviceIllustrations,
};

const backdrops = [
	'bg-[#E3EEE8] dark:bg-[#8FA99C]',
	'bg-[#F6E9DE] dark:bg-[#BBA08A]',
	'bg-[#E4EAF1] dark:bg-[#93A3B5]',
	'bg-[#EDEBDD] dark:bg-[#A9A78E]',
];

type ProductImageProps = {
	category: CategorySlug;
	/** Any text: the same seed always gets the same backdrop colour. */
	seed?: string;
	className?: string;
};

/** Original line art per category, standing in for product photography. */
export function ProductImage({
	category,
	seed = category,
	className,
}: ProductImageProps) {
	const seedNumber = [...seed].reduce(
		(total, letter) => total + letter.charCodeAt(0),
		0,
	);

	return (
		<div
			aria-hidden="true"
			className={cn(
				'flex aspect-[4/3] items-center justify-center overflow-hidden rounded-lg',
				backdrops[seedNumber % backdrops.length],
				className,
			)}
		>
			<svg
				viewBox="0 0 200 150"
				className="h-full w-full"
				fill="none"
				stroke="#17352B"
				strokeWidth="2.5"
				strokeLinejoin="round"
				strokeLinecap="round"
			>
				{illustrations[category]}
			</svg>
		</div>
	);
}
