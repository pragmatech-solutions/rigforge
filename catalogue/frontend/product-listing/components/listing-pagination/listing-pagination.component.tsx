'use client';

import { Pagination } from '@/common/components/pagination';
import { useProductFilters } from '../../product-filters.hook';

type ListingPaginationProps = {
	page: number;
	totalPages: number;
	total: number;
	limit: number;
};

export function ListingPagination(props: ListingPaginationProps) {
	const { goToPage } = useProductFilters();

	return <Pagination {...props} itemLabel="products" onPageChange={goToPage} />;
}
