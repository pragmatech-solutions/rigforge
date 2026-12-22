'use client';

import { useRef, useState } from 'react';
import { useCart } from '@/cart/frontend/cart-store';
import type { Product } from '@/common/types/product.type';
import {
	createBrowserStore,
	useBrowserStore,
} from '@/common/utils/browser-store';
import type {
	BuilderStep,
	BuilderStepId,
} from '@/pc-builder/backend/list-parts';
import type { SavedBuild } from './builder.type';
import { resolveParts, selectPart } from './select-part.function';

const buildStore = createBrowserStore<SavedBuild>('rigforge.build', {});

export function useBuilder(steps: BuilderStep[]) {
	const { addToCart } = useCart();
	const [stepIndex, setStepIndex] = useState(0);
	const [notice, setNotice] = useState('');
	const stepHeading = useRef<HTMLHeadingElement>(null);
	const parts = resolveParts(steps, useBrowserStore(buildStore));
	const chosenParts = steps.flatMap(({ id }) => parts[id] ?? []);

	function goToStep(index: number) {
		setStepIndex(Math.max(0, Math.min(steps.length - 1, index)));
		stepHeading.current?.scrollIntoView({ block: 'start' });
		stepHeading.current?.focus({ preventScroll: true });
	}

	function choosePart(stepId: BuilderStepId, part: Product) {
		const { keptParts, removedParts } = selectPart(steps, parts, stepId, part);

		buildStore.setValue(
			Object.fromEntries(
				Object.entries(keptParts).map(([id, kept]) => [id, kept.slug]),
			),
		);
		setNotice(
			removedParts.length > 0
				? `Removed ${removedParts.map(({ name }) => name).join(' and ')}: no longer fits this build.`
				: '',
		);
	}

	function resetBuild() {
		buildStore.setValue({});
		setNotice('');
		goToStep(0);
	}

	function addBuildToCart() {
		addToCart(chosenParts);
		setNotice('All 8 parts are in your cart.');
	}

	return {
		parts,
		chosenParts,
		total: chosenParts.reduce((sum, part) => sum + part.price, 0),
		isComplete: chosenParts.length === steps.length,
		currentStep: steps[stepIndex],
		stepIndex,
		stepHeading,
		notice,
		goToStep,
		choosePart,
		resetBuild,
		addBuildToCart,
	};
}
