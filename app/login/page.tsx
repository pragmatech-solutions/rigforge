import type { Metadata } from 'next';
import { createPageMetadata } from '@/common/utils/create-page-metadata.function';
import { AuthForm } from '@/auth/frontend/auth-form';
import { PageHeading } from '@/common/components/page-heading';

export const metadata: Metadata = createPageMetadata({
	title: 'Log In',
	description: 'Log in to your demo account.',
	path: '/login',
	isHiddenFromSearch: true,
});

export default function LoginPage() {
	return (
		<div className="page-width py-10">
			<PageHeading title="Log in" />
			<AuthForm mode="login" />
		</div>
	);
}
