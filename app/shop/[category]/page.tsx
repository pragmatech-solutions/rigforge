import type { Metadata } from 'next';
import { createPageMetadata } from '@/common/utils/create-page-metadata.function';
import { categoryMetadata } from '@/common/constants/category-metadata';
import { notFound } from 'next/navigation';
import {
	ProductListing,
	type RawSearchParams,
} from '@/catalogue/frontend/product-listing';
import { PageHeading } from '@/common/components/page-heading';
import { categoryPhotos } from '@/common/constants/product-photos';
import { findCategory } from '@/common/constants/categories';

type CategoryPageProps = {
	params: Promise<{ category: string }>;
	searchParams: Promise<RawSearchParams>;
};

export async function generateMetadata({
	params,
}: CategoryPageProps): Promise<Metadata> {
	const category = findCategory((await params).category);

	if (!category) {
		return {};
	}

	return createPageMetadata({
		...categoryMetadata[category.slug],
		path:
			category.slug === 'prebuilts' ? '/prebuilts' : `/shop/${category.slug}`,
		imagePath: `/products/${categoryPhotos[category.slug]}.webp`,
	});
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
