import type { Metadata } from 'next';
import { createPageMetadata } from '@/common/utils/create-page-metadata.function';
import { AuthForm } from '@/auth/frontend/auth-form';
import { PageHeading } from '@/common/components/page-heading';

export const metadata: Metadata = createPageMetadata({
	title: 'Create an Account',
	description: 'Create a demo account to review products and see your orders.',
	path: '/register',
	isHiddenFromSearch: true,
});

export default function RegisterPage() {
	return (
		<div className="page-width py-10">
			<PageHeading title="Create an account" />
			<AuthForm mode="register" />
		</div>
	);
}
