'use client';

import Link from 'next/link';
import { useCurrentUser } from '@/auth/frontend/session';
import { OrderCard } from '@/checkout/frontend/order-card';
import { useOrders } from '@/checkout/frontend/order-store';
import { Button } from '@/components/ui/button';

export function AccountOverview() {
	const { currentUser, hasMounted, logout } = useCurrentUser();
	const orders = useOrders();

	if (!hasMounted) {
		return <p className="text-muted-foreground">Loading your account…</p>;
	}

	if (!currentUser) {
		return (
			<div>
				<p>You are not logged in.</p>
				<Button asChild className="mt-4 h-11 px-5">
					<Link href="/login">Log in</Link>
				</Button>
			</div>
		);
	}

	return (
		<div className="max-w-2xl">
			<div className="flex flex-wrap items-center justify-between gap-4">
				<p>
					<span className="block font-semibold">{currentUser.name}</span>
					<span className="text-muted-foreground">{currentUser.email}</span>
				</p>
				<Button variant="outline" onClick={logout} className="h-11 px-5">
					Log out
				</Button>
			</div>
			<h2 className="mt-10 mb-4 text-xl font-bold">Orders in this browser</h2>
			{orders.length === 0 ? (
				<p className="text-muted-foreground">You have not ordered yet.</p>
			) : (
				<ul className="grid gap-4">
					{orders.map((order) => (
						<li key={order.orderNumber}>
							<OrderCard order={order} />
						</li>
					))}
				</ul>
			)}
		</div>
	);
}
