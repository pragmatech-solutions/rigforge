import type { ReactNode } from 'react';
import Link from 'next/link';

type ProductSectionProps = {
	title: string;
	linkLabel: string;
	href: string;
	children: ReactNode;
};

export function ProductSection({
	title,
	linkLabel,
	href,
	children,
}: ProductSectionProps) {
	return (
		<section className="page-width mt-16 sm:mt-20">
			<div className="mb-6 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
				<h2 className="heading text-2xl sm:text-3xl">{title}</h2>
				<Link
					href={href}
					className="font-semibold text-primary underline underline-offset-4"
				>
					{linkLabel}
				</Link>
			</div>
			<div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{children}</div>
		</section>
	);
}
