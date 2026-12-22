'use client';

import type { FormEvent } from 'react';
import { FormField } from '@/common/components/form-field';
import { createWhatsappLink } from '@/common/utils/whatsapp.function';
import { Button } from '@/components/ui/button';

export function ContactForm() {
	function handleSubmit(event: FormEvent<HTMLFormElement>) {
		event.preventDefault();
		const form = new FormData(event.currentTarget);
		const message = `Hi, I'm ${form.get('name')}.\n${form.get('message')}`;

		window.open(createWhatsappLink(message), '_blank', 'noopener');
	}

	return (
		<form onSubmit={handleSubmit} className="grid max-w-md gap-5">
			<FormField label="Your name" name="name" autoComplete="name" />
			<FormField
				label="Message"
				name="message"
				maxLength={500}
				hint="Opens WhatsApp with your message filled in. You press send there."
			/>
			<Button type="submit" className="h-12 text-base">
				Continue in WhatsApp
			</Button>
		</form>
	);
}
