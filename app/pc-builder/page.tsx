import type { Metadata } from 'next';
import { createPageMetadata } from '@/common/utils/create-page-metadata.function';
import { PageHeading } from '@/common/components/page-heading';
import { listBuilderSteps } from '@/pc-builder/backend/list-parts';
import { Builder } from '@/pc-builder/frontend/builder';

export const metadata: Metadata = createPageMetadata({
	title: 'PC Builder: Build Your Own Gaming PC',
	description:
		'Choose eight parts and see at once what fits. Live price, power draw and estimated frame rates for your custom PC.',
	path: '/pc-builder',
});

export default function PcBuilderPage() {
	return (
		<div className="page-width py-10">
			<PageHeading
				title="PC builder"
				description="Choose eight parts. Anything that will not fit is marked with the reason, and your build is saved in this browser."
			/>
			<Builder steps={listBuilderSteps()} />
		</div>
	);
}
