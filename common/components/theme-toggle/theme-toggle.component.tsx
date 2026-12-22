'use client';

import { Moon, Sun } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useThemeToggle } from './theme-toggle.hook';

export function ThemeToggle() {
	const { isDark, toggleTheme } = useThemeToggle();

	return (
		<Button
			variant="ghost"
			aria-label="Dark mode"
			aria-pressed={isDark}
			onClick={toggleTheme}
			className="size-11"
		>
			<Moon className="size-5 dark:hidden" />
			<Sun className="hidden size-5 dark:block" />
		</Button>
	);
}
