'use client';

import { useAgentTools } from './agent-tools.hook';

/** Offers the store's actions to AI agents in the browser through WebMCP. */
export function AgentTools() {
	useAgentTools();

	return null;
}
