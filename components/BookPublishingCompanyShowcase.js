import BookPublishingCompanyCta from "./BookPublishingCompanyCta";
import { useRef } from "react";
import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import styles from "../pages/book-publishing-company/BookPublishingCompany.module.css";

const stories = [
  { title: "Angel of Death", author: "Mark E. Hammond", image: "/brand-img/MarkEHammondCaseStudy/Mark E Hammond Book Mockup 01.webp", href: "/case-studies/mark-e-hammond-angel-of-death", description: "A supernatural thriller shaped through publishing, author branding, and long-term marketing." },
  { title: "Jesus & Rodeo", author: "Jo Alexander", image: "/brand-img/jo_alexender/Jo Alexander Book Mockup 01.webp", href: "/case-studies/jo-alexander-jesus-rodeo", description: "A faith-based children's book brought to market with editorial support, publishing, and branding." },
  { title: "Universe Within You", author: "Jerimy Des", image: "/brand-img/CaseStudy Jerimybell/Jerimybell Book Mockup 01.webp", href: "/case-studies/jerimy-des-universe-within-you", description: "A personal development book launched with expert publishing, website development, and media outreach." },
  { title: "Stellar Leadership: Igniting Excellence Beyond the C-Suite", author: "Dr. Avis D. Dickey", image: "/brand-img/Avis Deskey Book Mockup 01.png", href: "/case-studies/avis-dickey-leadership", description: "A professionally published business leadership book supported by strategic branding and audience engagement campaigns." },
  { title: "Justice Died at Dawn", author: "Viktor Ujkic", image: "/images/Viktor Ujkic Case Study Assetts/Viktor Ujkic Book Mockup 01.png", href: "/case-studies/viktor-ujkic-justice", description: "A debut crime thriller brought to readers through strategic publishing, a dedicated author website, and multi-platform audience growth." },
];

export default function BookPublishingCompanyShowcase({ onOpenPlan, onOpenChat }) {
  const storiesRef = useRef(null);
  const slideStories = (direction) => {
    const track = storiesRef.current;
    if (!track) return;
    const card = track.firstElementChild;
    const distance = card.getBoundingClientRect().width + parseFloat(getComputedStyle(track).columnGap);
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    track.scrollBy({ left: direction * distance, behavior: reducedMotion ? "auto" : "smooth" });
  };
  return (
    <>
      <section id="portfolio" className={styles.showcaseSection} aria-labelledby="billboard-title">
        <div className={styles.showcaseInner}>
          <div className={styles.portfolioEyebrow}><span />A Bigger Stage for Your Book</div>
          <h2 id="billboard-title">NY TIMES SQUARE BILLBOARD REVEALS</h2>
          <p className={styles.showcaseIntro}>Every book deserves a big celebration. Take a look at how we've helped our authors celebrate their book launches right in the heart of Times Square!</p>
          <div className={styles.billboardGrid}>
            {[1, 2].map((number) => (
              <div className={styles.billboardCard} key={number}>
                <video controls playsInline preload="metadata" aria-label={`Times Square billboard reveal ${number}`}>
                  <source src={`/brand-img/videos/video-board-${number}.mp4`} type="video/mp4" />
                  Your browser does not support video playback.
                </video>
                <span>Times Square Billboard Reveal {number}</span>
              </div>
            ))}
          </div>
        </div>
        <BookPublishingCompanyCta onOpenPlan={onOpenPlan} onOpenChat={onOpenChat} />
      </section>

      <section className={`${styles.showcaseSection} ${styles.showcaseTint}`} aria-labelledby="signing-title">
        <div className={styles.showcaseInner}>
          <div className={styles.portfolioEyebrow}><span />Meet the Readers</div>
          <h2 id="signing-title">EXCLUSIVE BOOK SIGNING EVENTS</h2>
          <div className={styles.signingGrid}>
            {["01", "02", "03", "05", "06", "07"].map((number, index) => (
              <div className={styles.signingCard} key={number}>
                <img src={`/images/Img%20${number}.jpg`} alt={`Author meeting readers at book signing event ${index + 1}`} width="600" height="360" loading="lazy" />
              </div>
            ))}
          </div>
        </div>
        <BookPublishingCompanyCta onOpenPlan={onOpenPlan} onOpenChat={onOpenChat} />
      </section>

      <section className={styles.showcaseSection} id="case-studies" aria-labelledby="success-stories-title">
        <div className={styles.showcaseInner}>
          <div className={styles.portfolioEyebrow}><span />Case Studies</div>
          <h2 id="success-stories-title">RECENT AUTHOR SUCCESS STORIES</h2>
          <div ref={storiesRef} id="company-case-studies-slider" className={styles.successSlider} role="region" aria-label="Author success stories" tabIndex={0}>
            {stories.map((story) => (
              <Link href={story.href} className={styles.successCard} key={story.href}>
                <div className={styles.successImage}><img src={story.image} alt={`${story.title} by ${story.author}`} width="600" height="500" loading="lazy" /></div>
                <div className={styles.successContent}>
                  <span>{story.author}</span>
                  <h3>{story.title}</h3>
                  <p>{story.description}</p>
                  <strong>Read case study <ArrowRight size={16} aria-hidden="true" /></strong>
                </div>
              </Link>
            ))}
          </div>
          <div className={styles.successControls}>
            <button type="button" onClick={() => slideStories(-1)} aria-label="Previous case study" aria-controls="company-case-studies-slider"><ChevronLeft size={22} aria-hidden="true" /></button>
            <button type="button" onClick={() => slideStories(1)} aria-label="Next case study" aria-controls="company-case-studies-slider"><ChevronRight size={22} aria-hidden="true" /></button>
          </div>
        </div>
        <BookPublishingCompanyCta onOpenPlan={onOpenPlan} onOpenChat={onOpenChat} />
      </section>
    </>
  );
}
