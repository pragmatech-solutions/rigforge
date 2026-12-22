import type { Metadata } from 'next';
import { AccountOverview } from '@/auth/frontend/account-overview';
import { PageHeading } from '@/common/components/page-heading';

export const metadata: Metadata = { title: 'Your account' };

export default function AccountPage() {
	return (
		<div className="page-width py-10">
			<PageHeading title="Your account" />
			<AccountOverview />
		</div>
	);
}
