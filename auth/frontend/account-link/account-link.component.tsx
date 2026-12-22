'use client';

import Link from 'next/link';
import { User } from 'lucide-react';
import { useCurrentUser } from '@/auth/frontend/session';
import { Button } from '@/components/ui/button';

export function AccountLink() {
	const { currentUser } = useCurrentUser();

	return (
		<Button asChild variant="ghost" className="h-11 min-w-11 px-2.5">
			<Link href={currentUser ? '/account' : '/login'}>
				<User className="size-5" />
				<span className="max-w-28 truncate max-sm:sr-only">
					{currentUser ? currentUser.name : 'Log in'}
				</span>
			</Link>
		</Button>
	);
}
