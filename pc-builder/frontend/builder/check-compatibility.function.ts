import type { Product } from '@/common/types/product.type';
import type { BuilderStepId } from '@/pc-builder/backend/list-parts';
import type { SelectedParts } from './builder.type';

const POWER_HEADROOM = 1.3;
const BASE_POWER_DRAW = 40;

export function calculatePowerDraw(parts: SelectedParts) {
	return Object.values(parts).reduce(
		(total, product) => total + (product?.part?.powerDraw ?? 0),
		BASE_POWER_DRAW,
	);
}

type Check = (candidate: Product, parts: SelectedParts) => string | null;

const checks: Partial<Record<BuilderStepId, Check>> = {
	motherboards: ({ part }, { processors: processor }) =>
		processor && part?.socket !== processor.part?.socket
			? `Socket ${part?.socket}, but your processor needs ${processor.part?.socket}`
			: null,
	memory: ({ part }, { motherboards: board }) =>
		board && part?.memoryType !== board.part?.memoryType
			? `Your motherboard takes ${board.part?.memoryType}`
			: null,
	coolers: ({ part }, { processors: processor }) => {
		const heat = processor?.part?.powerDraw ?? 0;
		const socket = processor?.part?.socket;

		if (socket && !part?.supportedSockets?.includes(socket)) {
			return `Does not mount on ${socket}`;
		}

		return heat > (part?.coolingCapacity ?? 0)
			? `Your processor can draw ${heat} W, more than this cooler handles`
			: null;
	},
	'power-supplies': ({ part }, parts) => {
		const needed = Math.ceil(
			calculatePowerDraw({ ...parts, 'power-supplies': undefined }) *
				POWER_HEADROOM,
		);

		return needed > (part?.powerCapacity ?? 0)
			? `This build needs at least ${needed} W`
			: null;
	},
	cases: ({ part }, { motherboards: board, 'graphics-cards': card }) => {
		const boardSize = board?.part?.boardSize;
		const cardLength = card?.part?.lengthInMillimetres ?? 0;

		if (boardSize && !part?.supportedBoardSizes?.includes(boardSize)) {
			return `Too small for your ${boardSize} motherboard`;
		}

		return cardLength > (part?.maximumCardLength ?? 0)
			? `Your graphics card is ${cardLength} mm, longer than this case allows`
			: null;
	},
};

/** Returns the reason a part does not fit, or null when it does. */
export function findConflict(
	stepId: BuilderStepId,
	candidate: Product,
	parts: SelectedParts,
) {
	return checks[stepId]?.(candidate, parts) ?? null;
}
