import { MessageCircle } from 'lucide-react';
import { createWhatsappLink } from '@/common/utils/whatsapp.function';

export function WhatsappBubble() {
	return (
		<a
			href={createWhatsappLink('Hi! I need help choosing a PC.')}
			target="_blank"
			rel="noreferrer"
			aria-label="Chat on WhatsApp"
			className="fixed right-4 bottom-4 z-30 flex size-14 items-center justify-center rounded-full bg-[#1B7F4B] text-white shadow-lg hover:bg-[#156239] focus-visible:ring-3 focus-visible:ring-ring/50"
		>
			<MessageCircle className="size-7" />
		</a>
	);
}
