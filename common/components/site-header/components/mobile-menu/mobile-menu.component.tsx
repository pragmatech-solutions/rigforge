'use client';

import Link from 'next/link';
import { Menu } from 'lucide-react';
import {
	helpNavigation,
	primaryNavigation,
} from '@/common/constants/navigation';
import { Button } from '@/components/ui/button';
import {
	Sheet,
	SheetClose,
	SheetContent,
	SheetDescription,
	SheetTitle,
	SheetTrigger,
} from '@/components/ui/sheet';
import { SearchForm } from '../search-form';
import { useMobileMenu } from './mobile-menu.hook';

export function MobileMenu() {
	const { isOpen, setIsOpen } = useMobileMenu();

	return (
		<Sheet open={isOpen} onOpenChange={setIsOpen}>
			<SheetTrigger asChild>
				<Button
					variant="ghost"
					aria-label="Open menu"
					className="-ml-2 size-11 lg:hidden"
				>
					<Menu className="size-6" />
				</Button>
			</SheetTrigger>
			<SheetContent side="left" className="overflow-y-auto p-5">
				<SheetTitle>Menu</SheetTitle>
				<SheetDescription className="sr-only">
					Search and site links
				</SheetDescription>
				<SearchForm className="mt-6 mb-4 md:hidden" />
				{[primaryNavigation, helpNavigation].map((links, index) => (
					<ul key={index} className="border-t py-3">
						{links.map((link) => (
							<li key={link.href}>
								<SheetClose asChild>
									<Link href={link.href} className="block py-2.5 font-medium">
										{link.label}
									</Link>
								</SheetClose>
							</li>
						))}
					</ul>
				))}
			</SheetContent>
		</Sheet>
	);
}
