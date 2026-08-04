import { useEffect, useRef, useState } from 'react';
import type { FormEvent } from 'react';
import gsap from 'gsap';
import emailjs from '@emailjs/browser';
import { EMAILJS_CONFIG, RECIPIENT_EMAIL } from '../config/emailjs';

const STORAGE_KEY = 'meatthebutcher_contact_form';

interface FormData {
  name: string;
  email: string;
  phone: string;
  eventDate: string;
  guests: string;
  message: string;
}

const EMPTY: FormData = { name: '', email: '', phone: '', eventDate: '', guests: '', message: '' };

function validate(data: FormData): Partial<Record<keyof FormData, string>> {
  const errors: Partial<Record<keyof FormData, string>> = {};
  if (!data.name.trim()) errors.name = 'Name ist erforderlich';
  if (!data.email.trim()) errors.email = 'E-Mail ist erforderlich';
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) errors.email = 'Ungültige E-Mail-Adresse';
  if (!data.phone.trim()) errors.phone = 'Telefonnummer ist erforderlich';
  if (!data.eventDate) errors.eventDate = 'Event-Datum ist erforderlich';
  if (!data.guests.trim()) errors.guests = 'Anzahl der Gäste ist erforderlich';
  else if (!/^\d+$/.test(data.guests.trim()) || parseInt(data.guests, 10) < 1)
    errors.guests = 'Bitte geben Sie eine gültige Anzahl ein';
  if (!data.message.trim()) errors.message = 'Nachricht ist erforderlich';
  return errors;
}

const inputClass =
  'w-full border border-bone/15 bg-coal px-4 py-3.5 font-body text-bone placeholder:text-bone-dim/50 outline-none transition-colors duration-300 focus:border-ember [color-scheme:dark]';

