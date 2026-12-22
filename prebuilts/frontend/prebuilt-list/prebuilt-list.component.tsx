'use client';

import { Pagination } from '@/common/components/pagination';
import type { Product } from '@/common/types/product.type';
import { Button } from '@/components/ui/button';
import { PrebuiltCard } from './components/prebuilt-card';
import { usePrebuiltList } from './prebuilt-list.hook';

export function PrebuiltList({ prebuilts }: { prebuilts: Product[] }) {
	const {
		seriesNames,
		activeSeries,
		selectSeries,
		visiblePrebuilts,
		page,
		setPage,
		total,
		totalPages,
		pageSize,
	} = usePrebuiltList(prebuilts);

	return (
		<>
			<div
				role="group"
				aria-label="Series"
				className="mb-6 flex flex-wrap gap-2"
			>
				{seriesNames.map((series) => (
					<Button
						key={series}
						variant={series === activeSeries ? 'default' : 'outline'}
						aria-pressed={series === activeSeries}
						onClick={() => selectSeries(series)}
						className="h-10 px-4"
					>
						{series}
					</Button>
				))}
			</div>
			<ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
				{visiblePrebuilts.map((prebuilt) => (
					<li key={prebuilt.slug} className="grid">
						<PrebuiltCard prebuilt={prebuilt} />
					</li>
				))}
			</ul>
			<Pagination
				page={page}
				totalPages={totalPages}
				total={total}
				limit={pageSize}
				itemLabel="prebuilt PCs"
				onPageChange={setPage}
			/>
		</>
	);
}
