'use client';

import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Arrow } from './ui';
import { Icon } from './icon';
import styles from './partner-invite.module.css';

// Both the popup and envelope expire at midnight in Hyderabad after 23 December.
const expiresAt = Date.parse('2026-12-24T00:00:00+05:30');

function openInvitation(modal: HTMLDialogElement | null) {
  if (!modal || modal.open || Date.now() >= expiresAt) return;
  modal.showModal();
}

export function PartnerInvite({ autoOpen, onDismiss }: { autoOpen: boolean; onDismiss: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [available, setAvailable] = useState(false);

  useEffect(() => {
    const remaining = expiresAt - Date.now();
    if (remaining <= 0) return;
    setAvailable(true);

    // Retire both the button and the dialog, including on a restored tab.
    const checkDeadline = () => {
      if (Date.now() >= expiresAt) {
        dialog.current?.close();
        setAvailable(false);
      }
    };
    const timer = window.setTimeout(checkDeadline, remaining);
    document.addEventListener('visibilitychange', checkDeadline);
    window.addEventListener('pageshow', checkDeadline);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener('visibilitychange', checkDeadline);
      window.removeEventListener('pageshow', checkDeadline);
    };
  }, []);

  // Open before paint so the envelope only appears after dismissal.
  useLayoutEffect(() => {
    if (available && autoOpen) openInvitation(dialog.current);
  }, [available, autoOpen]);

  if (!available) return null;
  return <>
    <dialog
      ref={dialog}
      className={styles.dialog}
      aria-labelledby="partner-event"
      aria-describedby="partner-details"
      onClose={onDismiss}
      onClick={event => {
        if (event.target === event.currentTarget) event.currentTarget.close();
      }}
    >
      <div className={styles.card}>
        <button type="button" className={styles.close} aria-label="Close invitation" onClick={() => dialog.current?.close()}>
          <svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinecap="round" aria-hidden="true">
            <path d="m5 5 14 14M19 5 5 19" />
          </svg>
        </button>
        <div className={styles.brand}>
          <img src="/images/grupe-nayan-ivory.svg" width="266" height="254" alt="Grupe Nayan" />
        </div>
        <div className={styles.info}>
          <div className={styles.label} id="partner-event">Privileged Partner Meet 2026</div>
          <h2 className={styles.title}>An Invitation <em>to Build Together.</em></h2>
          <div id="partner-details">
            <div className={styles.detail}>
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" aria-hidden="true">
                <rect x="3" y="5" width="18" height="16" rx="2" />
                <path d="M7 3v4m10-4v4M3 10h18" />
              </svg>
              <time dateTime="2026-12-27T18:00:00+05:30">Sunday, 27 December 2026 <span className={styles.dot}>·</span> 6–9 PM</time>
            </div>
            <div className={styles.detail}>
              <Icon name="pin" size={18} />
              <div>LIOS Experience Centre, <span className={styles.city}>Tukkuguda, Hyderabad</span></div>
            </div>
          </div>
          <div className={styles.actions}>
            <a
              className={styles.link}
              href="https://www.google.com/maps/dir/?api=1&destination=LIOS+Experience+Centre%2C+Tukkuguda%2C+Hyderabad"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => dialog.current?.close()}
            >
              Get directions <Arrow diagonal />
            </a>
            <img className={styles.partner} src="/images/bestmark-partner.png" width="1200" height="351" alt="BestMark.in" />
            <span className={styles.reminder}>Mark your calendars</span>
          </div>
        </div>
      </div>
    </dialog>
    <button
      type="button"
      className={styles.envelope}
      aria-label="Open Grupe Nayan invitation"
      aria-haspopup="dialog"
      title="Open invitation"
      onClick={() => openInvitation(dialog.current)}
    >
      <svg width="28" height="28" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinejoin="round" aria-hidden="true">
        <rect x="2.5" y="6" width="27" height="20" rx="2.5" />
        <path d="m3.5 7 12.5 10L28.5 7M3.5 25l9.5-10.5M28.5 25 19 14.5" />
        <circle cx="16" cy="16" r="3.6" fill="#f0d098" stroke="#570e26" strokeWidth="1.3" />
      </svg>
    </button>
  </>;
}