export default function Contact() {
  const ref = useRef<HTMLElement>(null);
  const [data, setData] = useState<FormData>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? { ...EMPTY, ...JSON.parse(saved) } : EMPTY;
    } catch {
      return EMPTY;
    }
  });
  const [errors, setErrors] = useState<Partial<Record<keyof FormData, string>>>({});
  const [sending, setSending] = useState(false);
  const [sendError, setSendError] = useState('');
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  }, [data]);

  useEffect(() => {
    if (!success) return;
    const t = setTimeout(() => setSuccess(false), 5000);
    return () => clearTimeout(t);
  }, [success]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.contact-reveal',
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          stagger: 0.08,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: { trigger: ref.current, start: 'top 70%' },
        }
      );
    }, ref);
    return () => ctx.revert();
  }, []);

  const set = (key: keyof FormData) => (e: { target: { value: string } }) => {
    setData((d) => ({ ...d, [key]: e.target.value }));
    setErrors((err) => ({ ...err, [key]: undefined }));
  };

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const errs = validate(data);
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;

    setSending(true);
    setSendError('');
    try {
      await emailjs.send(
        EMAILJS_CONFIG.SERVICE_ID,
        EMAILJS_CONFIG.TEMPLATE_ID,
        {
          to_email: RECIPIENT_EMAIL,
          from_name: data.name,
          from_email: data.email,
          phone: data.phone,
          event_date: data.eventDate,
          guests: data.guests,
          message: data.message,
        },
        EMAILJS_CONFIG.PUBLIC_KEY
      );
      setSuccess(true);
      setData(EMPTY);
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      setSendError(
        'Es gab ein Problem beim Senden Ihrer Anfrage. Bitte versuchen Sie es später erneut.'
      );
    } finally {
      setSending(false);
    }
  };

  const err = (key: keyof FormData) =>
    errors[key] ? <p className="mt-1.5 font-body text-xs text-ember-light">{errors[key]}</p> : null;

  return (
    <section ref={ref} id="contact" className="relative bg-coal-light py-24 md:py-36">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <div className="contact-reveal mb-16 md:mb-24">
          <p className="mb-4 font-body text-xs font-medium uppercase tracking-[0.45em] text-ember-light">
            Kontakt
          </p>
          <h2 className="font-display text-6xl leading-none tracking-wide text-bone md:text-8xl">
            EUER EVENT.<br />
            <span className="font-serif italic text-ember-light">Unser Feuer.</span>
          </h2>
          <p className="mt-6 max-w-2xl font-body text-base leading-relaxed text-bone-dim md:text-lg">
            Bereit für ein unvergessliches BBQ-Erlebnis? Kontaktiert uns für euer Event Catering in
            Euskirchen, Region Euskirchen und Umgebung!
          </p>
        </div>

        {/* Auffälliger Hinweis: aktuell hohe Nachfrage */}
        <div
          role="status"
          className="contact-reveal ember-pulse mb-16 border-2 border-ember bg-ember/10 px-6 py-6 md:mb-20 md:px-10 md:py-8"
        >
          <div className="flex flex-col items-start gap-4 md:flex-row md:items-center md:gap-6">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-ember font-display text-3xl leading-none text-bone">
              !
            </span>
            <div>
              <p className="font-display text-2xl leading-tight tracking-[0.16em] text-bone md:text-3xl">
                AKTUELL SEHR HOHE NACHFRAGE
              </p>
              <p className="mt-2 font-body text-base leading-relaxed text-bone-dim md:text-lg">
                Die Bearbeitung eurer Anfrage kann derzeit{' '}
                <strong className="font-semibold text-ember-light">bis zu 14 Tage</strong> dauern.
                Wir melden uns so schnell wie möglich — bitte habt etwas Geduld.
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-16 lg:grid-cols-[2fr_3fr] lg:gap-20">
          {/* Kontakt-Infos */}
          <div className="contact-reveal space-y-10">
            <a
              href="tel:+491632656288"
              className="group block border-b border-bone/10 pb-8 transition-colors"
            >
              <p className="font-body text-xs uppercase tracking-[0.35em] text-bone-dim">Telefon</p>
              <p className="mt-2 font-display text-3xl tracking-wide text-bone transition-colors group-hover:text-ember-light md:text-4xl">
                +49 (0) 163 265 6288
              </p>
            </a>
            <a
              href="mailto:meatthebutcher@web.de"
              className="group block border-b border-bone/10 pb-8"
            >
              <p className="font-body text-xs uppercase tracking-[0.35em] text-bone-dim">E-Mail</p>
              <p className="mt-2 font-display text-3xl tracking-wide text-bone transition-colors group-hover:text-ember-light md:text-4xl">
                MEATTHEBUTCHER@WEB.DE
              </p>
            </a>
            <div className="border-b border-bone/10 pb-8">
              <p className="font-body text-xs uppercase tracking-[0.35em] text-bone-dim">
                Einsatzgebiet
              </p>
              <p className="mt-2 font-display text-3xl tracking-wide text-bone md:text-4xl">
                EUSKIRCHEN & UMGEBUNG
              </p>
            </div>
            <p className="font-serif text-2xl italic leading-snug text-bone-dim md:text-3xl">
              „Feuer, Geschmack und Emotion —{' '}
              <span className="text-ember-light">auf den Punkt gebracht.“</span>
            </p>
          </div>

          {/* Formular */}
          <form onSubmit={onSubmit} className="contact-reveal space-y-6" noValidate>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              <div>
                <label htmlFor="name" className="mb-2 block font-body text-xs uppercase tracking-[0.25em] text-bone-dim">
                  Name *
                </label>
                <input id="name" type="text" value={data.name} onChange={set('name')} placeholder="Ihr Name" className={inputClass} />
                {err('name')}
              </div>
              <div>
                <label htmlFor="email" className="mb-2 block font-body text-xs uppercase tracking-[0.25em] text-bone-dim">
                  E-Mail *
                </label>
                <input id="email" type="email" value={data.email} onChange={set('email')} placeholder="ihre@email.de" className={inputClass} />
                {err('email')}
              </div>
              <div>
                <label htmlFor="phone" className="mb-2 block font-body text-xs uppercase tracking-[0.25em] text-bone-dim">
                  Telefon *
                </label>
                <input id="phone" type="tel" value={data.phone} onChange={set('phone')} placeholder="+49 123 456789" className={inputClass} />
                {err('phone')}
              </div>
              <div>
                <label htmlFor="eventDate" className="mb-2 block font-body text-xs uppercase tracking-[0.25em] text-bone-dim">
                  Event-Datum *
                </label>
                <input id="eventDate" type="date" value={data.eventDate} onChange={set('eventDate')} className={inputClass} />
                {err('eventDate')}
              </div>
            </div>
            <div>
              <label htmlFor="guests" className="mb-2 block font-body text-xs uppercase tracking-[0.25em] text-bone-dim">
                Anzahl Gäste *
              </label>
              <input id="guests" type="number" min="1" value={data.guests} onChange={set('guests')} placeholder="50" className={inputClass} />
              {err('guests')}
            </div>
            <div>
              <label htmlFor="message" className="mb-2 block font-body text-xs uppercase tracking-[0.25em] text-bone-dim">
                Nachricht *
              </label>
              <textarea
                id="message"
                rows={5}
                value={data.message}
                onChange={set('message')}
                placeholder="Erzählen Sie uns von Ihrem Event..."
                className={`${inputClass} resize-none`}
              />
              {err('message')}
            </div>

            {sendError && (
              <p className="border border-ember/40 bg-ember/10 px-4 py-3 font-body text-sm text-ember-light">
                {sendError}
              </p>
            )}

            <button
              type="submit"
              disabled={sending}
              className="ember-pulse w-full bg-ember px-8 py-5 font-display text-2xl tracking-[0.25em] text-bone transition-colors duration-300 hover:bg-ember-light disabled:cursor-not-allowed disabled:opacity-60"
            >
              {sending ? 'WIRD GESENDET...' : 'ANFRAGE SENDEN'}
            </button>
          </form>
        </div>
      </div>

      {/* Erfolgs-Modal */}
      {success && (
        <div
          className="fixed inset-0 z-[95] flex items-center justify-center bg-coal/90 px-5 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
        >
          <div className="max-w-md border border-ember/40 bg-coal-light p-10 text-center">
            <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full border border-ember text-3xl text-ember-light">
              ✓
            </div>
            <h3 className="font-display text-3xl tracking-[0.15em] text-bone">
              ANFRAGE ERFOLGREICH GESENDET
            </h3>
            <p className="mt-4 font-body text-bone-dim">
              Vielen Dank! Aufgrund der aktuell hohen Nachfrage kann die Bearbeitung{' '}
              <strong className="font-semibold text-ember-light">bis zu 14 Tage</strong> dauern — wir
              melden uns so schnell wie möglich bei Ihnen.
            </p>
            <button
              onClick={() => setSuccess(false)}
              className="mt-8 border border-ember px-10 py-3 font-display text-xl tracking-[0.25em] text-bone transition-colors hover:bg-ember"
            >
              OK
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
