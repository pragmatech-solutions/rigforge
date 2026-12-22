import type { Metadata } from 'next';
import { AuthForm } from '@/auth/frontend/auth-form';
import { PageHeading } from '@/common/components/page-heading';

export const metadata: Metadata = { title: 'Log in' };

export default function LoginPage() {
	return (
		<div className="page-width py-10">
			<PageHeading title="Log in" />
			<AuthForm mode="login" />
		</div>
	);
}
