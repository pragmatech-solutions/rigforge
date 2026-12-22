'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { findToolRegistry } from './tool-registry.function';

export function useAgentTools() {
	const router = useRouter();

	useEffect(() => {
		const registry = findToolRegistry();

		if (!registry) {
			return;
		}

		const controller = new AbortController();

		// Loaded only when the browser supports WebMCP, so other visitors skip it.
		const registration = import('./tools').then(async ({ createTools }) => {
			if (controller.signal.aborted) {
				return;
			}

			const tools = createTools((path) => router.push(path));
			await Promise.all(
				tools.map((tool) => registry.register(tool, controller.signal)),
			);
		});

		registry.waitUntil(registration);
		registration.catch((error: unknown) => {
			if (!controller.signal.aborted) {
				console.warn('WebMCP tools could not be registered', error);
			}
		});

		return () => controller.abort();
	}, [router]);
}
