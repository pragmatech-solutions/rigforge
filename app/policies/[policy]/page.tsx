import type { Metadata } from 'next';
import { createPageMetadata } from '@/common/utils/create-page-metadata.function';
import { notFound } from 'next/navigation';
import { PageHeading } from '@/common/components/page-heading';
import { getPolicy, policySlugs } from '@/content/backend/get-policy';

type PolicyPageProps = { params: Promise<{ policy: string }> };

export function generateStaticParams() {
	return policySlugs.map((policy) => ({ policy }));
}

export async function generateMetadata({
	params,
}: PolicyPageProps): Promise<Metadata> {
	const { policy: slug } = await params;
	const policy = getPolicy(slug);

	return policy
		? createPageMetadata({
				title: `${policy.title} Policy`,
				description: policy.paragraphs[0],
				path: `/policies/${slug}`,
			})
		: {};
}

export default async function PolicyPage({ params }: PolicyPageProps) {
	const policy = getPolicy((await params).policy);

	if (!policy) {
		notFound();
	}

	return (
		<div className="page-width py-10">
			<PageHeading
				title={policy.title}
				description="Sample policy text for the demo."
			/>
			<div className="max-w-prose space-y-4">
				{policy.paragraphs.map((paragraph) => (
					<p key={paragraph}>{paragraph}</p>
				))}
			</div>
		</div>
	);
}
