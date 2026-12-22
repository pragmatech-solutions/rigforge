import type { Metadata, Viewport } from 'next';
import { Suspense, type ReactNode } from 'react';
import '@fontsource-variable/archivo/wdth.css';
import { applySavedThemeScript } from '@/common/components/theme-toggle';
import { AgentTools } from '@/agent-tools/frontend/agent-tools';
import { SiteFooter } from '@/common/components/site-footer';
import { SiteHeader } from '@/common/components/site-header';
import { WhatsappBubble } from '@/common/components/whatsapp-bubble';
import {
	IS_SEARCH_INDEXING_ALLOWED,
	SITE_URL,
	STORE_NAME,
	STORE_TAGLINE,
	WEBMCP_ORIGIN_TRIAL_TOKEN,
} from '@/common/constants/store';
import './globals.css';

export const metadata: Metadata = {
	metadataBase: new URL(SITE_URL),
	title: {
		default: `${STORE_NAME}: ${STORE_TAGLINE}`,
		template: `%s | ${STORE_NAME}`,
	},
	description: 'Custom gaming PCs, PC parts and gaming gear in Pakistan.',
	applicationName: STORE_NAME,
	formatDetection: { telephone: false },
	robots: {
		index: IS_SEARCH_INDEXING_ALLOWED,
		follow: IS_SEARCH_INDEXING_ALLOWED,
	},
};

export const viewport: Viewport = {
	themeColor: [
		{ media: '(prefers-color-scheme: light)', color: '#ffffff' },
		{ media: '(prefers-color-scheme: dark)', color: '#0e1613' },
	],
};

export default function RootLayout({ children }: { children: ReactNode }) {
	return (
		<html lang="en" suppressHydrationWarning>
			<head>
				<script dangerouslySetInnerHTML={{ __html: applySavedThemeScript }} />
				{WEBMCP_ORIGIN_TRIAL_TOKEN ? (
					<meta httpEquiv="origin-trial" content={WEBMCP_ORIGIN_TRIAL_TOKEN} />
				) : null}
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
				<AgentTools />
			</body>
		</html>
	);
}
