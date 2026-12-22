'use client';

import * as React from 'react';
import { XIcon } from 'lucide-react';
import { Dialog as SheetPrimitive } from 'radix-ui';

import { cn } from '@/lib/utils';

const Sheet = SheetPrimitive.Root;
const SheetTrigger = SheetPrimitive.Trigger;
const SheetClose = SheetPrimitive.Close;

function SheetContent({
	className,
	children,
	side = 'right',
	...props
}: React.ComponentProps<typeof SheetPrimitive.Content> & {
	side?: 'left' | 'right';
}) {
	return (
		<SheetPrimitive.Portal>
			<SheetPrimitive.Overlay className="fixed inset-0 z-50 bg-black/40 data-open:animate-in data-open:fade-in-0 data-closed:animate-out data-closed:fade-out-0" />
			<SheetPrimitive.Content
				data-slot="sheet-content"
				className={cn(
					'fixed inset-y-0 z-50 flex w-[min(26rem,90vw)] flex-col bg-background shadow-xl duration-200 outline-none data-open:animate-in data-closed:animate-out motion-reduce:animate-none',
					side === 'right'
						? 'right-0 data-open:slide-in-from-right data-closed:slide-out-to-right'
						: 'left-0 data-open:slide-in-from-left data-closed:slide-out-to-left',
					className,
				)}
				{...props}
			>
				{children}
				<SheetPrimitive.Close className="absolute top-3 right-3 flex size-10 items-center justify-center rounded-lg hover:bg-muted focus-visible:ring-3 focus-visible:ring-ring/50">
					<XIcon className="size-5" />
					<span className="sr-only">Close</span>
				</SheetPrimitive.Close>
			</SheetPrimitive.Content>
		</SheetPrimitive.Portal>
	);
}

function SheetTitle({
	className,
	...props
}: React.ComponentProps<typeof SheetPrimitive.Title>) {
	return (
		<SheetPrimitive.Title
			className={cn('text-lg font-semibold', className)}
			{...props}
		/>
	);
}

const SheetDescription = SheetPrimitive.Description;

export {
	Sheet,
	SheetTrigger,
	SheetClose,
	SheetContent,
	SheetTitle,
	SheetDescription,
};
