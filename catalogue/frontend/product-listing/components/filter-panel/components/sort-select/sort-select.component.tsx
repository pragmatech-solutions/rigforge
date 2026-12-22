'use client';

import { sortOptions } from '@/catalogue/backend/list-products/list-products.input-schema';
import { OptionSelect } from '@/common/components/option-select';

type SortSelectProps = { value: string; onChange: (value: string) => void };

export function SortSelect({ value, onChange }: SortSelectProps) {
	return (
		<OptionSelect
			label="Sort by"
			value={value}
			choices={sortOptions.map((option) => ({
				id: option.value,
				label: option.label,
			}))}
			onChange={onChange}
		/>
	);
}
