import { z } from 'zod';
import { addToCart } from '@/cart/frontend/cart-store/cart-store.function';
import type { BuilderStepId } from '@/pc-builder/backend/list-parts';
import {
	buildStore,
	saveParts,
} from '@/pc-builder/frontend/builder/build-store.function';
import { findConflict } from '@/pc-builder/frontend/builder/check-compatibility.function';
import { selectPart } from '@/pc-builder/frontend/builder/select-part.function';
import { describeBuild, findStep, readBuild } from './describe-build.function';
import { describeCart } from './cart-tools.function';
import { createTool } from './create-tool.function';

const stepIds = [
	'processors',
	'motherboards',
	'memory',
	'graphics-cards',
	'storage',
	'coolers',
	'power-supplies',
	'cases',
] as const satisfies readonly BuilderStepId[];

const step = z.enum(stepIds).describe('Which part of the PC');

export const builderTools = [
	createTool({
		name: 'get_pc_build',
		title: 'Get PC build',
		description:
			'Read the PC being built: chosen parts, missing parts, price, power draw and a demo estimate of frame rates.',
		isReadOnly: true,
		input: z.object({}),
		run: async () => describeBuild(await readBuild()),
	}),
	createTool({
		name: 'list_build_parts',
		title: 'List parts for a build step',
		description:
			'List parts for one step and whether each fits the parts already chosen. Choose the processor first.',
		isReadOnly: true,
		input: z.object({ step }),
		async run(input) {
			const { steps, parts } = await readBuild();

			return {
				parts: findStep(steps, input.step).parts.map((part) => {
					const conflict = findConflict(input.step, part, parts);
					const { slug, name, price, summary } = part;

					return { slug, name, price, summary, fits: !conflict, conflict };
				}),
			};
		},
	}),
	createTool({
		name: 'choose_build_part',
		title: 'Choose a part for the build',
		description:
			'Put a part in the build. Later parts that no longer fit are removed and listed in removedParts.',
		isReadOnly: false,
		input: z.object({
			step,
			slug: z.string().describe('From list_build_parts'),
		}),
		async run(input) {
			const { steps, parts } = await readBuild();
			const part = findStep(steps, input.step).parts.find(
				({ slug }) => slug === input.slug,
			);
			const conflict = part && findConflict(input.step, part, parts);

			if (!part || conflict) {
				throw new Error(conflict || 'That step has no part with that slug');
			}

			const result = selectPart(steps, parts, input.step, part);
			saveParts(result.keptParts);

			return {
				...describeBuild({ steps, parts: result.keptParts }),
				removedParts: result.removedParts.map(({ name }) => name),
			};
		},
	}),
	createTool({
		name: 'clear_pc_build',
		title: 'Clear PC build',
		description: 'Remove every part from the build and start over.',
		isReadOnly: false,
		input: z.object({}),
		run() {
			buildStore.setValue({});

			return { isCleared: true };
		},
	}),
	createTool({
		name: 'add_build_to_cart',
		title: 'Add build to cart',
		description: 'Add all eight parts of a finished build to the cart.',
		isReadOnly: false,
		input: z.object({}),
		async run() {
			const { steps, parts } = await readBuild();
			const missing = steps.filter(({ id }) => !parts[id]);

			if (missing.length > 0) {
				throw new Error(
					`Still missing: ${missing.map(({ label }) => label).join(', ')}`,
				);
			}

			addToCart(steps.flatMap(({ id }) => parts[id] ?? []));

			return describeCart();
		},
	}),
];
