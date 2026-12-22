import type { Metadata } from 'next';
import { createPageMetadata } from '@/common/utils/create-page-metadata.function';
import { PageHeading } from '@/common/components/page-heading';
import { STORE_HOURS, STORE_LOCATION } from '@/common/constants/store';
import { ContactForm } from '@/content/frontend/contact-form';

export const metadata: Metadata = createPageMetadata({
	title: 'Contact & WhatsApp Support',
	description:
		'Ask about a build, a part or an order. Send your question to RigForge on WhatsApp.',
	path: '/contact',
});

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
