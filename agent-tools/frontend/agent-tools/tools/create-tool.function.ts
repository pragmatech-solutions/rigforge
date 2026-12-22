import { z } from 'zod';
import type { AgentTool } from '../agent-tool.type';

type ToolDefinition<Schema extends z.ZodType> = Omit<
	AgentTool,
	'inputSchema' | 'execute'
> & {
	input: Schema;
	run: (input: z.output<Schema>) => Promise<object> | object;
};

/** Checks the input and returns problems as text the agent can act on. */
export function createTool<Schema extends z.ZodType>({
	input,
	run,
	...tool
}: ToolDefinition<Schema>): AgentTool {
	return {
		...tool,
		inputSchema: z.toJSONSchema(input, { io: 'input' }),
		async execute(rawInput) {
			const parsedInput = input.safeParse(rawInput ?? {});

			if (!parsedInput.success) {
				return { error: z.prettifyError(parsedInput.error) };
			}

			try {
				return await run(parsedInput.data);
			} catch (error: unknown) {
				return {
					error:
						error instanceof Error ? error.message : 'Something went wrong',
				};
			}
		},
	};
}
