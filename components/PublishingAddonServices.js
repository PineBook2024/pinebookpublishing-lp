import s from '../styles/BookPublishingNewLp.module.css';

const services = [
  ['Ghostwriting', 'A professional writer turns your idea and notes into a full manuscript.'],
  ['Editing and proofreading', 'Developmental, line and copy editing that keeps your voice.'],
  ['Cover design', 'Genre-appropriate covers for print and eBook.'],
  ['Interior formatting', 'Print-ready and eBook files that pass retailer checks.'],
  ['Book illustration', "Custom artwork for children's and illustrated books."],
  ['Audiobook production', 'Narrator casting and ACX-ready files for Audible.'],
  ['Publishing setup', 'Store accounts, listings and pricing set up in your name.'],
  ['ISBN and copyright', 'ISBN assignment and copyright registration, explained step by step.'],
  ['Author website', 'A site to present you and your books to readers.'],
  ['Book video trailer', 'A short promotional trailer for social and ads.'],
  ['Book marketing', 'Review copies, cover reveals and launch campaigns.'],
];

export default function PublishingAddonServices() {
  return (
    <section className={s.addonSection} aria-labelledby="addon-heading">
      <div className={s.container}>
        <div className={s.addonHeading} data-reveal>
          <div className={s.addonEyebrow}><span />ADD-ON SERVICES</div>
          <h2 id="addon-heading">Need one service, not a package?</h2>
        </div>
        <div className={s.addonGrid} data-reveal>
          {services.map(([title, description]) => (
            <div className={s.addonCell} key={title}><h3>{title}</h3><p>{description}</p></div>
          ))}
          <a className={`${s.addonCell} ${s.addonCta}`} href="#publishing-quote"><h3>Ask about add-ons →</h3><p>Mention it in your quote request.</p></a>
        </div>
      </div>
    </section>
  );
}
