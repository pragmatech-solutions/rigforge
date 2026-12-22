import type { Metadata } from 'next';
import { AuthForm } from '@/auth/frontend/auth-form';
import { PageHeading } from '@/common/components/page-heading';

export const metadata: Metadata = { title: 'Create an account' };

export default function RegisterPage() {
	return (
		<div className="page-width py-10">
			<PageHeading title="Create an account" />
			<AuthForm mode="register" />
		</div>
	);
}
