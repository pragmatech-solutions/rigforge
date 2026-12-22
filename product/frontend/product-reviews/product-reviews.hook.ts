'use client';

import { useCurrentUser } from '@/auth/frontend/session';
import {
	createBrowserStore,
	useBrowserStore,
} from '@/common/utils/browser-store';

type Review = { id: string; rating: number; comment: string; author: string };

const reviewStore = createBrowserStore<Record<string, Review[]>>(
	'rigforge.reviews',
	{},
);

export function useProductReviews(slug: string) {
	const { currentUser } = useCurrentUser();
	const reviews = useBrowserStore(reviewStore)[slug] ?? [];
	const averageRating =
		reviews.reduce((total, review) => total + review.rating, 0) /
		Math.max(1, reviews.length);

	function addReview(rating: number, comment: string) {
		if (!currentUser) {
			return;
		}

		const review = {
			id: String(Date.now()),
			rating,
			comment,
			author: currentUser.name,
		};
		reviewStore.setValue({
			...reviewStore.getValue(),
			[slug]: [review, ...reviews],
		});
	}

	return { reviews, averageRating, currentUser, addReview };
}
