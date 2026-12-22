import Link from 'next/link';
import { PageHeading } from '@/common/components/page-heading';

export default function NotFound() {
	return (
		<div className="page-width py-16">
			<PageHeading
				title="We can’t find that page"
				description="It may have moved, or the product is no longer listed."
			/>
			<Link href="/shop" className="font-semibold text-primary underline">
				Browse the shop
			</Link>
		</div>
	);
}
