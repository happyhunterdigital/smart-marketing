import { useEffect, useState } from 'react';
import { CONSENT_OPEN_EVENT, getConsent, setConsent } from '../lib/consent';

/** First-party cookie banner. No vendor request happens until Accept. */
export default function CookieConsent() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setVisible(getConsent() === null);
    const open = () => setVisible(true);
    document.addEventListener(CONSENT_OPEN_EVENT, open);
    return () => document.removeEventListener(CONSENT_OPEN_EVENT, open);
  }, []);

  const choose = (choice: 'accepted' | 'declined') => {
    setConsent(choice);
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-live="polite"
      aria-label="Cookie consent"
      style={{
        position: 'fixed',
        bottom: 16,
        left: 16,
        right: 16,
        zIndex: 9999,
        maxWidth: 420,
        marginLeft: 'auto',
        background: '#0a0a0a',
        color: '#e5e5e5',
        border: '1px solid rgba(245,158,11,0.35)',
        borderRadius: 14,
        padding: 20,
        boxShadow: '0 20px 60px rgba(0,0,0,0.5)',
        fontFamily: 'Inter, sans-serif',
      }}
    >
      <p style={{ margin: 0, fontSize: 14, fontWeight: 700, color: '#f59e0b' }}>We value your privacy</p>
      <p style={{ margin: '6px 0 0', fontSize: 12, lineHeight: 1.6, color: '#a3a3a3' }}>
        Strictly necessary storage keeps the app working. Analytics and optional third-party scripts
        stay off until you accept.
      </p>
      <div style={{ display: 'flex', gap: 8, marginTop: 16 }}>
        <button
          type="button"
          onClick={() => choose('accepted')}
          style={{ flex: 1, background: '#f59e0b', color: '#000', border: 0, borderRadius: 8, padding: '10px 16px', fontSize: 12, fontWeight: 700, cursor: 'pointer' }}
        >
          Accept
        </button>
        <button
          type="button"
          onClick={() => choose('declined')}
          style={{ flex: 1, background: 'transparent', color: '#e5e5e5', border: '1px solid #3f3f46', borderRadius: 8, padding: '10px 16px', fontSize: 12, fontWeight: 700, cursor: 'pointer' }}
        >
          Decline
        </button>
      </div>
    </div>
  );
}

export function CookieSettingsButton() {
  return (
    <button
      type="button"
      onClick={() => document.dispatchEvent(new Event(CONSENT_OPEN_EVENT))}
      style={{ background: 'none', border: 0, padding: 0, color: 'inherit', font: 'inherit', cursor: 'pointer' }}
    >
      Cookie settings
    </button>
  );
}
