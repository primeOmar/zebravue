'use client';
import { useEffect, useRef, useState } from 'react';
import EnquiryForm, { type Variant } from './EnquiryForm';

const tabs: { id: Variant; label: string }[] = [
  { id: 'bespoke', label: 'Bespoke journey' },
  { id: 'institutional', label: 'Institutional / MICE' },
  { id: 'trade', label: 'Travel trade' },
  { id: 'general', label: 'General enquiry' },
];

export default function ContactTabs({ shortName }: { shortName: string }) {
  const [active, setActive] = useState<Variant>('bespoke');
  const refs = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    const t = new URLSearchParams(window.location.search).get('type');
    if (tabs.some((x) => x.id === t)) setActive(t as Variant);
  }, []);

  const onKey = (i: number) => (e: React.KeyboardEvent) => {
    const n = e.key === 'ArrowRight' ? (i + 1) % tabs.length : e.key === 'ArrowLeft' ? (i - 1 + tabs.length) % tabs.length : -1;
    if (n >= 0) { setActive(tabs[n].id); refs.current[n]?.focus(); }
  };

  return (
    <div>
      <div className="tabs" role="tablist" aria-label="Enquiry type">
        {tabs.map((t, i) => (
          <button key={t.id} ref={(el) => { refs.current[i] = el; }} type="button" role="tab" id={`tab-${t.id}`} aria-controls={`panel-${t.id}`}
            aria-selected={active === t.id} tabIndex={active === t.id ? 0 : -1} onClick={() => setActive(t.id)} onKeyDown={onKey(i)}>{t.label}</button>
        ))}
      </div>
      {tabs.map((t) => (
        <div key={t.id} role="tabpanel" id={`panel-${t.id}`} aria-labelledby={`tab-${t.id}`} hidden={active !== t.id}>
          <EnquiryForm variant={t.id} shortName={shortName} />
        </div>
      ))}
    </div>
  );
}
