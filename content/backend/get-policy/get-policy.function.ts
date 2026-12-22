import {
	DELIVERY_CHARGE,
	FREE_DELIVERY_THRESHOLD,
} from '@/common/constants/store';
import { formatPrice } from '@/common/utils/format-price.function';

const policies = {
	warranty: {
		title: 'Warranty',
		paragraphs: [
			'Parts carry the manufacturer’s warranty. Prebuilt PCs also include one year of cover for assembly faults.',
			'To make a claim, message us with your order number and a photo or video of the problem.',
			'Physical damage, liquid damage and overclocking faults are not covered.',
		],
	},
	shipping: {
		title: 'Shipping',
		paragraphs: [
			`Delivery is ${formatPrice(DELIVERY_CHARGE)} anywhere in Pakistan, and free on orders of ${formatPrice(FREE_DELIVERY_THRESHOLD)} or more.`,
			'Parts leave within one working day. Built PCs need two to four working days for assembly and testing.',
			'Check the parcel before you sign for it, and record a video while unpacking a PC.',
		],
	},
	returns: {
		title: 'Returns',
		paragraphs: [
			'Unopened items can be returned within seven days of delivery.',
			'Opened items can be returned only when they are faulty or not what you ordered.',
			'Refunds go back the way you paid, once we have checked the item.',
		],
	},
};

type PolicySlug = keyof typeof policies;

export const policySlugs = Object.keys(policies) as PolicySlug[];

export function getPolicy(slug: string) {
	return policySlugs.includes(slug as PolicySlug)
		? policies[slug as PolicySlug]
		: undefined;
}
