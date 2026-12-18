import TextPage from '../../components/TextPage';
import { contact } from '../../lib/content';

export const metadata = { title: 'Privacy | SenS Hotel & Spa Ubud' };

export default function Privacy() {
  return (
    <TextPage title="Privacy">
      <p>This site does not use cookies or tracking, and it does not store what you type in the enquiry form. When you choose Send by WhatsApp or Send by email, your message opens in your own app and goes straight to the hotel’s reservations team.</p>
      <p>For questions about the personal details you share with the hotel, write to <a href={`mailto:${contact.email}`}>{contact.email}</a> or call <a href={`tel:${contact.tel}`}>{contact.phone}</a>.</p>
    </TextPage>
  );
}
