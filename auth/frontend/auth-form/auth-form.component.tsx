'use client';

import Link from 'next/link';
import { FormField } from '@/common/components/form-field';
import { Button } from '@/components/ui/button';
import { useAuthForm } from './auth-form.hook';

export function AuthForm({ mode }: { mode: 'login' | 'register' }) {
	const { errorMessage, handleSubmit } = useAuthForm(mode);
	const isRegistering = mode === 'register';

	return (
		<form onSubmit={handleSubmit} className="grid max-w-md gap-5">
			{isRegistering ? (
				<FormField label="Full name" name="name" autoComplete="name" />
			) : null}
			<FormField label="Email" name="email" type="email" autoComplete="email" />
			<FormField
				label="Password"
				name="password"
				type="password"
				autoComplete="off"
				minLength={8}
				hint="Demo only: use a made-up password. It is not checked or saved."
			/>
			<p
				role="alert"
				className="text-sm font-medium text-destructive empty:hidden"
			>
				{errorMessage}
			</p>
			<Button type="submit" className="h-12 text-base">
				{isRegistering ? 'Create account' : 'Log in'}
			</Button>
			<p>
				{isRegistering ? 'Already have an account? ' : 'New here? '}
				<Link
					href={isRegistering ? '/login' : '/register'}
					className="font-semibold text-primary underline"
				>
					{isRegistering ? 'Log in' : 'Create an account'}
				</Link>
			</p>
		</form>
	);
}
