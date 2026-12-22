import type { AgentTool } from '../agent-tool.type';
import { builderTools } from './builder-tools.function';
import { cartTools } from './cart-tools.function';
import { catalogueTools } from './catalogue-tools.function';
import { createNavigationTools } from './navigation-tools.function';

export function createTools(openPath: (path: string) => void): AgentTool[] {
	return [
		...catalogueTools,
		...builderTools,
		...cartTools,
		...createNavigationTools(openPath),
	];
}
