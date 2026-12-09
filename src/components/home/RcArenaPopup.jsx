import { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import './RcArenaPopup.css';

const EVENT_URL = '/rc-arena.html';
const START = new Date('2026-12-17T00:00:00+05:30').getTime();
const END = START + 24 * 60 * 60 * 1000;
const FONTS_HREF =
  'https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;700&family=Space+Mono:wght@400;700&display=swap';

function pad(n) {
  return String(n).padStart(2, '0');
}

function getSeen(key) {
  try {
    return sessionStorage.getItem(key);
  } catch {
    return null;
  }
}

function setSeen(key) {
  try {
    sessionStorage.setItem(key, '1');
  } catch {
    // Ignore storage access failures in restricted browsing modes.
  }
}

function getCountdownState() {
  const diff = START - Date.now();
  if (diff <= 0) {
    return { live: true, d: '00', h: '00', m: '00', s: '00' };
  }
  const d = Math.floor(diff / 864e5);
  const h = Math.floor((diff % 864e5) / 36e5);
  const m = Math.floor((diff % 36e5) / 6e4);
  const s = Math.floor((diff % 6e4) / 1e3);
  return { live: false, d: pad(d), h: pad(h), m: pad(m), s: pad(s) };
}

export default function RcArenaPopup() {
  const [expired, setExpired] = useState(() => Date.now() >= END);
  const [isOpen, setIsOpen] = useState(false);
  const [countdown, setCountdown] = useState(getCountdownState);
  const modalRef = useRef(null);
  const closeBtnRef = useRef(null);
  const lastFocusRef = useRef(null);

  const close = useCallback(() => {
    setIsOpen(false);
    setSeen('rcaSeen');
    if (lastFocusRef.current && typeof lastFocusRef.current.focus === 'function') {
      lastFocusRef.current.focus();
    }
  }, []);

  useEffect(() => {
    if (!document.querySelector('link[href="https://fonts.googleapis.com"][rel="preconnect"]')) {
      const preconnect = document.createElement('link');
      preconnect.rel = 'preconnect';
      preconnect.href = 'https://fonts.googleapis.com';
      document.head.appendChild(preconnect);
    }
    if (!document.querySelector(`link[href="${FONTS_HREF}"]`)) {
      const link = document.createElement('link');
      link.rel = 'stylesheet';
      link.href = FONTS_HREF;
      document.head.appendChild(link);
    }

    if (expired) {
      return undefined;
    }

    const path = window.location.pathname.replace(/\/+$/, '') || '/';
    if (path.indexOf(EVENT_URL.replace(/\.html$/, '')) === 0) {
      return undefined;
    }

    let intervalId = null;
    const tick = () => {
      const now = Date.now();
      if (now >= END) {
        setExpired(true);
        setIsOpen(false);
        if (intervalId) clearInterval(intervalId);
        return;
      }
      const next = getCountdownState();
      setCountdown(next);
      if (next.live && intervalId) {
        clearInterval(intervalId);
        intervalId = null;
      }
    };

    intervalId = setInterval(tick, 1000);

    let openTimer = null;
    const isHome = path === '/' || /\/index\.html?$/.test(path);
    if (isHome && !getSeen('rcaSeen')) {
      openTimer = setTimeout(() => {
        if (Date.now() >= END) return;
        lastFocusRef.current = document.activeElement;
        setIsOpen(true);
      }, 1200);
    }

    return () => {
      if (openTimer) clearTimeout(openTimer);
      if (intervalId) clearInterval(intervalId);
    };
  }, [expired]);

  useEffect(() => {
    if (!isOpen) return undefined;

    if (closeBtnRef.current) {
      closeBtnRef.current.focus();
    }

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        close();
        return;
      }
      if (e.key === 'Tab' && modalRef.current) {
        const focusable = modalRef.current.querySelectorAll('button,a[href]');
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, close]);

  if (expired) return null;

  return createPortal(
    <div
      ref={modalRef}
      className={`rca-modal${isOpen ? ' open' : ''}`}
      id="rcaModal"
      role="dialog"
      aria-modal="true"
      aria-labelledby="rcaTitle"
      onClick={(e) => {
        if (e.target === e.currentTarget) close();
      }}
    >
      <div className="rca-dialog">
        <button
          ref={closeBtnRef}
          className="rca-close"
          type="button"
          aria-label="Close"
          id="rcaClose"
          onClick={close}
        >
          &times;
        </button>
        <p className="rca-kicker">Coming soon &middot; 17 December 2026</p>
        <h2 className="rca-title" id="rcaTitle">
          THE RC <em>ARENA</em>
        </h2>
        <p className="rca-text">
          A world built by young minds. A showcase of student machines, code and chaos at Little Flower Vidyanikethan and Junior College, Mundathanam. All students welcome.
        </p>
        <div className="rca-cd" id="rcaCd">
          {countdown.live ? (
            <p className="rca-live">The Arena is live today!</p>
          ) : (
            <>
              <div>
                <strong data-u="d">{countdown.d}</strong>
                <span>days</span>
              </div>
              <div>
                <strong data-u="h">{countdown.h}</strong>
                <span>hrs</span>
              </div>
              <div>
                <strong data-u="m">{countdown.m}</strong>
                <span>min</span>
              </div>
              <div>
                <strong data-u="s">{countdown.s}</strong>
                <span>sec</span>
              </div>
            </>
          )}
        </div>
        <a className="rca-btn" id="rcaGo" href={EVENT_URL}>
          See event details
        </a>
      </div>
    </div>,
    document.body
  );
}
