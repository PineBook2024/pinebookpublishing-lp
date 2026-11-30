import { useRef } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { bookCoverPaths } from '../data/publishingPortfolioCovers';
import s from '../styles/BookPublishingNewLp.module.css';

const captions = {
  'Christopher Allen PB.jpg': ['Vetting the Book of Enoch', 'Christopher Allen'],
  'Kyle Climer 4.jpg': ['Cataclysm: The Rise of Teatrie', 'K. C. Climer'],
  'Max Miller Paper back Amazon-01.jpg': ['Genesis', 'Max O. Miller'],
  'Reginald Wade PB B&N.jpg': ['An Uncivilized State', 'Reginald Wade'],
  'Stewart BC 8.jpg': ['Stewart, BC History', 'Robert A. Eckess'],
  'Time & The River 7.jpg': ['Time and the River', 'Rosetta Khalideen'],
};
const books = bookCoverPaths.map((src, index) => {
  const [title, author] = captions[src.split('/').pop()] || [`Book cover ${index + 1}`, 'Book cover portfolio'];
  return { src, title, author };
});

export default function PublishingPortfolioSlider() {
  const track = useRef(null);
  function slide(direction) {
    const element = track.current;
    if (!element) return;
    const distance = element.firstElementChild.getBoundingClientRect().width + parseFloat(getComputedStyle(element).columnGap);
    const end = element.scrollWidth - element.clientWidth;
    let target = element.scrollLeft + direction * distance;
    if (direction > 0 && element.scrollLeft >= end - 2) target = 0;
    if (direction < 0 && element.scrollLeft <= 2) target = end;
    element.scrollTo({ left: target, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
  }
  return (
    <section id="portfolio" className={s.portfolio} aria-labelledby="portfolio-heading" aria-roledescription="carousel">
      <div className={s.container}>
        <div className={s.portfolioHeading} data-reveal>
          <div><div className={s.portfolioEyebrow}><span />PORTFOLIO</div><h2 id="portfolio-heading">Books our authors published, live<br className={s.portfolioBreak} /> in stores now</h2><p>Explore our book cover portfolio. Select a cover to see the finished design.</p></div>
          <div className={s.portfolioControls}><button type="button" aria-label="Previous books" aria-controls="published-books" onClick={() => slide(-1)}><ArrowLeft size={19} strokeWidth={1.5} /></button><button type="button" aria-label="Next books" aria-controls="published-books" onClick={() => slide(1)}><ArrowRight size={19} strokeWidth={1.5} /></button></div>
        </div>
        <div id="published-books" className={s.bookTrack} ref={track} tabIndex={0} role="group" aria-label="Published books. Use arrow keys or swipe to browse." onKeyDown={(event) => { if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') { event.preventDefault(); slide(event.key === 'ArrowLeft' ? -1 : 1); } }}>
          {books.map(book => <a className={s.bookCard} key={book.src} href={book.src} target="_blank" rel="noopener noreferrer" aria-label={`${book.title} - view cover (opens in a new tab)`}><div className={`${s.bookCover} ${s.containedCover}`}><img src={book.src} alt={book.title} width={220} height={295} loading="lazy" decoding="async" /></div><div className={s.bookDetails}><h3>{book.title}</h3><p>{book.author}</p></div></a>)}
        </div>
      </div>
    </section>
  );
}
