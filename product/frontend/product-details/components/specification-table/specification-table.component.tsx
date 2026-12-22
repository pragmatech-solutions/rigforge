import type { ProductSpecification } from '@/common/types/product.type';

type SpecificationTableProps = { specifications: ProductSpecification[] };

export function SpecificationTable({
	specifications,
}: SpecificationTableProps) {
	return (
		<dl className="divide-y border-y">
			{specifications.map(({ label, value }) => (
				<div key={label} className="grid grid-cols-[9rem_1fr] gap-4 py-3">
					<dt className="text-muted-foreground">{label}</dt>
					<dd className="font-medium">{value}</dd>
				</div>
			))}
		</dl>
	);
}
