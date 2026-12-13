import { useState } from 'react';
import { Send, Mail, Linkedin, Github, Heart, Download, Copy, Check, CalendarDays, Loader2, CircleCheck, MapPin } from 'lucide-react';
import { Reveal } from '../components/Reveal';
import { Tape } from '../components/Scrap';
import { profile } from '../data/profile';
import { buildMailto, MAX } from '../lib/mailto';
import { track } from '../lib/analytics';
import { BOOKING_URL, PROVIDER, sendMessage } from '../lib/contact';

export const Closing = () => {
  const empty = { name: '', email: '', company: '', message: '', botcheck: false };
  const [form, setForm] = useState(empty);
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [sentTo, setSentTo] = useState('');
  const [copied, setCopied] = useState(false);

  // With a Web3Forms key the message is emailed directly; otherwise fall back to the mail app.
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('sending');
    const res = await sendMessage(form);
    track('contact_submit', { method: PROVIDER, ok: res.ok, has_company: Boolean(form.company) });
    if (res.ok) {
      setSentTo(form.email);
      setForm(empty);
      setStatus('sent');
    } else {
      setStatus('error');
    }
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      track('copy_email');
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.assign(`mailto:${profile.email}`);
    }
  };

  const field =
    'w-full px-4 py-3 bg-white/90 border-2 border-coffee/15 rounded-lg font-sans text-base text-coffee placeholder:text-coffee/60 focus:border-terracotta focus:ring-4 focus:ring-terracotta/15 focus:outline-none transition';
  const label = 'block font-handwritten text-xl text-coffee mb-1';

  return (
    <section id="contact" className="section-container !min-h-0 relative overflow-hidden pb-40 sm:pb-24">
      <div className="absolute inset-0 -z-10">
        <img src="/images/footer-bg.webp" alt="" className="w-full h-full object-cover opacity-35" />
        <div className="absolute inset-0 bg-gradient-to-t from-paper via-paper/80 to-paper" />
      </div>

      <Reveal className="text-center mb-12 max-w-2xl mx-auto">
        <span className="inline-block px-4 py-1 rounded-full text-sm font-typewriter mb-4 bg-white/90 text-terracotta shadow-sm">
          Let's talk
        </span>
        <h2 className="text-4xl md:text-5xl font-marker text-coffee mb-4">Hiring? Collaborating? Just curious?</h2>
        <p className="text-lg font-sans text-coffee/85">
          Leave a note below and it lands straight in my inbox.
        </p>
      </Reveal>

      <Reveal className="max-w-5xl mx-auto">
        <div className="relative grid grid-cols-1 md:grid-cols-[0.85fr_1.15fr] gap-8 md:gap-6 items-start">
          {/* Postcard: who I am + quick links */}
          <div className="relative bg-white rounded-md shadow-sticky p-6 sm:p-7 md:-rotate-2 md:mt-8">
            <Tape kind="kraft" className="-top-3 left-8 !w-20 !h-6" rotate={-6} />
            <div className="absolute top-5 right-5 w-14 h-16 rounded-sm border-2 border-dashed border-terracotta/40 bg-terracotta/5 flex items-center justify-center rotate-6 text-2xl" aria-hidden>
              ✉️
            </div>
            <p className="font-typewriter text-[11px] tracking-widest text-coffee/80 uppercase">Postcard from</p>
            <h3 className="text-3xl font-marker text-coffee mt-1 pr-16">{profile.name}</h3>
            <p className="font-handwritten text-xl leading-snug text-terracotta mt-2">{profile.headline}</p>

            <ul className="mt-5 space-y-2 font-sans text-sm text-coffee/85">
              <li className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-sage-ink" aria-hidden /> {profile.availability}
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-terracotta" /> {profile.location}
              </li>
            </ul>

            <button
              onClick={copyEmail}
              className="mt-5 flex items-center justify-between gap-3 w-full px-4 py-3 bg-paper/60 border border-paper-dark/40 rounded-lg text-left hover:-translate-y-0.5 transition-transform"
              aria-label={copied ? 'Email copied' : `Copy email ${profile.email}`}
            >
              <span className="flex items-center gap-3 font-sans text-sm sm:text-base text-coffee min-w-0">
                <Mail className="w-5 h-5 shrink-0 text-terracotta" /> <span className="truncate">{profile.email}</span>
              </span>
              {copied ? (
                <span className="flex items-center gap-1 text-xs font-sans text-sage-ink shrink-0"><Check className="w-4 h-4" /> Copied</span>
              ) : (
                <Copy className="w-4 h-4 shrink-0 text-coffee/80" />
              )}
            </button>

            <div className="grid grid-cols-3 gap-3 mt-3">
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="flex flex-col items-center gap-1 py-3 bg-paper/60 border border-paper-dark/40 rounded-lg hover:-translate-y-0.5 transition-transform text-coffee">
                <Linkedin className="w-5 h-5" /> <span className="text-xs font-sans">LinkedIn</span>
              </a>
              <a href={profile.github} target="_blank" rel="noopener noreferrer" className="flex flex-col items-center gap-1 py-3 bg-paper/60 border border-paper-dark/40 rounded-lg hover:-translate-y-0.5 transition-transform text-coffee">
                <Github className="w-5 h-5" /> <span className="text-xs font-sans">GitHub</span>
              </a>
              <a href={profile.resume} target="_blank" rel="noopener" className="flex flex-col items-center gap-1 py-3 bg-terracotta text-white rounded-lg hover:-translate-y-0.5 transition-transform">
                <Download className="w-5 h-5" /> <span className="text-xs font-sans">Résumé</span>
              </a>
            </div>

            {BOOKING_URL && (
              <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className="mt-3 w-full flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-coffee text-cream font-sans text-sm font-semibold hover:bg-coffee/85">
                <CalendarDays className="w-4 h-4" /> Book a 20-min call
              </a>
            )}
          </div>

          {/* Letter: the message form on lined paper */}
          <div className="relative paper-lined-margin rounded-md shadow-2xl pl-12 pr-5 sm:pl-14 sm:pr-8 pt-9 pb-7 md:rotate-1">
            <Tape kind="pink" className="-top-3 right-10 !w-24 !h-6" rotate={5} />
            <h3 className="font-marker text-2xl sm:text-3xl text-coffee">Write me a message ✍️</h3>

            <form
              onSubmit={handleSubmit}
              onFocus={() => document.body.classList.add('is-typing')}
              onBlur={() => document.body.classList.remove('is-typing')}
              className="mt-4"
              aria-describedby="form-status"
            >
              {status === 'sent' ? (
                <div className="flex flex-col items-center justify-center text-center py-10 menu-in" role="status" id="form-status">
                  <CircleCheck className="w-14 h-14 text-sage-ink mb-3" />
                  <h4 className="font-marker text-2xl text-coffee">Message sent!</h4>
                  <p className="font-sans text-coffee/85 mt-2">Thank you, I’ll reply to <b>{sentTo}</b> soon.</p>
                  <button type="button" onClick={() => setStatus('idle')} className="mt-4 text-sm font-sans text-terracotta underline">
                    Send another message
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  <p className="font-handwritten text-2xl text-coffee">Dear Sneha,</p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <label className="block">
                      <span className={label}>My name is</span>
                      <input required maxLength={MAX.name} autoComplete="name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className={field} placeholder="Your name" />
                    </label>
                    <label className="block">
                      <span className={label}>Reply to me at</span>
                      <input required type="email" maxLength={120} autoComplete="email" inputMode="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className={field} placeholder="you@company.com" />
                    </label>
                  </div>
                  <label className="block">
                    <span className={label}>I work at <span className="text-coffee/80">(optional)</span></span>
                    <input maxLength={MAX.company} autoComplete="organization" value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} className={field} placeholder="Company or college" />
                  </label>
                  <label className="block">
                    <span className={label}>and I wanted to say…</span>
                    <textarea required minLength={10} maxLength={MAX.message} rows={5} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className={`${field} resize-y min-h-[120px]`} placeholder="Tell me about the role, project or idea" />
                  </label>
                  {/* Honeypot: hidden from people, tempting to bots. */}
                  <input type="checkbox" name="botcheck" tabIndex={-1} aria-hidden className="hidden" checked={form.botcheck} onChange={(e) => setForm({ ...form, botcheck: e.target.checked })} />
                  <button
                    type="submit"
                    disabled={status === 'sending'}
                    className="w-full flex items-center justify-center gap-2 px-6 py-3.5 bg-terracotta text-white rounded-lg font-sans font-semibold shadow-sticky hover:bg-terracotta/90 hover:-translate-y-0.5 transition-transform disabled:opacity-70 disabled:translate-y-0"
                  >
                    {status === 'sending' ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
                    {status === 'sending' ? 'Sending…' : 'Send message'}
                  </button>
                  <p id="form-status" role={status === 'error' ? 'alert' : undefined} className={`text-sm font-sans text-center ${status === 'error' ? 'text-terracotta' : 'text-coffee/80'}`}>
                    {status === 'error' ? (
                      <>
                        Couldn’t send just now. Please{' '}
                        <a className="underline font-semibold" href={buildMailto(profile.email, form)}>
                          email me directly
                        </a>{' '}
                        instead, your message is already filled in.
                      </>
                    ) : (
                      'Goes straight to my inbox. I usually reply within a day.'
                    )}
                  </p>
                </div>
              )}
            </form>
          </div>
        </div>
      </Reveal>

      <footer className="mt-20 text-center">
        <p className="flex items-center justify-center gap-2 text-sm font-sans text-coffee/80">
          Made with <Heart className="w-4 h-4 text-terracotta fill-terracotta" /> by {profile.name}
        </p>
        <p className="text-xs font-typewriter text-coffee/80 mt-2">© {new Date().getFullYear()} · React, Tailwind & lots of chai</p>
        {import.meta.env.VITE_GA_ID && <p className="text-xs font-sans text-coffee/80 mt-1">This site counts visits with Google Analytics (no ads, no personal data). Browsers with “Do Not Track” are not counted.</p>}
      </footer>
    </section>
  );
};
