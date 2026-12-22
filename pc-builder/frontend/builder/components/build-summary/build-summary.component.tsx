import { formatPrice } from '@/common/utils/format-price.function';
import { createWhatsappLink } from '@/common/utils/whatsapp.function';
import { Button } from '@/components/ui/button';
import type { BuilderStep } from '@/pc-builder/backend/list-parts';
import type { SelectedParts } from '../../builder.type';
import { calculatePowerDraw } from '../../check-compatibility.function';
import { PerformanceEstimate } from './components/performance-estimate';

type BuildSummaryProps = {
	steps: BuilderStep[];
	parts: SelectedParts;
	total: number;
	isComplete: boolean;
	onEditStep: (index: number) => void;
	onReset: () => void;
	onAddToCart: () => void;
};

export function BuildSummary(props: BuildSummaryProps) {
	const { steps, parts, total, isComplete } = props;
	const missingCount = steps.filter(({ id }) => !parts[id]).length;
	const message = [
		'Hi! Please check this build for me:',
		...steps.map(
			({ id, label }) => `${label}: ${parts[id]?.name ?? 'not chosen'}`,
		),
		`Total: ${formatPrice(total)}`,
	].join('\n');

	return (
		<aside className="rounded-xl border bg-card p-5 lg:sticky lg:top-36 lg:max-h-[calc(100vh-10rem)] lg:self-start lg:flex lg:flex-col">
			<div className="flex items-center justify-between">
				<h2 className="text-xl font-bold">Your build</h2>
				<Button variant="ghost" onClick={props.onReset} className="h-9">
					Start over
				</Button>
			</div>
			<ul className="mt-2 min-h-32 divide-y overflow-y-auto pr-2 text-sm">
				{steps.map((step, index) => (
					<li key={step.id}>
						<button
							type="button"
							onClick={() => props.onEditStep(index)}
							className="flex w-full justify-between gap-3 py-2 text-left hover:text-primary"
						>
							<span>
								<span className="block text-xs text-muted-foreground">
									{step.label}
								</span>
								<span className="font-medium">
									{parts[step.id]?.name ?? 'Choose a part'}
								</span>
							</span>
							<span className="self-end whitespace-nowrap tabular-nums">
								{parts[step.id] ? formatPrice(parts[step.id]!.price) : ''}
							</span>
						</button>
					</li>
				))}
			</ul>
			<p className="mt-3 flex justify-between border-t pt-3 text-lg font-bold">
				Total <span className="tabular-nums">{formatPrice(total)}</span>
			</p>
			<p className="text-sm text-muted-foreground">
				Estimated power draw: {calculatePowerDraw(parts)} W
			</p>
			<PerformanceEstimate parts={parts} />
			<Button
				onClick={props.onAddToCart}
				disabled={!isComplete}
				className="mt-5 h-12 w-full text-base"
			>
				{isComplete ? 'Add build to cart' : `${missingCount} parts to go`}
			</Button>
			<Button asChild variant="outline" className="mt-2 h-11 w-full">
				<a href={createWhatsappLink(message)} target="_blank" rel="noreferrer">
					Send build on WhatsApp
				</a>
			</Button>
		</aside>
	);
}
