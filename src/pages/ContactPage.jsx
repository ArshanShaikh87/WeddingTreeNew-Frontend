import { useState } from 'react';
import Topbar from '../components/landings/Topbar';
import Footer from '../components/landings/Footer';
import './contact.css';

const moods = ['Wedding', 'Club Night', 'Walkathon', 'Hospital Event', 'Corporate Event', 'Something Else'];

export default function ContactPage() {
  const [f, setF] = useState({ name: '', mood: 'Wedding', date: '', guests: '', place: '', email: '', idea: '' });
  const set = e => setF({ ...f, [e.target.name]: e.target.value });
  const field = (name, placeholder, type = 'text', required = false) => (
    <input name={name} type={type} value={f[name]} onChange={set} placeholder={placeholder} aria-label={placeholder} required={required} />
  );

  const send = e => {
    e.preventDefault();
    const body = `Name: ${f.name}\nEmail: ${f.email}\nEvent: ${f.mood}\nDate: ${f.date}\nGuests: ${f.guests}\nVenue/City: ${f.place}\n\n${f.idea}`;
    window.location.href = `mailto:hello@theweddingtree.in?subject=${encodeURIComponent('New Event Inquiry - ' + f.mood)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <>
      <Topbar />
      <main className="ct">
        <form className="ct-form" onSubmit={send}>
          <div className="eyebrow mono">CONTACT / PUNE</div>
          <h1>Your event starts<br />with <span>one line.</span></h1>

          <div className="ct-moods">
            {moods.map(m => (
              <button type="button" key={m} aria-pressed={f.mood === m} onClick={() => setF({ ...f, mood: m })}>{m}</button>
            ))}
          </div>

          <p className="ct-line">
            Hi, I'm {field('name', 'your name', 'text', true)} and I'm planning a <b>{f.mood.toLowerCase()}</b> on {field('date', 'date', 'date')} for about {field('guests', 'how many', 'number')} guests in {field('place', 'venue or city')}. Write back to me at {field('email', 'your email', 'email', true)}.
          </p>

          <textarea name="idea" value={f.idea} onChange={set} placeholder="Anything else? Tell us the vibe..." aria-label="Your idea" />
          <button className="ct-send">SEND MY PASS ↗</button>
        </form>

        <aside className="ct-side">
          <div className="ct-ticket">
            <div className="ct-top">
              <span className="mono">THE WEDDING TREE PRESENTS</span>
              <h2>{f.mood}</h2>
              <p>Hosted by {f.name || '— — —'}</p>
            </div>
            <div className="ct-info">
              <div><small>DATE</small>{f.date || 'TBA'}</div>
              <div><small>GUESTS</small>{f.guests || '—'}</div>
              <div><small>VENUE</small>{f.place || 'TBA'}</div>
            </div>
            <div className="ct-stub">
              <div className="ct-bars" />
              <span className="mono">ADMIT ONE IDEA</span>
            </div>
          </div>
          <a href="mailto:hello@theweddingtree.in" className="mono">OR JUST EMAIL US ↗</a>
        </aside>
      </main>
      <Footer />
    </>
  );
}