import type { SelectedParts } from '../../../../builder.type';
import { estimatePerformance } from '../../../../estimate-performance.function';

export function PerformanceEstimate({ parts }: { parts: SelectedParts }) {
	const estimates = estimatePerformance(parts);

	if (!estimates) {
		return (
			<p className="mt-4 rounded-lg bg-muted p-3 text-sm">
				Choose a processor and a graphics card to see estimated frame rates.
			</p>
		);
	}

	return (
		<table className="mt-4 w-full rounded-lg bg-muted text-sm tabular-nums">
			<caption className="pb-2 text-left font-semibold">
				Estimated FPS (demo formula)
			</caption>
			<thead>
				<tr className="text-left text-xs">
					<th className="p-2.5 font-medium">Resolution</th>
					<th className="p-2.5 font-medium">Competitive</th>
					<th className="p-2.5 font-medium">Open world</th>
				</tr>
			</thead>
			<tbody>
				{estimates.map((estimate) => (
					<tr key={estimate.label} className="border-t">
						<th scope="row" className="p-2.5 text-left font-medium">
							{estimate.label}
						</th>
						<td className="p-2.5">{estimate.competitive}</td>
						<td className="p-2.5">{estimate.openWorld}</td>
					</tr>
				))}
			</tbody>
		</table>
	);
}
