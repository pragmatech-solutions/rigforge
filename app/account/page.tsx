import type { Metadata } from 'next';
import { createPageMetadata } from '@/common/utils/create-page-metadata.function';
import { AccountOverview } from '@/auth/frontend/account-overview';
import { PageHeading } from '@/common/components/page-heading';

export const metadata: Metadata = createPageMetadata({
	title: 'Your Account',
	description: 'Your demo account and orders.',
	path: '/account',
	isHiddenFromSearch: true,
});

export default function AccountPage() {
	return (
		<div className="page-width py-10">
			<PageHeading title="Your account" />
			<AccountOverview />
		</div>
	);
}
