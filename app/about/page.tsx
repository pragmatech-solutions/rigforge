import type { Metadata } from 'next';
import { PageHeading } from '@/common/components/page-heading';
import { STORE_NAME } from '@/common/constants/store';

export const metadata: Metadata = { title: 'About' };

export default function AboutPage() {
	return (
		<div className="page-width py-10">
			<PageHeading title={`About ${STORE_NAME}`} />
			<div className="max-w-prose space-y-4">
				<p>
					{STORE_NAME} is a demonstration of an online PC store: a searchable
					catalogue, configurable prebuilt PCs, a builder that checks whether
					parts fit, and a complete checkout.
				</p>
				<p>
					It is not a trading business. Products and prices are samples, and no
					order placed here is charged or shipped.
				</p>
				<p>Designed and built by PragmaTech Solutions.</p>
			</div>
		</div>
	);
}
