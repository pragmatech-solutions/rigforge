import Link from 'next/link';
import { AccountLink } from '@/auth/frontend/account-link';
import { CartDrawer } from '@/cart/frontend/cart-drawer';
import { primaryNavigation } from '@/common/constants/navigation';
import { STORE_NAME } from '@/common/constants/store';
import { ThemeToggle } from '@/common/components/theme-toggle';
import { MobileMenu } from './components/mobile-menu';
import { SearchForm } from './components/search-form';

export function SiteHeader() {
	return (
		<header className="sticky top-0 z-40 border-b bg-background">
			<p className="bg-ink px-4 py-1.5 text-center text-xs text-[#DCE8E2]">
				Demo store. Prices are samples and orders are not real.
			</p>
			<div className="page-width flex h-16 items-center gap-2 sm:gap-4">
				<MobileMenu />
				<Link href="/" className="heading text-xl text-primary sm:text-2xl">
					{STORE_NAME}
				</Link>
				<SearchForm className="mx-auto hidden w-full max-w-md md:flex" />
				<div className="ml-auto flex items-center gap-1 md:ml-0">
					<ThemeToggle />
					<AccountLink />
					<CartDrawer />
				</div>
			</div>
			<nav aria-label="Main" className="page-width hidden pb-1 lg:block">
				<ul className="-mx-3 flex">
					{primaryNavigation.map((link) => (
						<li key={link.href}>
							<Link
								href={link.href}
								className="block rounded-lg px-3 py-2 text-sm font-medium hover:bg-muted hover:text-primary"
							>
								{link.label}
							</Link>
						</li>
					))}
				</ul>
			</nav>
		</header>
	);
}
