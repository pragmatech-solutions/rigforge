'use client';

import { Button } from '@/components/ui/button';
import { getPaginationRange } from './pagination.function';

type PaginationProps = {
	page: number;
	totalPages: number;
	total: number;
	limit: number;
	/** Plural noun shown in the summary, e.g. "products". */
	itemLabel: string;
	onPageChange: (page: number) => void;
};

export function Pagination({
	page,
	totalPages,
	total,
	limit,
	itemLabel,
	onPageChange,
}: PaginationProps) {
	const { from, to } = getPaginationRange(page, limit, total);

	return (
		<nav
			aria-label="Pages"
			className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t pt-5 text-sm"
		>
			<span className="text-muted-foreground">
				Showing {from} to {to} of {total} {itemLabel}
			</span>
			{totalPages > 1 ? (
				<div className="flex items-center gap-3">
					<Button
						variant="outline"
						onClick={() => onPageChange(page - 1)}
						disabled={page <= 1}
					>
						Previous
					</Button>
					<span className="tabular-nums">
						{page} of {totalPages}
					</span>
					<Button
						variant="outline"
						onClick={() => onPageChange(page + 1)}
						disabled={page >= totalPages}
					>
						Next
					</Button>
				</div>
			) : null}
		</nav>
	);
}
