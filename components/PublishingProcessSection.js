import { Check, Phone } from 'lucide-react';
import s from '../styles/BookPublishingNewLp.module.css';

const steps = [
  { title: 'Free consultation', description: 'Tell us about your book. We recommend a package and send a written quote.', promise: 'No obligation', photo: 'A publishing consultant on a video call, with a notebook and coffee on the desk' },
  { title: 'Editing', description: 'Professional editors polish your manuscript and keep your voice.', promise: 'You review every change', photo: 'An edited manuscript with a red pencil and reading glasses' },
  { title: 'Cover and interior', description: 'Designers create your cover and format the book for print and eBook.', promise: 'You approve the look', photo: 'A finished green book, open interior pages and printed cover proofs' },
  { title: 'Publishing', description: 'Your book goes live on the platforms in your package, under your name.', promise: 'You keep every royalty', photo: 'Published books displayed on a bookstore shelf' },
];

export default function PublishingProcessSection() {
  return (
    <section id="how-it-works" className={s.processSection} aria-labelledby="process-heading">
      <div className={s.processContainer}>
        <div className={s.processHeading} data-reveal>
          <div className={s.processEyebrow}><span />HOW IT WORKS<span /></div>
          <h2 id="process-heading">Four steps from manuscript <span>to bookstore</span></h2>
          <p>One team handles the work. You make every decision.</p>
        </div>
        <ol className={s.processGrid}>
          {steps.map((step, index) => (
            <li className={s.processCard} key={step.title} data-reveal>
              <div className={s.processPhoto} style={{ '--photo-position': `${index * 100 / 3}%` }} role="img" aria-label={step.photo} />
              <div className={s.processCardBody}>
                <div className={s.processNumber}>STEP {String(index + 1).padStart(2, '0')}</div>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
                <span className={s.processPromise}><Check size={16} strokeWidth={2.5} aria-hidden="true" />{step.promise}</span>
              </div>
            </li>
          ))}
        </ol>
        <div className={s.processCallout} data-reveal>
          <div><h3>Still writing your book?</h3><p>Our ghostwriters and editors help you finish it. Then we pick up from step 2.</p></div>
          <a href="tel:8882341372" className={s.goldButton}><Phone size={16} strokeWidth={1.8} aria-hidden="true" />Call (888) 234-1372</a>
        </div>
      </div>
    </section>
  );
}
