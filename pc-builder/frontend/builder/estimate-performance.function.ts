import type { SelectedParts } from './builder.type';

const resolutions = [
	{ label: '1080p', competitive: 420, openWorld: 165 },
	{ label: '1440p', competitive: 310, openWorld: 118 },
	{ label: '4K', competitive: 170, openWorld: 66 },
];

const COMPETITIVE_PROCESSOR_LIMIT = 4.6;
const OPEN_WORLD_PROCESSOR_LIMIT = 1.9;

function roundToFive(value: number) {
	return Math.round(value / 5) * 5;
}

/** A demonstration formula: the slower of the two parts sets the frame rate. */
export function estimatePerformance({
	processors: processor,
	'graphics-cards': graphicsCard,
}: SelectedParts) {
	const processorScore = processor?.part?.performanceScore;
	const graphicsScore = graphicsCard?.part?.performanceScore;

	if (!processorScore || !graphicsScore) {
		return null;
	}

	return resolutions.map(({ label, competitive, openWorld }) => ({
		label,
		competitive: roundToFive(
			Math.min(
				(competitive * graphicsScore) / 100,
				processorScore * COMPETITIVE_PROCESSOR_LIMIT,
			),
		),
		openWorld: roundToFive(
			Math.min(
				(openWorld * graphicsScore) / 100,
				processorScore * OPEN_WORLD_PROCESSOR_LIMIT,
			),
		),
	}));
}
