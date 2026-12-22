import type {
	BuilderStep,
	BuilderStepId,
} from '@/pc-builder/backend/list-parts';
import { buildStore } from '@/pc-builder/frontend/builder/build-store.function';
import type { SelectedParts } from '@/pc-builder/frontend/builder/builder.type';
import { calculatePowerDraw } from '@/pc-builder/frontend/builder/check-compatibility.function';
import { estimatePerformance } from '@/pc-builder/frontend/builder/estimate-performance.function';
import { resolveParts } from '@/pc-builder/frontend/builder/select-part.function';
import { getBuilderStepsApi } from '../agent-tools.api';

type Build = { steps: BuilderStep[]; parts: SelectedParts };

export async function readBuild(): Promise<Build> {
	const steps = await getBuilderStepsApi();

	return { steps, parts: resolveParts(steps, buildStore.getValue()) };
}

export function findStep(steps: BuilderStep[], stepId: BuilderStepId) {
	const step = steps.find(({ id }) => id === stepId);

	if (!step) {
		throw new Error('The builder has no such step');
	}

	return step;
}

export function describeBuild({ steps, parts }: Build) {
	return {
		chosenParts: steps.flatMap(({ id }) => {
			const part = parts[id];

			return part
				? [{ step: id, slug: part.slug, name: part.name, price: part.price }]
				: [];
		}),
		missingSteps: steps.filter(({ id }) => !parts[id]).map(({ id }) => id),
		totalPrice: steps.reduce(
			(total, { id }) => total + (parts[id]?.price ?? 0),
			0,
		),
		powerDrawInWatts: calculatePowerDraw(parts),
		estimatedFrameRates: estimatePerformance(parts),
	};
}
