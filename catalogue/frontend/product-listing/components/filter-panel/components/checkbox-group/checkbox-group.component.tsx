'use client';

import { startTransition, useOptimistic } from 'react';

type CheckboxGroupProps = {
	title: string;
	choices: { value: string; label: string }[];
	selectedValues: string[];
	onToggle: (value: string) => void;
};

export function CheckboxGroup({
	title,
	choices,
	selectedValues,
	onToggle,
}: CheckboxGroupProps) {
	// Shows the tick at once, while the filtered page is still loading.
	const [shownValues, setShownValues] = useOptimistic(selectedValues);

	function handleToggle(value: string) {
		startTransition(() => {
			setShownValues(
				shownValues.includes(value)
					? shownValues.filter((shownValue) => shownValue !== value)
					: [...shownValues, value],
			);
			onToggle(value);
		});
	}

	if (choices.length === 0) {
		return null;
	}

	return (
		<fieldset>
			<legend className="mb-1 font-semibold">{title}</legend>
			{choices.map((choice) => (
				<label
					key={choice.value}
					className="flex min-h-9 cursor-pointer items-center gap-2.5 text-sm hover:text-primary"
				>
					<input
						type="checkbox"
						checked={shownValues.includes(choice.value)}
						onChange={() => handleToggle(choice.value)}
						className="size-4 accent-primary"
					/>
					{choice.label}
				</label>
			))}
		</fieldset>
	);
}
