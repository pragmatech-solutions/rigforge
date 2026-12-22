import {
	DELIVERY_CHARGE,
	FREE_DELIVERY_THRESHOLD,
} from '@/common/constants/store';

export function calculateDelivery(subtotal: number) {
	return subtotal >= FREE_DELIVERY_THRESHOLD ? 0 : DELIVERY_CHARGE;
}
