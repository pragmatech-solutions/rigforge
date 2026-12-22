import type { BuilderStepId } from '@/pc-builder/backend/list-parts';
import type { Product } from '@/common/types/product.type';

/** Chosen part per step, by product slug. This is what the browser keeps. */
export type SavedBuild = Partial<Record<BuilderStepId, string>>;

export type SelectedParts = Partial<Record<BuilderStepId, Product>>;
