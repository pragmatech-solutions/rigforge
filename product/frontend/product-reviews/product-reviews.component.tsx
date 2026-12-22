'use client';

import Link from 'next/link';
import { Star } from 'lucide-react';
import { cn } from '@/lib/utils';
import { ReviewForm } from './components/review-form';
import { useProductReviews } from './product-reviews.hook';

export function ProductReviews({ slug }: { slug: string }) {
	const { reviews, averageRating, currentUser, addReview } =
		useProductReviews(slug);

	return (
		<section aria-labelledby="reviews-title" className="mt-16">
			<h2 id="reviews-title" className="heading text-2xl">
				Reviews
			</h2>
			<p className="mt-1 text-muted-foreground">
				{reviews.length > 0
					? `${averageRating.toFixed(1)} out of 5, from ${reviews.length} on this device`
					: 'No reviews yet.'}
			</p>
			<ul className="mt-4 divide-y">
				{reviews.map((review) => (
					<li key={review.id} className="py-4">
						<span
							role="img"
							aria-label={`${review.rating} out of 5`}
							className="flex"
						>
							{[1, 2, 3, 4, 5].map((starNumber) => (
								<Star
									key={starNumber}
									className={cn(
										'size-4 text-copper',
										starNumber <= review.rating && 'fill-copper',
									)}
								/>
							))}
						</span>
						<p className="mt-1 break-words">{review.comment}</p>
						<p className="text-sm text-muted-foreground">{review.author}</p>
					</li>
				))}
			</ul>
			{currentUser ? (
				<ReviewForm onSubmit={addReview} />
			) : (
				<p className="mt-4">
					<Link href="/login" className="font-semibold text-primary underline">
						Log in
					</Link>{' '}
					to write a review.
				</p>
			)}
		</section>
	);
}
