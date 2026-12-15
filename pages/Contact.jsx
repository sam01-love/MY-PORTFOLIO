// src/pages/Contact.jsx
import { useState } from 'react';
import { useReveal } from '../hooks/useReveal';
import { contact, socials } from '../data/portfolio';
import SectionTitle from '../components/SectionTitle';

export default function Contact() {
    const [sent, setSent] = useState(false);
    useReveal();

    // No backend needed: the form opens WhatsApp with the message pre-filled.
    const handleSubmit = (e) => {
        e.preventDefault();
        const f = new FormData(e.target);
        const text = `Hello, I'm ${f.get('name')} (${f.get('email')}).\n\n${f.get('message')}`;
        window.open(
            `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(text)}`,
            '_blank',
            'noopener,noreferrer'
        );
        setSent(true);
        e.target.reset();
    };

    const channels = [
        { icon: '💬', label: 'WhatsApp', value: contact.whatsappDisplay, href: `https://wa.me/${contact.whatsapp}` },
        { icon: '📞', label: 'Call', value: contact.phoneDisplay, href: `tel:${contact.phone}` },
        contact.email && { icon: '✉️', label: 'Email', value: contact.email, href: `mailto:${contact.email}` },
    ].filter(Boolean);

    return (
        <section id="contact" className="reveal">
            <SectionTitle tag="Reach Me">
                Let’s build something <span className="gradient-text">fantastic.</span>
            </SectionTitle>

            <div className="contact-layout">
                <div className="contact-info">
                    {channels.map((c) => (
                        <a key={c.label} className="channel" href={c.href} target="_blank" rel="noreferrer">
                            <span className="channel-icon">{c.icon}</span>
                            <span>
                                <small>{c.label}</small>
                                <b>{c.value}</b>
                            </span>
                        </a>
                    ))}

                    <div className="social-row">
                        {socials.map((s) => (
                            <a key={s.name} className="btn-sm" href={s.url} target="_blank" rel="noreferrer">
                                {s.name} ↗
                            </a>
                        ))}
                    </div>
                </div>

                <form className="contact-form" onSubmit={handleSubmit}>
                    <input type="text" name="name" placeholder="Name" required aria-label="Name" />
                    <input type="email" name="email" placeholder="Email" required aria-label="Email" />
                    <textarea rows="5" name="message" placeholder="Message" required aria-label="Message" />
                    <button type="submit" className="btn">Send via WhatsApp</button>
                    {sent && <p className="form-success">WhatsApp opened with your message. Just tap send.</p>}
                </form>
            </div>
        </section>
    );
}