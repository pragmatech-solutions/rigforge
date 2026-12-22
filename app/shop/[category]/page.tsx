import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import {
	ProductListing,
	type RawSearchParams,
} from '@/catalogue/frontend/product-listing';
import { PageHeading } from '@/common/components/page-heading';
import { findCategory } from '@/common/constants/categories';

type CategoryPageProps = {
	params: Promise<{ category: string }>;
	searchParams: Promise<RawSearchParams>;
};

export async function generateMetadata({
	params,
}: CategoryPageProps): Promise<Metadata> {
	return { title: findCategory((await params).category)?.label };
}

export default async function CategoryPage({
	params,
	searchParams,
}: CategoryPageProps) {
	const category = findCategory((await params).category);

	if (!category) {
		notFound();
	}

	return (
		<div className="page-width py-10">
			<PageHeading title={category.label} />
			<ProductListing
				searchParams={await searchParams}
				category={category.slug}
			/>
		</div>
	);
}
