import { products } from '@/catalogue/backend/data';
import type { BuilderStep } from './list-parts.type';

const steps: Omit<BuilderStep, 'parts'>[] = [
	{
		id: 'processors',
		label: 'Processor',
		hint: 'Sets the socket and memory type for the rest of the build.',
	},
	{
		id: 'motherboards',
		label: 'Motherboard',
		hint: 'Must share the processor’s socket.',
	},
	{
		id: 'memory',
		label: 'Memory',
		hint: 'DDR4 and DDR5 are not interchangeable.',
	},
	{
		id: 'graphics-cards',
		label: 'Graphics card',
		hint: 'The biggest factor in game performance.',
	},
	{
		id: 'storage',
		label: 'Storage',
		hint: 'Where Windows and your games live.',
	},
	{
		id: 'coolers',
		label: 'Cooler',
		hint: 'Needs enough capacity for the processor.',
	},
	{
		id: 'power-supplies',
		label: 'Power supply',
		hint: 'We leave 30% headroom over the parts you picked.',
	},
	{
		id: 'cases',
		label: 'Case',
		hint: 'Has to fit both the board and the graphics card.',
	},
];

export function listBuilderSteps(): BuilderStep[] {
	return steps.map((step) => ({
		...step,
		parts: products.filter(
			(product) => product.category === step.id && product.isInStock,
		),
	}));
}
