import { formatPrice } from '@/common/utils/format-price.function';
import {
	DELIVERY_CHARGE,
	FREE_DELIVERY_THRESHOLD,
} from '@/common/constants/store';

const questions = [
	{
		question: 'How does the PC builder know what fits?',
		answer:
			'It compares socket, memory type, board size, card length, cooling and power for each part you choose, and tells you why something does not fit.',
	},
	{
		question: 'Can I change the parts in a prebuilt PC?',
		answer:
			'You can change memory and storage on the product page. For anything else, start from the PC builder or message us.',
	},
	{
		question: 'What does delivery cost?',
		answer: `${formatPrice(DELIVERY_CHARGE)} anywhere in Pakistan, and free on orders of ${formatPrice(FREE_DELIVERY_THRESHOLD)} or more.`,
	},
	{
		question: 'Is this a real store?',
		answer:
			'No. It is a working demonstration: you can use every feature, but orders are not charged or shipped.',
	},
];

export function FrequentQuestions() {
	return (
		<section className="page-width mt-20 grid gap-6 lg:grid-cols-[1fr_2fr]">
			<h2 className="heading text-2xl sm:text-3xl">Common questions</h2>
			<div className="divide-y border-y">
				{questions.map(({ question, answer }) => (
					<details key={question} className="group">
						<summary className="flex cursor-pointer list-none justify-between gap-4 py-4 font-semibold hover:text-primary [&::-webkit-details-marker]:hidden">
							{question}
							<span
								aria-hidden="true"
								className="text-xl leading-none transition-transform group-open:rotate-45"
							>
								+
							</span>
						</summary>
						<p className="max-w-prose pb-5 text-muted-foreground">{answer}</p>
					</details>
				))}
			</div>
		</section>
	);
}
