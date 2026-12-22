'use client';

import { useState } from 'react';
import { SlidersHorizontal } from 'lucide-react';
import type { ListProductsInput } from '@/catalogue/backend/list-products';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { useProductFilters } from '../../product-filters.hook';
import { CheckboxGroup } from './components/checkbox-group';
import { PriceFilter } from './components/price-filter';
import { SortSelect } from './components/sort-select';

type FilterPanelProps = {
	input: ListProductsInput;
	availableBrands: string[];
	availableCategories: { slug: string; label: string }[];
	highestPrice: number;
	total: number;
};

export function FilterPanel({
	input,
	availableBrands,
	availableCategories,
	highestPrice,
	total,
}: FilterPanelProps) {
	const [isOpen, setIsOpen] = useState(false);
	const { setFilter, toggleInList, resetFilters } = useProductFilters();

	return (
		<aside aria-label="Filters">
			<Button
				variant="outline"
				aria-expanded={isOpen}
				onClick={() => setIsOpen(!isOpen)}
				className="h-11 w-full lg:hidden"
			>
				<SlidersHorizontal /> Sort and filter
			</Button>
			<div
				className={cn('space-y-6 pt-5 lg:block lg:pt-0', !isOpen && 'hidden')}
			>
				<SortSelect
					value={input.sort}
					onChange={(sort) => setFilter('sort', sort)}
				/>
				<CheckboxGroup
					title="Category"
					choices={availableCategories.map(({ slug, label }) => ({
						value: slug,
						label,
					}))}
					selectedValues={input.categories}
					onToggle={(value) =>
						toggleInList('categories', input.categories, value)
					}
				/>
				<CheckboxGroup
					title="Brand"
					choices={availableBrands.map((brand) => ({
						value: brand,
						label: brand,
					}))}
					selectedValues={input.brands}
					onToggle={(value) => toggleInList('brands', input.brands, value)}
				/>
				<PriceFilter
					key={input.maxPrice ?? 'any'}
					highestPrice={highestPrice}
					maxPrice={input.maxPrice}
					onChange={(value) => setFilter('maxPrice', value)}
				/>
				<CheckboxGroup
					title="Availability"
					choices={[{ value: '1', label: 'In stock only' }]}
					selectedValues={input.inStock ? ['1'] : []}
					onToggle={() => setFilter('inStock', input.inStock ? null : '1')}
				/>
				<div className="flex items-center justify-between border-t pt-4 text-sm">
					<span role="status">{total} products</span>
					<Button variant="ghost" onClick={resetFilters}>
						Reset filters
					</Button>
				</div>
			</div>
		</aside>
	);
}
