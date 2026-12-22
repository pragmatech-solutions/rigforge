export type JsonSchema = Record<string, unknown>;

export type AgentTool = {
	name: string;
	title: string;
	description: string;
	inputSchema: JsonSchema;
	/** True when the tool only reads and never changes the cart or build. */
	isReadOnly: boolean;
	execute: (input: unknown) => Promise<object>;
};

type ToolAnnotations = { readOnlyHint: boolean };

type RegisterOptions = { signal: AbortSignal };

/** `document.modelContext`, as Chrome ships it. */
export type ModelContext = {
	registerTool?: (
		tool: Omit<AgentTool, 'isReadOnly'> & { annotations: ToolAnnotations },
		options: RegisterOptions,
	) => Promise<void> | void;
	waitForToolsUntil?: (promise: Promise<unknown>) => void;
};

/** `window.toolManager`, which replaces it in the December 2026 draft. */
export type ToolManager = {
	registerTool: (
		tool: {
			name: string;
			naturalLanguageProperties: {
				title: string;
				description: string;
				inputSchema: JsonSchema;
				outputSchema: JsonSchema;
				annotations: ToolAnnotations;
			};
			execute: AgentTool['execute'];
		},
		options: RegisterOptions,
	) => Promise<void>;
	waitForToolsUntil?: (promise: Promise<unknown>) => void;
};

declare global {
	interface Window {
		toolManager?: ToolManager;
	}

	interface Document {
		modelContext?: ModelContext;
	}
}
