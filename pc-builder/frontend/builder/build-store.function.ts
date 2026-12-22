import { createBrowserStore } from '@/common/utils/browser-store';
import type { SavedBuild, SelectedParts } from './builder.type';

export const buildStore = createBrowserStore<SavedBuild>('rigforge.build', {});

export function saveParts(parts: SelectedParts) {
	buildStore.setValue(
		Object.fromEntries(
			Object.entries(parts).map(([stepId, part]) => [stepId, part.slug]),
		),
	);
}
