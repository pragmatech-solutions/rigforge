'use client';

import { useState, type FormEvent } from 'react';
import { OptionSelect } from '@/common/components/option-select';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

const ratingChoices = [5, 4, 3, 2, 1].map((rating) => ({
	id: String(rating),
	label: `${rating} out of 5`,
}));

type ReviewFormProps = { onSubmit: (rating: number, comment: string) => void };

export function ReviewForm({ onSubmit }: ReviewFormProps) {
	const [rating, setRating] = useState('5');
	const [comment, setComment] = useState('');

	function handleSubmit(event: FormEvent) {
		event.preventDefault();
		onSubmit(Number(rating), comment.trim());
		setComment('');
	}

	return (
		<form onSubmit={handleSubmit} className="mt-4 grid max-w-xl gap-4">
			<OptionSelect
				label="Rating"
				value={rating}
				choices={ratingChoices}
				onChange={setRating}
			/>
			<div>
				<Label htmlFor="review-comment" className="mb-1.5 font-semibold">
					Your review
				</Label>
				<Input
					id="review-comment"
					value={comment}
					onChange={(event) => setComment(event.target.value)}
					required
					maxLength={300}
					className="h-11"
				/>
			</div>
			<Button type="submit" className="h-11 justify-self-start px-5">
				Post review
			</Button>
		</form>
	);
}
