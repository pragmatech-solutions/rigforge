import { WHATSAPP_NUMBER } from '@/common/constants/store';

/** Without a configured number WhatsApp lets the visitor pick a contact. */
export function createWhatsappLink(message: string) {
	return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
