import type { Metadata } from 'next';
import { STORE_NAME } from '@/common/constants/store';

type PageMetadataInput = {
	title: string;
	description: string;
	/** Path without filters, so filtered pages all point to one address. */
	path: string;
	/** A photo for link previews. Without one, the store image is used. */
	imagePath?: string;
	/** Private or endless pages, such as checkout and search. */
	isHiddenFromSearch?: boolean;
};

const DEFAULT_IMAGE = '/link-preview.jpg';

export function createPageMetadata({
	title,
	description,
	path,
	imagePath = DEFAULT_IMAGE,
	isHiddenFromSearch = false,
}: PageMetadataInput): Metadata {
	const fullTitle = `${title} | ${STORE_NAME}`;

	return {
		title: { absolute: fullTitle },
		description,
		alternates: { canonical: path },
		openGraph: {
			type: 'website',
			siteName: STORE_NAME,
			locale: 'en_PK',
			title: fullTitle,
			description,
			url: path,
			images: [{ url: imagePath, alt: title }],
		},
		twitter: {
			card: 'summary_large_image',
			title: fullTitle,
			description,
			images: [imagePath],
		},
		...(isHiddenFromSearch ? { robots: { index: false, follow: false } } : {}),
	};
}
