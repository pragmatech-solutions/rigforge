import { Check } from 'lucide-react';
import type { BuilderStep } from '@/pc-builder/backend/list-parts';
import { cn } from '@/lib/utils';
import type { SelectedParts } from '../../builder.type';

type StepListProps = {
	steps: BuilderStep[];
	parts: SelectedParts;
	stepIndex: number;
	onSelect: (index: number) => void;
};

export function StepList({ steps, parts, stepIndex, onSelect }: StepListProps) {
	return (
		<ol className="grid grid-cols-4 gap-1.5 xl:grid-cols-8">
			{steps.map((step, index) => (
				<li key={step.id}>
					<button
						type="button"
						aria-current={index === stepIndex ? 'step' : undefined}
						onClick={() => onSelect(index)}
						className={cn(
							'flex h-full min-h-14 w-full flex-col justify-between rounded-lg border p-2 text-left text-xs font-medium focus-visible:ring-3 focus-visible:ring-ring/50 sm:text-sm',
							index === stepIndex
								? 'border-primary bg-primary text-primary-foreground'
								: 'bg-card hover:border-primary/50',
						)}
					>
						<span className="flex h-4 items-center tabular-nums">
							{parts[step.id] ? (
								<Check className="size-4" aria-label="Chosen" />
							) : (
								index + 1
							)}
						</span>
						<span className="hyphens-auto">{step.label}</span>
					</button>
				</li>
			))}
		</ol>
	);
}
