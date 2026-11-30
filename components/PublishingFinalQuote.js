import { useRef, useState } from 'react';
import s from '../styles/BookPublishingNewLp.module.css';

export default function PublishingFinalQuote() {
  const [status, setStatus] = useState('idle');
  const [error, setError] = useState('');
  const submitting = useRef(false);

  async function submit(event) {
    event.preventDefault();
    if (submitting.current) return;
    const form = event.currentTarget;
    const values = Object.fromEntries(new FormData(form));
    submitting.current = true;
    setStatus('sending');
    setError('');
    try {
      const response = await fetch('/api/lead-capture', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ fullName: values.fullName, email: values.email, phoneNumber: values.phoneNumber, service: 'Book publishing', message: `Manuscript stage: ${values.stage}\nPublication timeframe: ${values.timeframe || 'Not specified'}\nAbout the book: ${values.message || 'Not provided'}\nTerms and privacy accepted: Yes\nSource: /book-publishing-new-lp#final-publishing-quote` }),
      });
      const result = await response.json();
      if (!response.ok || !result.success) throw new Error('Unable to send your request. Please try again or call (888) 234-1372.');
      setStatus('success');
      form.reset();
    } catch {
      setError('Unable to send your request. Please try again or call (888) 234-1372.');
      setStatus('idle');
    } finally {
      submitting.current = false;
    }
  }

  return (
    <section id="final-publishing-quote" className={s.finalQuoteSection} aria-labelledby="final-quote-heading">
      <div className={`${s.container} ${s.finalQuoteGrid}`}>
        <div className={s.finalQuoteCopy} data-reveal>
          <div className={s.finalQuoteEyebrow}><span />READY WHEN YOU ARE</div>
          <h2 id="final-quote-heading">Your book, professionally published. <span>Start with a free quote.</span></h2>
          <ul className={s.finalQuoteBenefits}>
            <li>A free manuscript review and written plan with your package, price and schedule</li>
            <li>Packages from $490, with scope and fees agreed before work begins</li>
            <li>You keep 100% ownership and approve every stage</li>
          </ul>
          <a className={s.finalQuotePhone} href="tel:8882341372">Or call (888) 234-1372, 6am–6pm PT</a>
          <p className={s.finalQuoteSchedule}>Have a target publication date? Share it during your consultation so we can discuss a realistic schedule.</p>
        </div>
        <div className={s.finalQuoteCard} data-reveal>
          <h3>Get a Free Publishing Quote</h3>
          {status === 'success' ? <div className={s.finalQuoteSuccess} role="status"><h4>Thank you for your request!</h4><p>A consultant will be in touch to review your book and discuss your publishing plan.</p></div> : (
            <form onSubmit={submit} aria-label="Request a free publishing quote" aria-busy={status === 'sending'}>
              <div className={s.finalQuoteFields}>
                <label htmlFor="final-quote-name">Full name<input id="final-quote-name" name="fullName" autoComplete="name" placeholder="Your name" required /></label>
                <label htmlFor="final-quote-email">Email address<input id="final-quote-email" name="email" type="email" autoComplete="email" placeholder="you@example.com" required /></label>
                <label className={s.finalQuoteFull} htmlFor="final-quote-phone">Phone number<input id="final-quote-phone" name="phoneNumber" type="tel" autoComplete="tel" placeholder="000 000 0000" minLength={7} required /></label>
                <label className={s.finalQuoteFull} htmlFor="final-quote-stage">Where is your manuscript?<select id="final-quote-stage" name="stage" defaultValue="" required><option value="" disabled>Select your stage</option>{['Still writing', 'First draft complete', 'Ready for editing', 'Edited and ready to publish', 'Already published'].map(stage => <option key={stage}>{stage}</option>)}</select></label>
                <label className={s.finalQuoteFull} htmlFor="final-quote-timeframe"><span>When do you want to publish? <span className={s.finalOptional}>(optional)</span></span><select id="final-quote-timeframe" name="timeframe" defaultValue=""><option value="" disabled>Select a timeframe</option>{['As soon as possible', 'Within 3 months', 'Within 6 months', 'Within 12 months', 'Not sure yet'].map(timeframe => <option key={timeframe}>{timeframe}</option>)}</select></label>
                <label className={s.finalQuoteFull} htmlFor="final-quote-book"><span>Tell us about your book <span className={s.finalOptional}>(optional)</span></span><textarea id="final-quote-book" name="message" rows={4} placeholder="e.g. A 60,000-word memoir about growing up in Ohio. The draft is finished and I'd like paperback and eBook by next spring." /></label>
              </div>
              <label className={s.finalQuoteConsent} htmlFor="final-quote-consent"><input id="final-quote-consent" name="consent" type="checkbox" defaultChecked required /><span>You agree to our <a href="/terms-and-conditions">Terms and Conditions</a> and <a href="/privacy-policy">Privacy Policy</a>. Please review them carefully.</span></label>
              {error && <p className={s.finalQuoteError} role="alert">{error}</p>}
              <button className={s.finalQuoteSubmit} type="submit" disabled={status === 'sending'}>{status === 'sending' ? 'Sending…' : 'Get My Free Quote →'}</button>
            </form>
          )}
          <p className={s.finalQuotePrivacy}>By submitting, you agree to be contacted about your enquiry and to our <a href="/privacy-policy">privacy policy</a>.</p>
          <p className={s.finalQuoteConfidential}>No obligation. Your manuscript stays confidential.</p>
        </div>
      </div>
    </section>
  );
}
