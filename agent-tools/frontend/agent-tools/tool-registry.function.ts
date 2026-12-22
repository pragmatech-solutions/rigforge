import type { AgentTool, ModelContext, ToolManager } from './agent-tool.type';

type ToolRegistry = {
	register: (tool: AgentTool, signal: AbortSignal) => Promise<void> | void;
	waitUntil: (promise: Promise<unknown>) => void;
};

function adaptToolManager(toolManager: ToolManager): ToolRegistry {
	return {
		register: ({ name, execute, isReadOnly, ...description }, signal) =>
			toolManager.registerTool(
				{
					name,
					naturalLanguageProperties: {
						...description,
						outputSchema: { type: 'object' },
						annotations: { readOnlyHint: isReadOnly },
					},
					execute,
				},
				{ signal },
			),
		waitUntil: (promise) => toolManager.waitForToolsUntil?.(promise),
	};
}

function adaptModelContext(modelContext: ModelContext): ToolRegistry {
	return {
		register: ({ isReadOnly, ...tool }, signal) =>
			modelContext.registerTool?.(
				{ ...tool, annotations: { readOnlyHint: isReadOnly } },
				{ signal },
			),
		waitUntil: (promise) => modelContext.waitForToolsUntil?.(promise),
	};
}

/**
 * WebMCP is still a draft and moved from `document.modelContext` to
 * `window.toolManager`. Returns null in browsers that have neither.
 */
export function findToolRegistry(): ToolRegistry | null {
	if (window.toolManager) {
		return adaptToolManager(window.toolManager);
	}

	return document.modelContext?.registerTool
		? adaptModelContext(document.modelContext)
		: null;
}
