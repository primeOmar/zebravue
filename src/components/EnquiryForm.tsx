'use client';
/**
 * Enquiry form — Brief §7. Variants: general | bespoke | institutional | trade.
 * Submitted to Netlify Forms. Netlify detects the form definitions from the static file
 * public/__forms.html (required for Next.js on Netlify) — keep its fields in sync with this file.
 * Spam protection: honeypot + Netlify spam filtering. A website enquiry is NOT a booking.
 */
import Link from 'next/link';
import { useEffect, useId, useRef, useState } from 'react';

export type Variant = 'general' | 'bespoke' | 'institutional' | 'trade';
const FORM_ENDPOINT = '/__forms.html';

const interestOptions = ['Diplomatic Journeys', 'Academic Expeditions', 'MICE & Executive Travel', 'Signature Luxury Safaris', 'Culture & heritage', 'Beach / coast extension'];
const msg = { required: 'This field is required.', email: 'Please enter a valid email address.', consent: 'Please confirm consent so we can respond to your enquiry.' };

export default function EnquiryForm({ variant = 'bespoke', journey = '', defaultDirection = 'inbound', shortName = 'Zebravue Expeditions' }: {
  variant?: Variant; journey?: string; defaultDirection?: 'inbound' | 'outbound'; shortName?: string;
}) {
  const uid = useId();
  const id = (s: string) => `${uid}-${s}`;
  const formRef = useRef<HTMLFormElement>(null);
  const statusRef = useRef<HTMLDivElement>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [state, setState] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  const [journeyRef, setJourneyRef] = useState(journey);
  const formName = `enquiry-${variant}`;
  const isInstitutional = variant === 'institutional';
  const isTrade = variant === 'trade';
  const isTravel = variant === 'general' || variant === 'bespoke';

  // Pre-fill the journey reference from ?journey=slug (read directly to keep the page statically rendered)
  useEffect(() => {
    if (!journey) { const q = new URLSearchParams(window.location.search).get('journey'); if (q) setJourneyRef(q); }
  }, [journey]);
  useEffect(() => { if (state === 'success' || state === 'error') statusRef.current?.focus(); }, [state]);

  const validateField = (el: HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement): string => {
    if (el instanceof HTMLInputElement && el.type === 'checkbox') return el.required && !el.checked ? msg.consent : '';
    if (el.required && !el.value.trim()) return msg.required;
    if (el instanceof HTMLInputElement && el.type === 'email' && el.value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(el.value)) return msg.email;
    return '';
  };
  const onBlur = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    if (!e.target.required) return;
    setErrors((p) => ({ ...p, [e.target.name]: validateField(e.target) }));
  };

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const required = Array.from(form.querySelectorAll<HTMLInputElement>('[required]'));
    const next: Record<string, string> = {};
    required.forEach((el) => { const m = validateField(el); if (m) next[el.name] = m; });
    setErrors(next);
    if (Object.keys(next).length) { required.find((el) => next[el.name])?.focus(); return; }

    setState('sending');
    const data = new FormData(form);
    const interests = data.getAll('interests'); data.delete('interests');
    if (interests.length) data.append('interests', interests.join(', '));
    try {
      const res = await fetch(FORM_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams(data as unknown as Record<string, string>).toString(),
      });
      if (!res.ok) throw new Error(String(res.status));
      setState('success');
    } catch {
      setState('error');
    }
  }

  const err = (name: string) => errors[name] ? { 'aria-invalid': true as const } : { 'aria-invalid': false as const };
  const Err = ({ name }: { name: string }) => <p className="error" id={id(`${name}-err`)} aria-live="polite">{errors[name] || ''}</p>;

  if (state === 'success') {
    return (
      <div className="form-status" role="status" tabIndex={-1} ref={statusRef}>
        <h3>Thank you, your enquiry has been received.</h3>
        <p>Our team will review your requirements and reply by email. Please note that an enquiry is not a confirmed booking.</p>
      </div>
    );
  }

  return (
    <form ref={formRef} className="form" name={formName} method="POST" action={FORM_ENDPOINT} onSubmit={onSubmit} noValidate>
      <input type="hidden" name="form-name" value={formName} />
      <input type="hidden" name="journey" value={journeyRef} />
      <p className="hp" aria-hidden="true"><label>Leave this field empty <input name="bot-field" tabIndex={-1} autoComplete="off" /></label></p>

      <div className="form__row form__row--2">
        <div className="field">
          <label htmlFor={id('name')}>Full name <span className="req" aria-hidden="true">*</span></label>
          <input id={id('name')} name="name" type="text" autoComplete="name" required aria-describedby={id('name-err')} onBlur={onBlur} {...err('name')} />
          <Err name="name" />
        </div>
        <div className="field">
          <label htmlFor={id('email')}>Email <span className="req" aria-hidden="true">*</span></label>
          <input id={id('email')} name="email" type="email" autoComplete="email" required aria-describedby={id('email-err')} onBlur={onBlur} {...err('email')} />
          <Err name="email" />
        </div>
      </div>

      <div className="form__row form__row--2">
        <div className="field">
          <label htmlFor={id('phone')}>Phone / WhatsApp</label>
          <input id={id('phone')} name="phone" type="tel" autoComplete="tel" inputMode="tel" />
          <p className="hint">Include country code, e.g. +44 or +254.</p>
        </div>
        <div className="field">
          <label htmlFor={id('country')}>Country of residence <span className="req" aria-hidden="true">*</span></label>
          <input id={id('country')} name="country" type="text" autoComplete="country-name" required aria-describedby={id('country-err')} onBlur={onBlur} {...err('country')} />
          <Err name="country" />
        </div>
      </div>

      {(isInstitutional || isTrade) && (
        <div className="form__row form__row--2">
          <div className="field">
            <label htmlFor={id('org')}>{isTrade ? 'Company / agency' : 'Organisation'} <span className="req" aria-hidden="true">*</span></label>
            <input id={id('org')} name="organisation" type="text" autoComplete="organization" required aria-describedby={id('organisation-err')} onBlur={onBlur} {...err('organisation')} />
            <Err name="organisation" />
          </div>
          <div className="field">
            <label htmlFor={id('role')}>Your role / title</label>
            <input id={id('role')} name="role" type="text" autoComplete="organization-title" />
          </div>
        </div>
      )}

      {isInstitutional && (
        <div className="form__row form__row--2">
          <div className="field">
            <label htmlFor={id('type')}>Programme type <span className="req" aria-hidden="true">*</span></label>
            <select id={id('type')} name="enquiry_type" required aria-describedby={id('enquiry_type-err')} onBlur={onBlur} {...err('enquiry_type')} defaultValue="">
              <option value="">Select…</option>
              <option>Diplomatic / government delegation</option>
              <option>Academic / university / research group</option>
              <option>Conference, meeting or exhibition (MICE)</option>
              <option>Corporate retreat or incentive travel</option>
              <option>Other institutional programme</option>
            </select>
            <Err name="enquiry_type" />
          </div>
          <div className="field">
            <label htmlFor={id('purpose')}>Purpose of programme</label>
            <input id={id('purpose')} name="purpose" type="text" />
          </div>
        </div>
      )}

      {isTrade && (
        <div className="form__row form__row--2">
          <div className="field">
            <label htmlFor={id('markets')}>Source markets you serve</label>
            <input id={id('markets')} name="source_markets" type="text" />
          </div>
          <div className="field">
            <label htmlFor={id('ti')}>Interest</label>
            <select id={id('ti')} name="enquiry_type">
              <option>Ground handling for my clients</option>
              <option>Contracting / net-rate discussion</option>
              <option>Group or institutional programme</option>
              <option>General partnership enquiry</option>
            </select>
          </div>
        </div>
      )}

      {isTravel && (
        <div className="form__row form__row--2">
          <div className="field">
            <label htmlFor={id('type')}>Enquiry type</label>
            <select id={id('type')} name="enquiry_type">
              {variant === 'bespoke'
                ? <><option>Bespoke itinerary</option><option>Sample journey enquiry</option><option>Travel consultation</option></>
                : <><option>General enquiry</option><option>Bespoke itinerary</option><option>Institutional programme</option><option>Travel trade</option><option>Other</option></>}
            </select>
          </div>
          <fieldset className="field">
            <legend>Direction of travel</legend>
            <div className="checks" style={{ gridTemplateColumns: '1fr 1fr' }}>
              <label className="check"><input type="radio" name="direction" value="Inbound — into Kenya / East Africa" defaultChecked={defaultDirection === 'inbound'} /> Into Kenya / East Africa</label>
              <label className="check"><input type="radio" name="direction" value="Outbound — from Kenya abroad" defaultChecked={defaultDirection === 'outbound'} /> From Kenya abroad</label>
            </div>
          </fieldset>
        </div>
      )}

      {!isTrade && (
        <div className="form__row form__row--2">
          <div className="field">
            <label htmlFor={id('dates')}>Travel dates / flexibility</label>
            <input id={id('dates')} name="dates" type="text" />
            <p className="hint">e.g. “2–14 August” or “September, flexible”.</p>
          </div>
          <div className="field">
            <label htmlFor={id('group')}>Group size</label>
            <input id={id('group')} name="group_size" type="number" min={1} inputMode="numeric" />
          </div>
        </div>
      )}

      {isTravel && (
        <fieldset className="field">
          <legend>Interests</legend>
          <div className="checks">
            {interestOptions.map((i) => <label key={i} className="check"><input type="checkbox" name="interests" value={i} /> {i}</label>)}
          </div>
        </fieldset>
      )}

      {!isTrade && (
        <div className="field">
          <label htmlFor={id('budget')}>Indicative budget <span className="muted">(optional)</span></label>
          <input id={id('budget')} name="budget" type="text" />
          <p className="hint">Please state currency and whether per person or per group.</p>
        </div>
      )}

      <div className="field">
        <label htmlFor={id('message')}>{isInstitutional ? 'Requirements' : 'Message'} <span className="req" aria-hidden="true">*</span></label>
        <textarea id={id('message')} name="message" required aria-describedby={id('message-err')} onBlur={onBlur} {...err('message')} />
        <Err name="message" />
      </div>

      <div className="field">
        <label className="check">
          <input type="checkbox" name="consent" value="yes" required aria-describedby={id('consent-err')} {...err('consent')} />
          <span>I agree that {shortName} may use the details I have provided to respond to this enquiry, as described in the <Link href="/policies/privacy/">Privacy Notice</Link>. <span className="req" aria-hidden="true">*</span></span>
        </label>
        <Err name="consent" />
      </div>

      <div>
        <button type="submit" className="btn btn--gold" disabled={state === 'sending'}>{state === 'sending' ? 'Sending…' : 'Send enquiry'}</button>
        <p className="hint small" style={{ marginTop: '1rem' }}>Submitting an enquiry does not create a booking. Any proposal, price and terms will be sent to you separately for review.</p>
      </div>

      {state === 'error' && (
        <div className="form-status" data-state="error" role="alert" tabIndex={-1} ref={statusRef}>
          <p><strong>Sorry, your enquiry could not be sent.</strong> Please check your connection and try again in a moment.</p>
        </div>
      )}
    </form>
  );
}
