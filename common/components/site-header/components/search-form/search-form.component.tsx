import Form from 'next/form';
import { Search } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';

export function SearchForm({ className }: { className?: string }) {
	return (
		<Form action="/search" role="search" className={cn('flex', className)}>
			<Input
				type="search"
				name="search"
				aria-label="Search products"
				placeholder="Search parts, PCs and gear"
				required
				className="h-10 rounded-r-none"
			/>
			<Button
				type="submit"
				aria-label="Search"
				className="h-10 w-11 rounded-l-none"
			>
				<Search />
			</Button>
		</Form>
	);
}
