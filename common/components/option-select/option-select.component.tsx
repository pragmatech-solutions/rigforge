'use client';

import { useId } from 'react';
import { formatPrice } from '@/common/utils/format-price.function';
import { Label } from '@/components/ui/label';
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from '@/components/ui/select';

type OptionSelectProps = {
	label: string;
	value: string;
	choices: readonly { id: string; label: string; priceDifference?: number }[];
	onChange: (value: string) => void;
};

export function OptionSelect({
	label,
	value,
	choices,
	onChange,
}: OptionSelectProps) {
	const fieldId = useId();

	return (
		<div>
			<Label htmlFor={fieldId} className="mb-1.5 font-semibold">
				{label}
			</Label>
			<Select value={value} onValueChange={onChange}>
				<SelectTrigger
					id={fieldId}
					className="h-11! w-full rounded-lg border border-input bg-background px-3 text-left text-sm"
				>
					<SelectValue />
				</SelectTrigger>
				<SelectContent position="popper">
					{choices.map((choice) => (
						<SelectItem key={choice.id} value={choice.id} className="min-h-9">
							{choice.label}
							{choice.priceDifference
								? ` (+${formatPrice(choice.priceDifference)})`
								: ''}
						</SelectItem>
					))}
				</SelectContent>
			</Select>
		</div>
	);
}
