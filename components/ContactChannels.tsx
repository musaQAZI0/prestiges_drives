import ArrowIcon from '@/components/ArrowIcon';
import { contactPhone, contactPhoneHref, whatsappNumber } from '@/lib/contact';
export default function ContactChannels({ floating = false }: { floating?: boolean }) {
  const number = whatsappNumber;
  const email = process.env.NEXT_PUBLIC_CONTACT_EMAIL;
  if (!number && !email) return null;
  if (floating) return number ? <a className="mobileContact" href={`https://wa.me/${number}`} target="_blank" rel="noopener noreferrer">Chat on WhatsApp <span aria-hidden="true"><ArrowIcon direction="up-right" /></span></a> : null;
  return <div className="contactChannels"><span className="eyebrow dark">PREFER A CONVERSATION?</span><a href={contactPhoneHref} data-meta-event="Contact">{contactPhone}</a>{number && <a href={`https://wa.me/${number}`} target="_blank" rel="noopener noreferrer" data-meta-event="Contact">WhatsApp <span aria-hidden="true"><ArrowIcon direction="up-right" /></span></a>}{email && <a href={`mailto:${email}`} data-meta-event="Contact">Email us <span aria-hidden="true"><ArrowIcon direction="up-right" /></span></a>}</div>;
}
