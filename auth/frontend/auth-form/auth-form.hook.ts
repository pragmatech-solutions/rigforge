'use client';

import { useState, type FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import { useCurrentUser } from '@/auth/frontend/session';

export function useAuthForm(mode: 'login' | 'register') {
	const router = useRouter();
	const { login, register } = useCurrentUser();
	const [errorMessage, setErrorMessage] = useState('');

	function handleSubmit(event: FormEvent<HTMLFormElement>) {
		event.preventDefault();
		const form = new FormData(event.currentTarget);
		const email = String(form.get('email')).trim().toLowerCase();

		if (mode === 'register') {
			register({ name: String(form.get('name')).trim(), email });
		} else if (!login(email)) {
			setErrorMessage(
				'No demo account with that email in this browser. Create one first.',
			);
			return;
		}

		router.push('/account');
	}

	return { errorMessage, handleSubmit };
}
