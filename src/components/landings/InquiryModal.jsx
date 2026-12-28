import { useEffect, useRef } from 'react';
import useSite from '../../hooks/useSite';

const types = ['Nightlife & Club Takeover', 'Healthcare & Wellness', 'Corporate & Brand Experience', 'Bespoke Wedding', 'Other'];

export default function InquiryModal({ open, onClose }) {
  const nameRef = useRef(null);
  const site = useSite();
  const email = site.text('email', 'Weddingtree09@gmail.com');

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = 'hidden';
    nameRef.current.focus();
    const onKey = e => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      document.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  const submit = e => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const subject = encodeURIComponent('New Event Inquiry - ' + data.get('event'));
    const body = encodeURIComponent(
      `Name: ${data.get('name')}\nEmail: ${data.get('email')}\nExperience: ${data.get('event')}\nMessage: ${data.get('message')}`
    );
    window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
  };

  return (
    <div className={`modal${open ? ' open' : ''}`} role="dialog" aria-modal="true" aria-labelledby="modalTitle"
      onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal-box">
        <button className="close-modal" aria-label="Close" onClick={onClose}>×</button>
        <div className="eyebrow mono">LET'S BEGIN</div>
        <h2 id="modalTitle">Tell us what you're imagining.</h2>
        <form onSubmit={submit}>
          <label htmlFor="name">YOUR NAME</label>
          <input ref={nameRef} id="name" name="name" required placeholder="Full name" />
          <label htmlFor="email">EMAIL ADDRESS</label>
          <input id="email" name="email" type="email" required placeholder="Email address" />
          <label htmlFor="event">EXPERIENCE TYPE</label>
          <select id="event" name="event" required defaultValue="">
            <option value="">Choose an experience</option>
            {types.map(t => <option key={t}>{t}</option>)}
          </select>
          <label htmlFor="message">YOUR IDEA</label>
          <textarea id="message" name="message" required placeholder="Tell us about the event..." />
          <button type="submit">SEND INQUIRY ↗</button>
        </form>
      </div>
    </div>
  );
}