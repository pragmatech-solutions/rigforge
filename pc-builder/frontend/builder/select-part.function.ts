import type { Product } from '@/common/types/product.type';
import type {
	BuilderStep,
	BuilderStepId,
} from '@/pc-builder/backend/list-parts';
import type { SavedBuild, SelectedParts } from './builder.type';
import { findConflict } from './check-compatibility.function';

export function resolveParts(
	steps: BuilderStep[],
	savedBuild: SavedBuild,
): SelectedParts {
	return Object.fromEntries(
		steps.flatMap((step) => {
			const part = step.parts.find(({ slug }) => slug === savedBuild[step.id]);

			return part ? [[step.id, part]] : [];
		}),
	);
}

/** Applies a choice and drops later parts that no longer fit it. */
export function selectPart(
	steps: BuilderStep[],
	currentParts: SelectedParts,
	stepId: BuilderStepId,
	chosenPart: Product,
) {
	const candidates: SelectedParts = { ...currentParts, [stepId]: chosenPart };
	const keptParts: SelectedParts = {};
	const removedParts: Product[] = [];

	// Power is judged against the whole build, so the supply is checked last.
	const orderedSteps = steps.toSorted(
		(first, second) =>
			Number(first.id === 'power-supplies') -
			Number(second.id === 'power-supplies'),
	);

	for (const { id } of orderedSteps) {
		const part = candidates[id];

		if (!part) {
			continue;
		}

		if (id !== stepId && findConflict(id, part, keptParts)) {
			removedParts.push(part);
		} else {
			keptParts[id] = part;
		}
	}

	return { keptParts, removedParts };
}
