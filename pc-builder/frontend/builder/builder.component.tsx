'use client';

import type { BuilderStep } from '@/pc-builder/backend/list-parts';
import { Button } from '@/components/ui/button';
import { useBuilder } from './builder.hook';
import { BuildSummary } from './components/build-summary';
import { PartPicker } from './components/part-picker';
import { StepList } from './components/step-list';

export function Builder({ steps }: { steps: BuilderStep[] }) {
	const {
		parts,
		total,
		isComplete,
		currentStep,
		stepIndex,
		stepHeading,
		notice,
		goToStep,
		choosePart,
		resetBuild,
		addBuildToCart,
	} = useBuilder(steps);

	return (
		<div className="grid gap-8 lg:grid-cols-[1fr_21rem]">
			<div>
				<StepList
					steps={steps}
					parts={parts}
					stepIndex={stepIndex}
					onSelect={goToStep}
				/>
				<h2
					ref={stepHeading}
					tabIndex={-1}
					className="mt-8 scroll-mt-40 text-2xl font-bold outline-none"
				>
					{currentStep.label}
				</h2>
				<p className="mt-1 text-muted-foreground">{currentStep.hint}</p>
				<p role="status" className="mt-3 font-medium text-copper empty:hidden">
					{notice}
				</p>
				<PartPicker
					key={currentStep.id}
					step={currentStep}
					parts={parts}
					onChoose={(part) => choosePart(currentStep.id, part)}
				/>
				<div className="mt-6 flex justify-between gap-3">
					<Button
						variant="outline"
						onClick={() => goToStep(stepIndex - 1)}
						disabled={stepIndex === 0}
						className="h-11 px-5"
					>
						Back
					</Button>
					{stepIndex < steps.length - 1 ? (
						<Button
							onClick={() => goToStep(stepIndex + 1)}
							className="h-11 px-5"
						>
							{parts[currentStep.id] ? 'Next' : 'Skip for now'}
						</Button>
					) : null}
				</div>
			</div>
			<BuildSummary
				steps={steps}
				parts={parts}
				total={total}
				isComplete={isComplete}
				onEditStep={goToStep}
				onReset={resetBuild}
				onAddToCart={addBuildToCart}
			/>
		</div>
	);
}
