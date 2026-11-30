import s from '../styles/BookPublishingNewLp.module.css';

const reviews = [
  {
    service: 'Book Publishing', date: 'Jun 2026', dateTime: '2026-06',
    headline: 'They handled everything from ISBN registration to distribution setup across major platforms.',
    text: 'Publishing my first book felt overwhelming until I found Books Publishing Service. I felt guided every step of the way.',
    name: 'James Whitfield', location: 'Charlotte, North Carolina', initials: 'JW',
  },
  {
    service: 'Book Cover Design', date: 'Jul 2026', dateTime: '2026-07',
    headline: 'They did three rounds of revisions without any complaints.',
    text: 'I gave them a brief description of my thriller novel and a few reference images, and what they came back with was better than anything I had imagined. The final product looks completely professional.',
    name: 'Derek Fontaine', location: 'Nashville, Tennessee', initials: 'DF',
  },
  {
    service: 'Book Publishing', date: 'Sep 2026', dateTime: '2026-09',
    headline: 'The editing process was thorough, and the final product exceeded every expectation I had.',
    text: "From the very first consultation, they were professional and attentive to my vision. My debut novel is now on shelves and I couldn't be prouder.",
    name: 'Margaret Holloway', location: 'Austin, Texas', initials: 'MH',
  },
];

export default function PublishingReviewsSection() {
  return (
    <section id="author-reviews" className={s.reviewsSection} aria-labelledby="reviews-heading">
      <div className={s.container}>
        <div className={s.reviewsHeading} data-reveal>
          <div className={s.reviewsEyebrow}><span />AUTHOR REVIEWS</div>
          <h2 id="reviews-heading">Authors who published with us</h2>
        </div>
        <div className={s.reviewsGrid}>
          {reviews.map(review => (
            <figure className={s.reviewCard} key={review.name} data-reveal>
              <div className={s.reviewMeta}><span className={s.reviewQuoteMark} aria-hidden="true">&quot;</span><span>{review.service} · <time dateTime={review.dateTime}>{review.date}</time></span></div>
              <blockquote className={s.reviewQuote}><h3>&quot;{review.headline}&quot;</h3><p>{review.text}</p></blockquote>
              <figcaption className={s.reviewAuthor}>
                <span className={s.reviewAvatar} aria-hidden="true">{review.initials}</span>
                <div><span className={s.reviewAuthorName}>{review.name}</span><span className={s.reviewLocation}>{review.location}</span></div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
