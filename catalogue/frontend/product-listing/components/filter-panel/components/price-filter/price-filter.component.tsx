'use client';

import { useState } from 'react';
import { formatPrice } from '@/common/utils/format-price.function';

const PRICE_STEP = 5000;

type PriceFilterProps = {
	highestPrice: number;
	maxPrice?: number;
	onChange: (value: string | null) => void;
};

export function PriceFilter({
	highestPrice,
	maxPrice,
	onChange,
}: PriceFilterProps) {
	const ceiling = Math.max(
		PRICE_STEP,
		Math.ceil(highestPrice / PRICE_STEP) * PRICE_STEP,
	);
	const [draftPrice, setDraftPrice] = useState(
		Math.min(maxPrice ?? ceiling, ceiling),
	);

	function applyPrice() {
		if (draftPrice !== (maxPrice ?? ceiling)) {
			onChange(draftPrice >= ceiling ? null : String(draftPrice));
		}
	}

	return (
		<label className="block">
			<span className="flex justify-between gap-2">
				<span className="font-semibold">Highest price</span>
				<span className="text-sm tabular-nums">
					{draftPrice >= ceiling ? 'Any' : formatPrice(draftPrice)}
				</span>
			</span>
			<input
				type="range"
				min={PRICE_STEP}
				max={ceiling}
				step={PRICE_STEP}
				value={draftPrice}
				onChange={(event) => setDraftPrice(Number(event.target.value))}
				onPointerUp={applyPrice}
				onKeyUp={applyPrice}
				onBlur={applyPrice}
				className="mt-2 h-8 w-full accent-primary"
			/>
		</label>
	);
}
