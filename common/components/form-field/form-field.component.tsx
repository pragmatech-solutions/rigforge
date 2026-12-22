import type { ComponentProps } from 'react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

type FormFieldProps = ComponentProps<typeof Input> & {
	label: string;
	name: string;
	hint?: string;
};

export function FormField({
	label,
	name,
	hint,
	...inputProps
}: FormFieldProps) {
	return (
		<div>
			<Label htmlFor={name} className="mb-1.5 font-semibold">
				{label}
			</Label>
			<Input
				id={name}
				name={name}
				required
				aria-describedby={hint ? `${name}-hint` : undefined}
				className="h-11"
				{...inputProps}
			/>
			{hint ? (
				<p id={`${name}-hint`} className="mt-1.5 text-sm text-muted-foreground">
					{hint}
				</p>
			) : null}
		</div>
	);
}
