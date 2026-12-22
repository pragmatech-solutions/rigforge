import type { Metadata } from 'next';
import { PageHeading } from '@/common/components/page-heading';
import { listBuilderSteps } from '@/pc-builder/backend/list-parts';
import { Builder } from '@/pc-builder/frontend/builder';

export const metadata: Metadata = { title: 'PC builder' };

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
