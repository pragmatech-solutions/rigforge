import type { Metadata } from 'next';
import { PageHeading } from '@/common/components/page-heading';
import { STORE_HOURS, STORE_LOCATION } from '@/common/constants/store';
import { ContactForm } from '@/content/frontend/contact-form';

export const metadata: Metadata = { title: 'Contact' };

export default function ContactPage() {
	return (
		<div className="page-width py-10">
			<PageHeading
				title="Contact"
				description={`${STORE_LOCATION}. ${STORE_HOURS}.`}
			/>
			<ContactForm />
		</div>
	);
}
