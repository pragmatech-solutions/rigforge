import Link from 'next/link';
import {
	helpNavigation,
	primaryNavigation,
} from '@/common/constants/navigation';
import {
	STORE_HOURS,
	STORE_LOCATION,
	STORE_NAME,
	STORE_TAGLINE,
} from '@/common/constants/store';
import { createWhatsappLink } from '@/common/utils/whatsapp.function';

export function SiteFooter() {
	return (
		<footer className="mt-20 bg-ink text-[#DCE8E2]">
			<div className="page-width grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-4">
				<div>
					<p className="heading text-xl text-white">{STORE_NAME}</p>
					<p className="mt-2 text-sm">{STORE_TAGLINE}</p>
				</div>
				{[
					{ title: 'Shop', links: primaryNavigation },
					{ title: 'Help', links: helpNavigation },
				].map((group) => (
					<nav key={group.title} aria-label={group.title}>
						<p className="font-semibold text-white">{group.title}</p>
						<ul className="mt-2 text-sm">
							{group.links.map((link) => (
								<li key={link.href}>
									<Link
										href={link.href}
										className="inline-block py-1.5 hover:text-white hover:underline"
									>
										{link.label}
									</Link>
								</li>
							))}
						</ul>
					</nav>
				))}
				<div className="text-sm">
					<p className="font-semibold text-white">Visit or message</p>
					<p className="mt-3">{STORE_LOCATION}</p>
					<p className="mt-1">{STORE_HOURS}</p>
					<a
						href={createWhatsappLink('Hi! I have a question about your store.')}
						target="_blank"
						rel="noreferrer"
						className="mt-3 inline-block font-semibold text-white underline underline-offset-4"
					>
						Chat on WhatsApp
					</a>
				</div>
			</div>
			<p className="page-width border-t border-white/15 py-5 text-xs">
				This is a demonstration site. Product names belong to their owners and
				all prices are made up. Photos from Pexels show the type of product, not
				the exact model.
			</p>
		</footer>
	);
}
