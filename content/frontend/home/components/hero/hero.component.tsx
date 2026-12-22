import Link from 'next/link';
import { Check } from 'lucide-react';
import { ProductImage } from '@/common/components/product-image';
import { Button } from '@/components/ui/button';

const checkedFacts = [
	'Socket matches the processor',
	'Memory suits the motherboard',
	'Graphics card fits the case',
	'Power supply has 30% to spare',
];

export function Hero() {
	return (
		<section className="border-b bg-accent">
			<div className="page-width grid items-center gap-10 py-12 lg:grid-cols-2 lg:py-20">
				<div>
					<h1 className="heading text-4xl text-balance sm:text-5xl lg:text-6xl">
						Pick the parts. We check they fit.
					</h1>
					<p className="mt-5 max-w-md text-lg text-muted-foreground">
						Build a PC part by part, or choose one that is ready to go.
						Delivered anywhere in Pakistan.
					</p>
					<div className="mt-8 flex flex-wrap gap-3">
						<Button asChild className="h-12 px-6 text-base">
							<Link href="/pc-builder">Build your PC</Link>
						</Button>
						<Button asChild variant="outline" className="h-12 px-6 text-base">
							<Link href="/prebuilts">See prebuilt PCs</Link>
						</Button>
					</div>
				</div>
				<div className="relative">
					<ProductImage
						category="prebuilts"
						isPriority
						sizes="(min-width: 1024px) 50vw, 100vw"
						className="rounded-2xl"
					/>
					<ul className="mt-3 grid gap-x-4 gap-y-2 rounded-xl border bg-background p-4 text-sm font-medium sm:absolute sm:right-4 sm:bottom-4 sm:mt-0 sm:w-64">
						{checkedFacts.map((fact) => (
							<li key={fact} className="flex gap-2">
								<Check className="mt-0.5 size-4 shrink-0 text-primary" />
								{fact}
							</li>
						))}
					</ul>
				</div>
			</div>
		</section>
	);
}
