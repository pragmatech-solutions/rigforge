import type { Metadata } from 'next';
import { Suspense, type ReactNode } from 'react';
import '@fontsource-variable/archivo/wdth.css';
import { applySavedThemeScript } from '@/common/components/theme-toggle';
import { SiteFooter } from '@/common/components/site-footer';
import { SiteHeader } from '@/common/components/site-header';
import { WhatsappBubble } from '@/common/components/whatsapp-bubble';
import { STORE_NAME, STORE_TAGLINE } from '@/common/constants/store';
import './globals.css';

export const metadata: Metadata = {
	title: {
		default: `${STORE_NAME}: ${STORE_TAGLINE}`,
		template: `%s | ${STORE_NAME}`,
	},
	description: 'A demonstration PC and gaming store. Orders are not real.',
	robots: { index: false, follow: false },
};

export default function RootLayout({ children }: { children: ReactNode }) {
	return (
		<html lang="en" suppressHydrationWarning>
			<head>
				<script dangerouslySetInnerHTML={{ __html: applySavedThemeScript }} />
			</head>
			<body className="flex min-h-screen flex-col antialiased">
				<a
					href="#content"
					className="sr-only focus:not-sr-only focus:fixed focus:z-50 focus:bg-background focus:p-3"
				>
					Skip to content
				</a>
				<Suspense>
					<SiteHeader />
				</Suspense>
				<main id="content" className="flex-1">
					{children}
				</main>
				<SiteFooter />
				<WhatsappBubble />
			</body>
		</html>
	);
}
