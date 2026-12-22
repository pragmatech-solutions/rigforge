import type { Metadata } from 'next';
import { createPageMetadata } from '@/common/utils/create-page-metadata.function';
import { categoryMetadata } from '@/common/constants/category-metadata';
import {
	listProducts,
	listProductsInputSchema,
} from '@/catalogue/backend/list-products';
import { PageHeading } from '@/common/components/page-heading';
import { PrebuiltList } from '@/prebuilts/frontend/prebuilt-list';

export const metadata: Metadata = createPageMetadata({
	...categoryMetadata.prebuilts,
	path: '/prebuilts',
});

export default function PrebuiltsPage() {
	const { items } = listProducts(listProductsInputSchema.parse({}), {
		category: 'prebuilts',
	});

	return (
		<div className="page-width py-10">
			<PageHeading
				title="Prebuilt PCs"
				description="Spark for 1080p, Anvil for 1440p, Crucible for 4K. Change memory and storage right here."
			/>
			<PrebuiltList prebuilts={items} />
		</div>
	);
}
