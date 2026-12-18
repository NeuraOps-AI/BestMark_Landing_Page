'use client';

import { useEffect, useRef, useState } from 'react';
import { Arrow } from './ui';
import { Icon } from './icon';
import styles from './partner-invite.module.css';

// The static export can stay deployed after the RSVP deadline in Hyderabad.
const expiresAt = Date.parse('2026-12-24T00:00:00+05:30');
const sessionKey = 'bestmark:grupe-nayan-2026:shown';

export function PartnerInvite() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (window.location.hash || Date.now() >= expiresAt) return;
    try {
      if (sessionStorage.getItem(sessionKey)) return;
    } catch {
      // Private browsing can block session storage.
    }
    setVisible(true);
  }, []);

  useEffect(() => {
    const modal = dialog.current;
    if (!visible || !modal) return;
    modal.showModal();
    try {
      sessionStorage.setItem(sessionKey, '1');
    } catch {
      // The dialog still works without storage.
    }

    // Also retire an open invitation at midnight or when a suspended tab resumes.
    const checkDeadline = () => {
      if (Date.now() >= expiresAt) modal.close();
    };
    const timer = window.setTimeout(checkDeadline, expiresAt - Date.now());
    document.addEventListener('visibilitychange', checkDeadline);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener('visibilitychange', checkDeadline);
      modal.close();
    };
  }, [visible]);

  if (!visible) return null;
  return (
    <dialog
      ref={dialog}
      className={styles.dialog}
      aria-labelledby="partner-event"
      aria-describedby="partner-details"
      onClose={() => setVisible(false)}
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
              href="https://pixelhaus.asouyan.com/grupe-invite/"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => dialog.current?.close()}
            >
              Get your invitation <Arrow diagonal />
            </a>
            <img className={styles.partner} src="/images/bestmark-partner.png" width="1200" height="351" alt="BestMark.in" />
            <span className={styles.deadline}>RSVP by 23 December</span>
          </div>
        </div>
      </div>
    </dialog>
  );
}
