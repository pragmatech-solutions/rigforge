'use client';

import { useState } from 'react';
import type { BuilderStep } from '@/pc-builder/backend/list-parts';
import type { Product } from '@/common/types/product.type';
import { Button } from '@/components/ui/button';
import type { SelectedParts } from '../../builder.type';
import { findConflict } from '../../check-compatibility.function';
import { PartRow } from './components/part-row';

const ALL_BRANDS = 'All';

type PartPickerProps = {
	step: BuilderStep;
	parts: SelectedParts;
	onChoose: (part: Product) => void;
};

export function PartPicker({ step, parts, onChoose }: PartPickerProps) {
	const [activeBrand, setActiveBrand] = useState(ALL_BRANDS);
	const brands = [ALL_BRANDS, ...new Set(step.parts.map(({ brand }) => brand))];
	const rows = step.parts
		.filter(({ brand }) => activeBrand === ALL_BRANDS || brand === activeBrand)
		.map((part) => ({ part, conflict: findConflict(step.id, part, parts) }))
		.toSorted(
			(first, second) =>
				Number(first.conflict !== null) - Number(second.conflict !== null),
		);

	return (
		<>
			<div
				role="group"
				aria-label="Brand"
				className="my-5 flex flex-wrap gap-2"
			>
				{brands.map((brand) => (
					<Button
						key={brand}
						variant={brand === activeBrand ? 'secondary' : 'ghost'}
						aria-pressed={brand === activeBrand}
						onClick={() => setActiveBrand(brand)}
						className="h-9 px-3"
					>
						{brand}
					</Button>
				))}
			</div>
			<ul className="grid gap-2">
				{rows.map(({ part, conflict }) => (
					<li key={part.slug}>
						<PartRow
							part={part}
							conflict={conflict}
							isSelected={parts[step.id]?.slug === part.slug}
							onChoose={() => onChoose(part)}
						/>
					</li>
				))}
			</ul>
		</>
	);
}
