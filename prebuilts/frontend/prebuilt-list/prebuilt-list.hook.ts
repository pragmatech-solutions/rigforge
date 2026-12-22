'use client';

import { useState } from 'react';
import { getTotalPages } from '@/common/components/pagination';
import type { Product } from '@/common/types/product.type';

const ALL_SERIES = 'All series';
const PAGE_SIZE = 6;

export function usePrebuiltList(prebuilts: Product[]) {
	const [activeSeries, setActiveSeries] = useState(ALL_SERIES);
	const [page, setPage] = useState(1);
	const matchingPrebuilts = prebuilts.filter(
		({ series }) => activeSeries === ALL_SERIES || series === activeSeries,
	);

	function selectSeries(series: string) {
		setActiveSeries(series);
		setPage(1);
	}

	return {
		seriesNames: [
			ALL_SERIES,
			...new Set(prebuilts.flatMap(({ series }) => series ?? [])),
		],
		activeSeries,
		selectSeries,
		visiblePrebuilts: matchingPrebuilts.slice(
			(page - 1) * PAGE_SIZE,
			page * PAGE_SIZE,
		),
		page,
		setPage,
		total: matchingPrebuilts.length,
		totalPages: getTotalPages(matchingPrebuilts.length, PAGE_SIZE),
		pageSize: PAGE_SIZE,
	};
}
