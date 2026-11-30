import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';
import s from '../styles/BookPublishingNewLp.module.css';

const questions = [
  ['Who are your services for?', 'Independent authors who want to self-publish with professional support, whether it is your first book or your next one. You keep control of your book and work with one team for editing, design, formatting and distribution.'],
  ['Do I keep my rights, accounts and royalties?', 'Yes. You keep your rights and royalties, and publishing accounts are set up in your name. You approve each stage before your book goes live.'],
  ['Who owns the ISBN?', 'Standard, Expert, Premium and Enterprise packages include ISBN + barcode (2X). Your consultant will explain the ISBN registration and imprint details in your written proposal.'],
  ['What happens if Books Publishing Service misses my publication date?', 'Each stage is dated in your publishing plan. If a date needs to change, your project manager will discuss the reason and an updated schedule with you. The written agreement sets out the terms for your project.'],
  ['What does "within scope" mean?', 'It means the services, deliverables and revisions agreed in your written proposal. Extra services or changes outside that agreement are discussed and quoted separately before work begins.'],
  ["What if my manuscript isn't finished?", 'Our ghostwriters and editors can help you finish your manuscript first. Tell us where you are in the writing process so your consultant can recommend the right support.'],
  ['What happens after I submit the form?', 'A consultant replies within 1 business day, during 6am–6pm PT, to review your book and discuss your goals. You receive a written proposal with the recommended scope, fee and schedule before you decide.'],
  ['What are the cancellation and refund terms?', <>You can request a full refund before work begins. Review the cancellation and refund provisions in your written agreement before signing. See the <a href="/terms-and-conditions">full terms</a> for more details.</>],
];

export default function PublishingFaqSection() {
  return (
    <section id="publishing-faqs" className={s.faqSection} aria-labelledby="faq-heading">
      <div className={s.container}>
        <div className={s.faqHeading} data-reveal>
          <div className={s.faqEyebrow}><span />FAQS</div>
          <h2 id="faq-heading">Questions authors ask before they start</h2>
        </div>
        <div className={s.faqList}>
          {questions.map(([question, answer], index) => (
            <details key={question} name="publishing-faq" className={s.faqItem} open={index === 0} onToggle={() => ScrollTrigger.refresh()}>
              <summary><h3>{question}</h3><span className={s.faqIndicator} aria-hidden="true" /></summary>
              <div className={s.faqAnswer}><p>{answer}</p></div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
