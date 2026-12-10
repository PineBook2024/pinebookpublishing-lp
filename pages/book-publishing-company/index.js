import Head from "next/head";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, Book, Check, ChevronLeft, ChevronRight, Clock3, Gift, Globe2, Headphones, Loader, LockKeyhole, Menu, MessageCircle, PenLine, Phone, Play, Rocket, Search, Shield, Volume2, X } from "lucide-react";
import BrandFooterBook from "../components/BrandFooterBook";
import styles from "./BookPublishingCompany.module.css";

const navigation = [
  ["Our Client Reviews", "#written-reviews"],
  ["Services", "#services"],
  ["Packages", "#packages"],
  ["How it works", "#how-it-works"],
  ["FAQ", "#faq"],
];

const benefits = [
  "You keep your book rights and receive 100% of the royalties.",
  "We'll design your cover and book interior to suit your genre.",
  "We'll also take care of Amazon keywords, categories, A+ Content and ads.",
];

const publishedCovers = [
  [39, "Healing in Africa", "Edited by Edward Agbai et al.", "HEALTH & WELLNESS"],
  [31, "Warring From the Standpoint of the Throne Room", "Margelee Hylton-Benjamin", "FAITH & SPIRITUALITY"],
  [16, "Isaac Adaka Boro", "Mondy S. Gold", "BIOGRAPHY & HISTORY"],
  [20, "Embracing My Grace Place", "S. Grace Love", "FAITH & SPIRITUALITY"],
  [7, "Two Worlds One Family", "Felicia J. Kenny", "CHILDREN'S BOOKS"],
  [18, "Fearless Friendships", "Philip A. Grimes, PhD", "PERSONAL GROWTH"],
  [37, "My Journey Vol. 1", "John M. Suits", "MEMOIR"],
  [40, "Elephant Seal Beach", "Peter Hemming", "NATURE & WILDLIFE"],
  [10, "Jesus and Rodeo", "Jo Alexander", "CHILDREN'S BOOKS"],
  [25, "The Broken Road to Redemption", "Andrew G. Robbins", "MEMOIR"],
  [12, "Anything for Her", "B. R. Lukey", "FICTION"],
  [6, "The Cocktail Playbook", "Zach Berger", "FOOD & DRINK"],
  [19, "Is That All There Is?", "Debra J. Benner", "MEMOIR & SPIRITUALITY"],
  [24, "The Inheritance", "Peter C. Ricci", "MYSTERY & FICTION"],
].map(([number, title, author, category]) => ({
  src: `/brand-img/new-lp/book-covers/new-book-covers/${number}.jpg`,
  title,
  author,
  category,
}));

const authorTestimonials = [
  {
    name: "Stacey L. Joiner",
    book: "Rising 2 B'Come",
    description: "Stacey shares her publishing experience.",
    poster: "/brand-img/book-publishing-company/testimonials/v4-poster.jpg",
    videoUrl: "/images/v4.mp4",
  },
  {
    name: "Edward Agbai",
    book: "The 2023 Elections in Nigeria",
    description: "Edward shares his publishing experience.",
    poster: "/brand-img/book-publishing-company/testimonials/v1-poster.jpg",
    videoUrl: "/images/v1.mp4",
  },
  {
    name: "Pamela Harry",
    book: "I Am a BOY | I Am a GIRL",
    description: "Pamela shares her children's books and her experience.",
    poster: "/brand-img/book-publishing-company/testimonials/v6-poster.jpg",
    videoUrl: "/images/v6.mp4",
  },
  {
    name: "Lesvi Ferrel",
    book: "Author video testimonial",
    description: "Lesvi shares her publishing experience.",
    poster: "/brand-img/book-publishing-company/testimonials/v5-poster.jpg",
    videoUrl: "/images/v5.mp4",
  },
  {
    name: "Katie Loftis",
    book: "Thorns Are More Deadly",
    description: "Katie shares her book and her publishing experience.",
    poster: "/brand-img/book-publishing-company/testimonials/v3-poster.jpg",
    videoUrl: "/images/v3.mp4",
  },
];

const publishingPackages = [
  {
    name: "Rapid Publishing",
    description: "The fastest route to a live Amazon listing.",
    platform: "Amazon KDP",
    platformDescription: "The single largest book retailer in the world.",
    features: [
      "eBook, paperback and hardcover",
      "Proofreading",
      "Editing",
      "Formatting",
      "Book cover design",
      "Finalized digital files",
      "Shared Project Manager",
    ],
    action: "See if this fits",
  },
  {
    name: "Professional Publishing",
    description: "A fully produced book, listed across the major stores.",
    badge: "MOST POPULAR",
    platform: "The top 6 platforms",
    platformDescription: "Amazon Kindle, Barnes & Noble and four more.",
    features: [
      "eBook, paperback and hardcover",
      "Proofreading",
      "Editing",
      "Formatting",
      "Typesetting and layout set to publishing standards",
      "Author and book profiles",
      "Book cover design",
      "ISBN and barcode",
      "Retail distribution setup",
      "Keywords and categories",
      "Dedicated project manager",
    ],
    action: "Talk this through",
    featured: true,
  },
  {
    name: "Premium Publishing",
    description: "Everything produced, everywhere listed, and a launch plan.",
    badge: "WIDEST REACH",
    platform: "20+ bestselling platforms",
    platformDescription: "Every store that matters for your genre.",
    features: [
      "eBook, paperback and hardcover",
      "Proofreading",
      "Developmental editing",
      "Formatting",
      "Typesetting and layout set to publishing standards",
      "Author and book profiles",
      "Book cover design",
      "ISBN and barcode",
      "Wide distribution setup",
      "A+ content and ads",
      "Launch plan",
    ],
    action: "Start the conversation",
  },
];

const writtenReviews = [
  {
    label: "PROJECT SUPPORT & COMMUNICATION",
    quote: "I had a very positive experience working with Pine Book Writing. My Project Manager, Rex Brown, was very knowledgeable and professional. He was also very patient, kind and answered all my emails and texts in a timely manner. I was very satisfied with the whole process and I love my book! I highly recommend Pine Book Writing.",
    author: "Joanne Miller",
    featured: true,
  },
  {
    label: "A PROFESSIONAL TEAM",
    quote: "Their team was professional, supportive...",
    author: "Wenston Gimme",
  },
  {
    label: "ILLUSTRATIONS & ATTENTION TO DETAIL",
    quote: "I was very particular about the illustrations for my book and they worked with me diligently to apply my requests to the illustrator. And everything went smoothly and worked out beautifully",
    author: "Terri Oblack",
  },
  {
    label: "GUIDANCE THROUGH PUBLISHING",
    quote: "Her guidance through the process of editing, creating illustrations, and finally publishing a book has been fantastic. She is patient, knowledgeable, and flexible.",
    author: "Dr. Bonny Porter",
  },
];

const publishingChallenges = [
  {
    title: "Getting Your Book on Amazon",
    description: "Amazon KDP asks for trim size, ISBNs, keywords, categories and pricing. First-time authors may find the setup confusing at first.",
    icon: "kdp",
  },
  {
    title: "Getting the Cover and Pages Ready",
    description: "Your cover should suit its genre, while fonts, spacing, margins and layout should work well in print and digital formats",
    icon: "cover",
  },
  {
    title: "Getting Your Book in Front of Readers",
    description: " Listing your book doesn't guarantee readers will find it. Your description, keywords, categories and marketing all help them discover it.",
    icon: "launch",
  },
];

const publishingServices = [
  {
    title: "Ghostwriting",
    description: "Have an idea but haven't written the book yet? We help put your ideas into a complete manuscript.",
    icon: PenLine,
  },
  {
    title: "Proofreading",
    description: "We check the manuscript for spelling, grammar, punctuation and other mistakes.",
    icon: Check,
  },
  {
    title: "Typesetting",
    description: "We arrange the text, headings and other page elements for a clean, readable look.",
    icon: Book,
  },
  {
    title: "Layout Adjustment",
    description: "We check margins, spacing, page breaks and alignment, making changes where needed.",
    icon: Loader,
  },
  {
    title: "Formatting",
    description: "We prepare your book files to meet the requirements of your chosen publishing format.",
    icon: Book,
  },
  {
    title: "Cover Design",
    description: "We design a book cover that suits your story, subject and genre.",
    icon: PenLine,
  },
  {
    title: "Cover Adjustment",
    description: "We make changes to the cover based on your feedback before the final version is approved.",
    icon: Check,
  },
  {
    title: "Publishing",
    description: "Once everything is approved, we prepare and submit your book for publication.",
    icon: Rocket,
  },
];

const publishingProcess = [
  {
    title: "Your book",
    description: "We'll ask about your manuscript, the kind of book you've written, and what help you're looking for.",
  },
  {
    title: "The details",
    description: "We'll go through the services, publishing options, and package details so you know what's included before getting started.",
  },
  {
    title: "Get the book ready",
    description: "We work on the agreed services, from editing and proofreading to formatting and cover design. You'll have the opportunity to review the work and share your feedback.",
  },
  {
    title: "Publishing",
    description: "Once the book is finalized, we prepare the publishing files and handle the agreed publishing steps.",
  },
];

const publishingComparison = [
  { feature: "Project coordination", diy: ["cross", "You manage everything"], freelancer: ["cross", "You coordinate each person"], us: ["check", "One publishing team"] },
  { feature: "Editing & proofreading", diy: ["cross", "Handle it yourself or find an editor"], freelancer: ["check", "Hire an editor separately"], us: ["check", "Available through PBP"] },
  { feature: "Cover design", diy: ["cross", "Design it yourself or find a designer"], freelancer: ["check", "Hire a designer separately"], us: ["check", "Professional cover design"] },
  { feature: "Book formatting", diy: ["cross", "Prepare the files yourself"], freelancer: ["check", "Hire a formatter"], us: ["check", "Formatting services available"] },
  { feature: "Publishing", diy: ["cross", "Manage the publishing process yourself"], freelancer: ["check", "Arrange the work and files yourself"], us: ["check", "Publishing support available"] },
  { feature: "Book distribution", diy: ["cross", "Research and select platforms"], freelancer: ["check", "Depends on the services hired"], us: ["check", "Global print-on-demand network"] },
  { feature: "Book marketing", diy: ["cross", "Plan and manage promotion yourself"], freelancer: ["check", "Hire a marketing specialist"], us: ["check", "Separate marketing packages"] },
];

const faqItems = [
  { question: "Can you guarantee bestseller status?", answer: "No one can guarantee bestseller status. We help with your book's cover, keywords, categories and marketing to give it a better chance of reaching readers." },
  { question: "How long does it take to publish?", answer: "A finished manuscript usually takes 6–8 weeks to publish. Books that need ghostwriting can take around 4–6 months." },
  { question: "What if I have already published my book?", answer: "We can help improve an existing book with a new cover, listing updates and marketing. Mention it on the form, and we'll review your current listing during the call." },
  { question: "Do I keep the rights and royalties to my book?", answer: "Yes. Your book belongs to you. You keep the copyright and all royalties from your sales. We never take a share." },
  { question: "Are you affiliated with Amazon?", answer: "No. Pine Book Publishing is an independent publishing company that helps authors publish their books through Amazon KDP." },
  { question: "What genres do you work with?", answer: "We work with fiction, non-fiction, memoirs, biographies, children's books and more. Our team helps with books across a wide range of genres." },
  { question: "Is my manuscript kept confidential?", answer: "Yes. We keep your manuscript and project details private throughout the publishing process." },
];

const contactBenefits = [
  "Editing and proofreading for your manuscript.",
  "Book cover design and interior formatting.",
  "Help with publishing and getting your book distributed.",
];

function ComparisonValue({ value }) {
  const [status, label] = value;
  return (
    <span className={styles.comparisonValue}>
      {status === "check" ? <Check className={styles.comparisonCheck} size={14} aria-hidden="true" /> : status === "cross" ? <X className={styles.comparisonCross} size={14} aria-hidden="true" /> : <span className={styles.comparisonDash} aria-hidden="true">−</span>}
      <span>{label}</span>
    </span>
  );
}

export default function BookPublishingCompanyPage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [formMessage, setFormMessage] = useState("");
  const [finalSubmitting, setFinalSubmitting] = useState(false);
  const [finalFormMessage, setFinalFormMessage] = useState("");
  const [planModalOpen, setPlanModalOpen] = useState(false);
  const [modalSubmitting, setModalSubmitting] = useState(false);
  const [modalMessage, setModalMessage] = useState("");
  const modalTriggerRef = useRef(null);
  const modalPanelRef = useRef(null);
  const modalNameRef = useRef(null);
  const testimonialViewportRef = useRef(null);
  const testimonialVideoRefs = useRef({});
  const [activeTestimonialVideo, setActiveTestimonialVideo] = useState(null);
  const [testimonialArrows, setTestimonialArrows] = useState({ previous: false, next: true });

  const updateTestimonialArrows = () => {
    const viewport = testimonialViewportRef.current;
    if (!viewport) return;
    setTestimonialArrows({
      previous: viewport.scrollLeft > 2,
      next: viewport.scrollLeft + viewport.clientWidth < viewport.scrollWidth - 2,
    });
  };

  const scrollTestimonials = (direction) => {
    const viewport = testimonialViewportRef.current;
    const card = viewport?.querySelector(`.${styles.testimonialCard}`);
    if (!viewport || !card) return;
    viewport.scrollBy({ left: direction * (card.getBoundingClientRect().width + 16), behavior: "smooth" });
  };

  const openChat = () => {
    if (window.$zoho?.salesiq?.floatwindow?.visible) {
      window.$zoho.salesiq.floatwindow.visible("show");
    } else if (window.zE) {
      window.zE("webWidget", "open");
    } else {
      document.getElementById("free-plan")?.scrollIntoView({ behavior: "smooth" });
    }
  };

  const openPlanModal = (event) => {
    event.preventDefault();
    modalTriggerRef.current = event.currentTarget;
    setModalMessage("");
    setPlanModalOpen(true);
  };

  useEffect(() => {
    if (!planModalOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const focusFrame = requestAnimationFrame(() => modalNameRef.current?.focus());
    const handleModalKeyDown = (event) => {
      if (event.key === "Escape") {
        setPlanModalOpen(false);
        return;
      }
      if (event.key !== "Tab") return;
      const focusable = Array.from(modalPanelRef.current?.querySelectorAll('a[href], button:not([disabled]), input:not([disabled])') || []);
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", handleModalKeyDown);
    return () => {
      cancelAnimationFrame(focusFrame);
      document.removeEventListener("keydown", handleModalKeyDown);
      document.body.style.overflow = previousOverflow;
      modalTriggerRef.current?.focus();
    };
  }, [planModalOpen]);

  const submitPlan = async (event, formKind = "hero") => {
    event.preventDefault();
    const setBusy = formKind === "modal" ? setModalSubmitting : formKind === "final" ? setFinalSubmitting : setSubmitting;
    const setMessage = formKind === "modal" ? setModalMessage : formKind === "final" ? setFinalFormMessage : setFormMessage;
    setBusy(true);
    setMessage("");

    const form = event.currentTarget;
    const fields = new FormData(form);
    try {
      const response = await fetch("/api/lead-capture", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: fields.get("name"),
          email: fields.get("email"),
          phoneNumber: fields.get("phone"),
          message: fields.get("message") || "Requested a free publishing plan from the popup.",
          service: formKind === "modal" ? "Book publishing company free plan popup" : formKind === "final" ? "Book publishing company strategy call" : "Book publishing company free plan",
        }),
      });
      if (!response.ok) throw new Error("We couldn't send your request. Please call us instead.");
      setMessage(formKind === "final" ? "Thanks! We'll be in touch about your strategy call." : "Thanks! We'll be in touch with your free plan.");
      form.reset();
    } catch (error) {
      setMessage(error.message || "We couldn't send your request. Please call us instead.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className={styles.page}>
      <Head>
        <title>Book Publishing Company | Pine Book Publishing</title>
        <meta name="description" content="Professional book editing, design, publishing and Amazon launch support for authors." />
      </Head>
      <div className={styles.announcement}>
        <Clock3 size={13} aria-hidden="true" />
        <span>Now booking this quarter&apos;s launches. <strong>We take on only 12 new authors a month,</strong> so every book gets real attention.</span>
      </div>
      <header className={styles.header}>
        <div className={styles.headerInner}>
          <a className={styles.logoLink} href="/book-publishing-company" aria-label="Pine Book Publishing home"><Image className={styles.logo} src="/brand-img/book-publishing-company/pine-book-publishing-logo.png" alt="Pine Book Publishing" width={155} height={67} priority /></a>
          <nav className={`${styles.navigation} ${menuOpen ? styles.navigationOpen : ""}`} aria-label="Main navigation">
            {navigation.map(([label, href]) => <a key={href} href={href} onClick={() => setMenuOpen(false)}>{label}</a>)}
          </nav>
          <div className={styles.headerActions}>
            <a className={styles.headerPhone} href="tel:+18887867135"><Phone size={15} aria-hidden="true" /><span>(888) 786-7135</span></a>
            <a className={styles.headerButton} href="#free-plan" onClick={openPlanModal}>Book a free call</a>
          </div>
          <button className={styles.menuToggle} type="button" aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X size={23} /> : <Menu size={23} />}
          </button>
        </div>
      </header>
      <main className={styles.hero}>
        <div className={styles.heroInner}>
          <div className={styles.heroCopy}>
            <div className={styles.eyebrow}><span />DONE-FOR-YOU · EDITING, DESIGN, LAUNCH &amp; ADS</div>
            <h1>Top-Rated <span className={styles.titleAccent}>Book</span><br />Publishing <span className={styles.titleAccent}>Company</span></h1>
            <h2>Your book, professionally<br /><span>published</span> on Amazon.</h2>
            <p className={styles.intro}>We help authors publish their books on Amazon without having to figure out KDP on
their own. From editing and cover design to formatting, publishing, and Amazon Ads, we
handle the work involved in getting your book ready for readers. First-time authors can
get the support they need throughout the process.</p>
            <ul className={styles.benefits}>
              {benefits.map((benefit) => <li key={benefit}><span className={styles.check}><Check size={12} strokeWidth={2.5} /></span>{benefit}</li>)}
            </ul>
            <div className={styles.heroActions}>
              <a className={styles.primaryButton} href="#free-plan" onClick={openPlanModal}>Get started free <ArrowRight size={18} /></a>
              <a className={styles.callButton} href="tel:+18887867135"><Phone size={16} /><span><small>TOLL FREE</small>(888) 786-7135</span></a>
              <button className={styles.chatButton} type="button" onClick={openChat}><MessageCircle size={17} />Let&apos;s chat</button>
            </div>
            <div className={styles.reviews} id="client-reviews">
              <span className={styles.stars} aria-label="Five stars">★★★★★</span>
              <span><strong>4.3 out of 5</strong><small>on Trustpilot, from author reviews</small></span>
            </div>
          </div>
          <aside className={styles.formCard} id="free-plan" aria-labelledby="form-title">
            <div className={styles.cardEyebrow}><span />PUBLISH YOUR BOOK ON AMAZON</div>
            <h2 id="form-title">&amp; Become a <span>Best-Selling Author!</span></h2>
            <div className={styles.goldRule} />
            <p className={styles.formDescription}>Tell us about your book. We&apos;ll map the launch and send a written scope.</p>
            <form className={styles.form} onSubmit={submitPlan}>
              <label className={styles.visuallyHidden} htmlFor="book-author-name">Your name</label>
              <input id="book-author-name" name="name" autoComplete="name" placeholder="Your name" required />
              <div className={styles.formRow}>
                <div><label className={styles.visuallyHidden} htmlFor="book-author-email">Email address</label><input id="book-author-email" name="email" type="email" autoComplete="email" placeholder="Email address" required /></div>
                <div><label className={styles.visuallyHidden} htmlFor="book-author-phone">Phone number</label><input id="book-author-phone" name="phone" type="tel" autoComplete="tel" placeholder="Phone number" required /></div>
              </div>
              <label className={styles.visuallyHidden} htmlFor="book-author-message">Tell us about your book</label>
              <textarea id="book-author-message" name="message" placeholder="Message — genre, length, where your book is right now" rows="4" required />
              <button className={styles.submitButton} type="submit" disabled={submitting}>{submitting ? "Sending..." : "Get my free plan"}<ArrowRight size={17} /></button>
              {formMessage && <p className={styles.formMessage} role="status">{formMessage}</p>}
            </form>
            <p className={styles.privacy}><LockKeyhole size={12} />Your manuscript stays confidential. No spam, no royalty share — ever.</p>
            <div className={styles.cardDivider} />
            <div className={styles.assurances}>
              <span><Clock3 size={13} />Reply in 1 business hour</span>
              <span><LockKeyhole size={13} />Under NDA</span>
              <span><Shield size={13} />No obligation</span>
            </div>
            <div className={styles.spots}><Clock3 size={12} />Only 12 author spots a month — 2026 intake is filling up</div>
          </aside>
        </div>
      </main>

      <section className={styles.platformStrip} aria-labelledby="publishing-platforms-heading">
        <div className={styles.platformInner}>
          <h2 id="publishing-platforms-heading">PUBLISH EVERYWHERE READERS BUY</h2>
          <div className={styles.platformLogos} aria-label="Publishing platforms">
            <div className={`${styles.platformLogo} ${styles.amazonLogo}`} aria-label="Amazon Kindle"><span>amazon<span>kindle</span></span></div>
            <div className={styles.platformLogo}><span className={styles.googleLogo}>Google Books</span></div>
            <div className={styles.platformLogo}><span className={styles.scribdLogo}><span aria-hidden="true">◉</span> SCRIBD</span></div>
            <div className={styles.platformLogo}><img className={styles.smashwordsLogo} src="/images/Smashwords.png" alt="Smashwords" /></div>
            <div className={styles.platformLogo}><img className={styles.draftLogo} src="/images/Draft2digital.png" alt="Draft2Digital" /></div>
            <div className={styles.platformLogo}><span className={styles.createSpaceLogo}>create<span>space</span><small>⌣</small></span></div>
            <div className={styles.platformLogo}><span className={styles.blurbLogo}>blurb</span></div>
            <div className={styles.platformLogo}><span className={styles.kitabooLogo}>KITABOO</span></div>
          </div>
          <ul className={styles.formatList} aria-label="Available book formats">
            <li>Kindle eBook</li>
            <li>Paperback</li>
            <li>Hardcover</li>
            <li>Audiobook</li>
            <li>Kindle Unlimited</li>
          </ul>
        </div>
      </section>

      <section className={styles.statsSection} aria-label="Publishing results">
        <div className={styles.statsGrid}>
          <div className={styles.stat}><strong>100+</strong><span>Books published</span></div>
          <div className={styles.stat}><strong>98+</strong><span>Client satisfaction</span></div>
          <div className={styles.stat}><strong>100%</strong><span>Rights ownership</span></div>
          <div className={styles.stat}><strong>20+</strong><span>Publishing platforms</span></div>
        </div>
      </section>

      <section className={styles.portfolioSection} id="published-work" aria-labelledby="published-work-title">
        <div className={styles.portfolioInner}>
          <div className={styles.portfolioEyebrow}><span />Covers We Have Put on Shelf</div>
          <h2 id="published-work-title">A LOOK AT OUR BOOK COVERS</h2>
          <p className={styles.portfolioIntro}>Here are some of the covers we've designed for our authors, across a range of genres and styles.</p>
          <div className={styles.coverGrid}>
            {publishedCovers.map((cover) => (
              <div className={styles.coverTile} key={cover.src}>
                <img src={cover.src} alt={cover.title} width="132" height="200" loading="lazy" />
                <div className={styles.coverOverlay}>
                  <span className={styles.coverCategory}>{cover.category}</span>
                  <strong className={styles.coverTitle}>{cover.title}</strong>
                  <span className={styles.coverAuthor}>{cover.author}</span>
                  <a className={styles.coverStoryLink} href="#" onClick={(event) => event.preventDefault()} aria-label={`Read the author story for ${cover.title}`}>
                    Read the author&apos;s story <ArrowRight size={11} aria-hidden="true" />
                  </a>
                </div>
              </div>
            ))}
          </div>
          <div className={styles.portfolioCta}>
            <strong>Have a book that needs a cover? Let's talk about it.</strong>
            <div className={styles.portfolioCtaActions}>
              <a className={styles.portfolioPrimary} href="#free-plan" onClick={openPlanModal}>See what mine would look like <ArrowRight size={17} /></a>
              <a className={styles.portfolioPhone} href="tel:+18887867135"><Phone size={16} />(888) 786-7135</a>
              <button className={styles.portfolioChat} type="button" onClick={openChat}><MessageCircle size={16} />Live chat</button>
            </div>
          </div>
        </div>
        <div className={styles.portfolioFloats}>
          <a href="tel:+18887867135" aria-label="Call us"><Phone size={21} /></a>
          <a href="#free-plan" onClick={openPlanModal} aria-label="Get your free publishing plan"><Gift size={21} /></a>
        </div>
      </section>

      <section className={styles.authorVoicesSection} id="author-stories" aria-labelledby="author-stories-title">
        <div className={styles.authorVoicesInner}>
          <div className={styles.portfolioEyebrow}><span />Authors Video Testimonials
</div>
          <h2 id="author-stories-title">Authors on what it was actually like</h2>
          <p className={styles.authorVoicesIntro}>Take a look at what authors have to say about their experience working with Pine Book
Publishing.</p>
          <div className={styles.testimonialCarousel}>
            <div className={styles.testimonialViewport} ref={testimonialViewportRef} onScroll={updateTestimonialArrows}>
              <div className={styles.testimonialTrack}>
                {authorTestimonials.map((testimonial) => (
                  <article className={styles.testimonialCard} key={testimonial.name}>
                    <div className={styles.testimonialMedia}>
                      <video
                        ref={(element) => { if (element) testimonialVideoRefs.current[testimonial.videoUrl] = element; else delete testimonialVideoRefs.current[testimonial.videoUrl]; }}
                        className={styles.testimonialVideo}
                        controls
                        playsInline
                        preload="metadata"
                        poster={testimonial.poster}
                        src={testimonial.videoUrl}
                        aria-label={`${testimonial.name} video testimonial`}
                        onPlay={(event) => {
                          Object.values(testimonialVideoRefs.current).forEach((video) => { if (video !== event.currentTarget) video.pause(); });
                          setActiveTestimonialVideo(testimonial.videoUrl);
                        }}
                        onPause={() => setActiveTestimonialVideo((current) => current === testimonial.videoUrl ? null : current)}
                        onEnded={() => setActiveTestimonialVideo((current) => current === testimonial.videoUrl ? null : current)}
                      />
                      {activeTestimonialVideo !== testimonial.videoUrl && (
                        <button className={styles.testimonialPlay} type="button" aria-label={`Play ${testimonial.name} video testimonial`} onClick={() => testimonialVideoRefs.current[testimonial.videoUrl]?.play()}><Play size={17} fill="currentColor" /></button>
                      )}
                    </div>
                    <div className={styles.testimonialBody}>
                      <div className={styles.testimonialHeading}>
                        <h3>{testimonial.name}</h3>
                      </div>
                      <p className={styles.testimonialBook}>{testimonial.book}</p>
                      <p className={styles.testimonialDescription}>{testimonial.description}</p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
            <button className={`${styles.testimonialArrow} ${styles.testimonialArrowPrevious}`} type="button" onClick={() => scrollTestimonials(-1)} disabled={!testimonialArrows.previous} aria-label="Previous author stories"><ChevronLeft size={22} /></button>
            <button className={`${styles.testimonialArrow} ${styles.testimonialArrowNext}`} type="button" onClick={() => scrollTestimonials(1)} disabled={!testimonialArrows.next} aria-label="Next author stories"><ChevronRight size={22} /></button>
          </div>
          <div className={`${styles.portfolioCta} ${styles.testimonialCta}`}>
            <strong>Your launch could be the next one on this list.</strong>
            <div className={styles.portfolioCtaActions}>
              <a className={`${styles.portfolioPrimary} ${styles.testimonialPrimary}`} href="#free-plan" onClick={openPlanModal}>Start my book <ArrowRight size={17} /></a>
              <a className={styles.portfolioPhone} href="tel:+18887867135"><Phone size={16} />(888) 786-7135</a>
              <button className={styles.portfolioChat} type="button" onClick={openChat}><MessageCircle size={16} />Live chat</button>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.packagesSection} id="packages" aria-labelledby="packages-title">
        <div className={styles.packagesInner}>
          <div className={styles.portfolioEyebrow}><span />PUBLISHING PACKAGES</div>
          <h2 id="packages-title"><span>Publishing Your Book</span></h2>
          <p className={styles.packagesIntro}>We offer packages that cover different parts of the publishing process, including editing,
proofreading, cover design, formatting, and publication. Have a look at what's included in each
package and see which services you need.</p>
          <div className={styles.packagesGrid}>
            {publishingPackages.map((publishingPackage) => (
              <article className={`${styles.packageCard} ${publishingPackage.featured ? styles.packageCardFeatured : ""}`} key={publishingPackage.name}>
                <div className={styles.packageHeading}>
                  <div className={styles.packageTitleRow}>
                    <h3>{publishingPackage.featured ? <>Professional<br />Publishing</> : publishingPackage.name}</h3>
                    {publishingPackage.badge && <span className={styles.packageBadge}>{publishingPackage.badge}</span>}
                  </div>
                  <p>{publishingPackage.description}</p>
                </div>
                <div className={styles.packagePlatform}>
                  <span className={styles.packagePlatformIcon}><Globe2 size={17} aria-hidden="true" /></span>
                  <div>
                    <span className={styles.packagePlatformLabel}>LISTED ON</span>
                    <strong>{publishingPackage.platform}</strong>
                    <p>{publishingPackage.platformDescription}</p>
                  </div>
                </div>
                <div className={`${styles.packageFeatureWindow} ${publishingPackage.featured || publishingPackage.badge === "WIDEST REACH" ? styles.packageFeatureWindowScrollable : ""}`}>
                  <ul className={styles.packageFeatureList} aria-label={`${publishingPackage.name} features`}>
                    {publishingPackage.features.map((feature) => (
                      <li key={feature}><span className={styles.packageFeatureCheck}><Check size={11} strokeWidth={2.5} aria-hidden="true" /></span>{feature}</li>
                    ))}
                  </ul>
                </div>
                <a className={`${styles.packageAction} ${publishingPackage.featured ? styles.packageActionFeatured : ""}`} href="#free-plan" onClick={publishingPackage.featured ? openPlanModal : undefined}>{publishingPackage.action}<ArrowRight size={16} aria-hidden="true" /></a>
              </article>
            ))}
          </div>
          <div className={styles.packageGuarantees} aria-label="Publishing guarantees">
            <span><Shield size={16} aria-hidden="true" />100% ownership rights</span>
            <span><Shield size={16} aria-hidden="true" />100% satisfaction guaranteed</span>
            <span><Shield size={16} aria-hidden="true" />No hidden charges</span>
            <span><Shield size={16} aria-hidden="true" />Money-back guarantee</span>
          </div>
          <p className={styles.packagesNote}>Not sure which one fits? Send us the manuscript — we&apos;ll tell you which package your book actually needs, and quote it in writing.</p>
        </div>
      </section>

      <section className={styles.writtenReviewsSection} id="written-reviews" aria-labelledby="written-reviews-title">
        <div className={styles.writtenReviewsInner}>
          <h3><span>REVIEWS</span></h3>
           <h2 id="written-reviews-title"><span>WHAT AUTHORS SAY ABOUT WORKING WITH
US</span></h2>

          <p className={styles.writtenReviewsIntro}>Rated
  <strong> 4.4 out of 5 on Trustpilot.</strong> Here's what some of our authors have shared about their experience.
</p>
          <div className={styles.writtenReviewsGrid}>
            {writtenReviews.map((review) => (
              <article className={`${styles.writtenReviewCard} ${review.featured ? styles.writtenReviewCardFeatured : ""}`} key={review.author}>
                <span className={styles.writtenReviewBadge}>{review.label}</span>
                <span className={styles.writtenReviewStars} role="img" aria-label="5 out of 5 stars">★★★★★</span>
                <blockquote>“{review.quote}”</blockquote>
                <div className={styles.writtenReviewAttribution}>
                  <h3>{review.author}</h3>
                  <span>Trustpilot review</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.publishingChallengesSection} id="publishing-challenges" aria-labelledby="publishing-challenges-title">
        <div className={styles.publishingChallengesInner}>
          <div className={styles.portfolioEyebrow}><span />SOUND FAMILIAR?</div>
          <h2 id="publishing-challenges-title"><span>PUBLISHING A BOOK INVOLVES MORE THAN
WRITING IT</span></h2>
          <p className={styles.publishingChallengesIntro}>Finishing your manuscript is a big step. But before readers can buy your book, there's the cover,
the inside layout, the publishing setup and a few other things to sort out.</p>
          <div className={styles.publishingChallengesGrid}>
            {publishingChallenges.map((challenge) => (
              <article className={styles.publishingChallengeCard} key={challenge.title}>
                <span className={styles.publishingChallengeIcon} aria-hidden="true">
                  {challenge.icon === "kdp" ? <Loader size={22} /> : challenge.icon === "cover" ? <Book size={22} /> : <Clock3 size={22} />}
                </span>
                <h3>{challenge.title}</h3>
                <p>{challenge.description}</p>
              </article>
            ))}
          </div>
          <p className={styles.publishingChallengesStatement}>Pine Book Publishing can help with every stage, from preparing your<br /> manuscript and
designing your cover to publishing and promoting your finished book</p>
          <div className={`${styles.portfolioCta} ${styles.publishingChallengesCta}`}>
            <strong>Your book does not have to be one of them.</strong>
            <div className={styles.portfolioCtaActions}>
              <a className={`${styles.portfolioPrimary} ${styles.publishingChallengesPrimary}`} href="#free-plan" onClick={openPlanModal}>Talk to Our Team <ArrowRight size={17} /></a>
              <a className={styles.portfolioPhone} href="tel:+18887867135"><Phone size={16} />(866) 841-7469</a>
              <button className={styles.portfolioChat} type="button" onClick={openChat}><MessageCircle size={16} />Live chat</button>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.servicesSection} id="services" aria-labelledby="services-title">
        <div className={styles.servicesInner}>
          <div className={styles.servicesEyebrow}><span />OUR PROCESS</div>
          <h2 id="services-title"><span>FROM MANUSCRIPT TO</span><span> PUBLISHED BOOK</span></h2>
          <p className={styles.servicesIntro}>First, we work on the manuscript itself. Then we prepare the inside pages and cover, make the necessary adjustments, and get the finished book ready for publication.</p>
          <div className={styles.servicesGrid}>
            {publishingServices.map((service) => {
              const Icon = service.icon;
              return (
                <article className={styles.serviceCard} key={service.title}>
                  <span className={styles.serviceIcon} aria-hidden="true"><Icon size={21} /></span>
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                </article>
              );
            })}
          </div>
          <div className={styles.servicesCta}>
            <strong>Every one of these is handled by a specialist, <br />under one named project manager.</strong>
            <div className={styles.portfolioCtaActions}>
              <a className={`${styles.portfolioPrimary} ${styles.servicesPrimary}`} href="#free-plan" onClick={openPlanModal}>Build my scope on a free call <ArrowRight size={17} /></a>
              <a className={styles.portfolioPhone} href="tel:+18668417469"><Phone size={16} />(866) 841-7469</a>
              <button className={styles.portfolioChat} type="button" onClick={openChat}><MessageCircle size={16} />Live chat</button>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.comparisonSection} id="why-choose-us" aria-labelledby="comparison-title">
        <div className={styles.comparisonInner}>
          <div className={styles.portfolioEyebrow}><span />WHY AUTHORS CHOOSE PINE BOOK PUBLISHING</div>
          <h2 id="comparison-title">Compare Your Book Publishing Options</h2>
          <p className={styles.comparisonIntro}>You can publish a book on your own, find different people to handle each task, or work with a publishing team. Here&apos;s what to consider before deciding.</p>
          <div className={styles.comparisonScroll} role="region" aria-label="Publishing options comparison, scroll horizontally to see all columns" tabIndex={0}>
            <table className={styles.comparisonTable}>
              <colgroup><col /><col /><col /><col /></colgroup>
              <thead>
                <tr><th scope="col"><span className={styles.visuallyHidden}>What you get</span></th><th scope="col">DO IT YOURSELF</th><th scope="col">HIRE FREELANCERS</th><th scope="col">PINE BOOK PUBLISHING</th></tr>
              </thead>
              <tbody>
                {publishingComparison.map((row) => (
                  <tr key={row.feature}>
                    <th scope="row">{row.feature}</th>
                    <td><ComparisonValue value={row.diy} /></td>
                    <td><ComparisonValue value={row.freelancer} /></td>
                    <td><ComparisonValue value={row.us} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className={`${styles.portfolioCta} ${styles.comparisonCta}`}>
            <strong>A book takes a lot of work beyond writing it. Let us help with the parts you need.</strong>
            <div className={styles.portfolioCtaActions}>
              <a className={`${styles.portfolioPrimary} ${styles.comparisonPrimary}`} href="#free-plan" onClick={openPlanModal}>Talk to Our Team <ArrowRight size={17} aria-hidden="true" /></a>
              <a className={styles.portfolioPhone} href="tel:+18668417469"><Phone size={16} aria-hidden="true" />(866) 841-7469</a>
              <button className={styles.portfolioChat} type="button" onClick={openChat}><MessageCircle size={16} aria-hidden="true" />Live chat</button>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.processSection} id="how-it-works" aria-labelledby="process-title">
        <div className={styles.processInner}>
          <div className={styles.portfolioEyebrow}><span />HOW IT WORKS</div>
          <h2 id="process-title">Getting Your Book Published</h2>
          <p className={styles.processIntro}>Not sure what happens after you get in touch? Here&apos;s what the process looks like, from discussing your manuscript to getting the finished book published.</p>
          <div className={styles.processTimeline}>
            {publishingProcess.map((step, index) => (
              <article className={styles.processStep} key={step.title}>
                <span className={styles.processNumber}>{index + 1}</span>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </article>
            ))}
          </div>
          <div className={styles.processAction}>
            <a className={styles.portfolioPrimary} href="#free-plan" onClick={openPlanModal}>Talk to Us About Your Book <ArrowRight size={17} aria-hidden="true" /></a>
            <span className={styles.processCall}>or call <a href="tel:+18668417469">(866) 841-7469</a></span>
          </div>
        </div>
      </section>

      <section className={styles.guaranteeSection} id="satisfaction-guarantee" aria-labelledby="guarantee-title">
        <div className={styles.guaranteeInner}>
          <div className={styles.guaranteeCard}>
            <div className={styles.guaranteeSeal} aria-label="100% satisfaction guarantee">
              <strong>100%</strong>
              <span>Satisfaction<br />guarantee</span>
            </div>
            <div className={styles.guaranteeCopy}>
              <div className={styles.portfolioEyebrow}><span />YOUR SATISFACTION MATTERS</div>
              <h2 id="guarantee-title">We&apos;re Not Done Until You&apos;re Happy With the Result.</h2>
              <p>We&apos;ll continue making changes to your book cover and interior until you&apos;re happy with how everything looks. Before work begins, you&apos;ll receive a written outline of what&apos;s included, and we&apos;ll get your approval before moving on to each next step.</p>
              <ul>
                <li><span><Check size={12} aria-hidden="true" /></span>Unlimited changes to your cover and interior design.</li>
                <li><span><Check size={12} aria-hidden="true" /></span>Your approval before moving forward at each stage.</li>
                <li><span><Check size={12} aria-hidden="true" /></span>Your manuscript protected under a confidentiality agreement.</li>
              </ul>
            </div>
          </div>
          <div className={`${styles.portfolioCta} ${styles.guaranteeCta}`}>
            <strong>We&apos;ll only get started once you&apos;ve agreed to the services and details outlined in your scope.</strong>
            <div className={styles.portfolioCtaActions}>
              <a className={`${styles.portfolioPrimary} ${styles.guaranteePrimary}`} href="#free-plan" onClick={openPlanModal}>Get My Publishing Scope <ArrowRight size={17} aria-hidden="true" /></a>
              <a className={styles.portfolioPhone} href="tel:+18668417469"><Phone size={16} aria-hidden="true" />(866) 841-7469</a>
              <button className={styles.portfolioChat} type="button" onClick={openChat}><MessageCircle size={16} aria-hidden="true" />Live chat</button>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.faqSection} id="faq" aria-labelledby="faq-title">
        <div className={styles.faqInner}>
          <div className={styles.portfolioEyebrow}><span />QUESTIONS</div>
          <h2 id="faq-title">Frequently asked questions</h2>
          <div className={styles.faqGrid}>
            <div className={styles.faqList}>
              {faqItems.map(({ question, answer }, index) => (
                <div className={styles.faqItem} key={question}>
                  <button type="button" className={styles.faqQuestion} aria-expanded={openFaqIndex === index} aria-controls={`faq-answer-${index}`} onClick={() => setOpenFaqIndex(openFaqIndex === index ? null : index)}>
                    <span>{question}</span>
                    <span className={styles.faqToggle} aria-hidden="true">{openFaqIndex === index ? "−" : "+"}</span>
                  </button>
                  <div className={styles.faqAnswer} id={`faq-answer-${index}`} hidden={openFaqIndex !== index}><p>{answer}</p></div>
                </div>
              ))}
            </div>
            <aside className={styles.faqAside} aria-label="Talk to our publishing team">
              <img className={styles.faqIllustration} src="/brand-img/book-publishing-company/faq-illustration-green.png" alt="Illustration of an author reading and writing at her desk" />
              <div className={styles.faqAsideContent}>
                <div className={styles.faqRating}><span className={styles.faqStars} aria-label="5 stars">★★★★★</span><strong>4.4 / 5</strong><span>Trustpilot Reviews</span></div>
                <h3>Have a few questions?</h3>
                <p>Not sure what your book needs or where to start? Talk to our team. We&apos;re happy to discuss your manuscript, publishing costs, our services, or anything else you&apos;d like to know before getting started.</p>
                <a className={`${styles.portfolioPrimary} ${styles.faqContact}`} href="#free-plan" onClick={openPlanModal}>Talk to Our Team <ArrowRight size={17} aria-hidden="true" /></a>
                <div className={styles.faqCall}>or call <a href="tel:+18668417469">(866) 841-7469</a></div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <section className={styles.finalSection} id="strategy-call" aria-labelledby="strategy-call-title">
        <div className={styles.finalInner}>
          <div className={styles.finalCopy}>
            <div className={styles.finalEyebrow}><span />YOUR STORY DESERVES READERS</div>
            <h2 id="strategy-call-title">Stop sitting on<br />your manuscript.</h2>
            <p className={styles.finalIntro}>Have a manuscript ready but aren&apos;t sure what to do next? Get in touch with us. Tell us about your book, and we&apos;ll discuss the publishing services you may need.</p>
            <ul className={styles.finalBenefits}>
              {contactBenefits.map((benefit) => <li key={benefit}><span className={styles.finalCheck}><Check size={12} strokeWidth={2.5} aria-hidden="true" /></span>{benefit}</li>)}
            </ul>
            <div className={styles.finalActions}>
              <a className={styles.portfolioPhone} href="tel:+18668417469"><Phone size={16} aria-hidden="true" />(866) 841-7469</a>
              <button className={styles.portfolioChat} type="button" onClick={openChat}><MessageCircle size={16} aria-hidden="true" />Live chat</button>
            </div>
          </div>
          <div className={styles.finalCard}>
            <form className={styles.finalForm} onSubmit={(event) => submitPlan(event, "final")}>
              <label className={styles.visuallyHidden} htmlFor="strategy-author-name">Your Name</label>
              <input id="strategy-author-name" name="name" autoComplete="name" placeholder="Your Name" required />
              <div className={styles.finalFormRow}>
                <div><label className={styles.visuallyHidden} htmlFor="strategy-author-email">Email Address</label><input id="strategy-author-email" name="email" type="email" autoComplete="email" placeholder="Email Address" required /></div>
                <div><label className={styles.visuallyHidden} htmlFor="strategy-author-phone">Phone Number</label><input id="strategy-author-phone" name="phone" type="tel" autoComplete="tel" placeholder="Phone Number" required /></div>
              </div>
              <label className={styles.visuallyHidden} htmlFor="strategy-author-message">Tell Us About Your Book</label>
              <textarea id="strategy-author-message" name="message" placeholder="Tell Us About Your Book" rows="4" required />
              <div className={styles.finalSubmitWrap}><button className={styles.finalSubmit} type="submit" disabled={finalSubmitting}>{finalSubmitting ? "Sending..." : "Book a Consultation"}<ArrowRight size={17} aria-hidden="true" /></button></div>
              {finalFormMessage && <p className={styles.finalFormMessage} role="status">{finalFormMessage}</p>}
            </form>
            <p className={styles.finalPrivacy}><LockKeyhole size={12} aria-hidden="true" />Your manuscript and personal details will be treated confidentially.</p>
          </div>
        </div>
      </section>
      <BrandFooterBook />
      {planModalOpen && (
        <div className={styles.planModalBackdrop} onClick={() => setPlanModalOpen(false)}>
          <div className={styles.planModal} ref={modalPanelRef} role="dialog" aria-modal="true" aria-labelledby="plan-modal-title" aria-describedby="plan-modal-description" onClick={(event) => event.stopPropagation()}>
            <button className={styles.planModalClose} type="button" aria-label="Close publishing plan popup" onClick={() => setPlanModalOpen(false)}><X size={18} aria-hidden="true" /></button>
            <div className={styles.planModalInfo}>
              <div className={styles.planModalEyebrow}><Gift size={14} aria-hidden="true" />FREE 30-MINUTE STRATEGY CALL</div>
              <h2 id="plan-modal-title">Get your free publishing plan.</h2>
              <p id="plan-modal-description">Tell us where your book is. A publishing consultant reads it, maps the launch and sends back a written scope and a fixed quote — whether you go ahead or not.</p>
              <ul className={styles.planModalChecklist}>
                <li><Check size={15} aria-hidden="true" />A written publishing plan for your book</li>
                <li><Check size={15} aria-hidden="true" />Cover direction and genre positioning</li>
                <li><Check size={15} aria-hidden="true" />Keyword, category and launch strategy</li>
                <li><Check size={15} aria-hidden="true" />A fixed scope — and no royalty share, ever</li>
              </ul>
              <div className={styles.planModalDivider} />
              <div className={styles.planModalPromises}>
                <span><LockKeyhole size={13} aria-hidden="true" />Under NDA from the first call</span>
                <span><Shield size={13} aria-hidden="true" />No obligation, no hard sell</span>
                <span><Clock3 size={13} aria-hidden="true" />Reply within one business hour</span>
              </div>
              <p className={styles.planModalCall}>Prefer to talk now? <a href="tel:+18887867135">(888) 786-7135</a></p>
            </div>
            <div className={styles.planModalFormSide}>
              <div className={styles.planModalFormEyebrow}><span />PUBLISH YOUR BOOK ON AMAZON</div>
              <h3>&amp; Become a <span>Best-Selling Author!</span></h3>
              <div className={styles.planModalRule} />
              <h4>Where should we send it?</h4>
              <p className={styles.planModalFormIntro}>Four fields. The consultant takes it from there.</p>
              <form className={styles.planModalForm} onSubmit={(event) => submitPlan(event, "modal")}>
                <label className={styles.visuallyHidden} htmlFor="popup-author-name">Your name</label>
                <input id="popup-author-name" ref={modalNameRef} name="name" autoComplete="name" placeholder="Your name" required />
                <div className={styles.planModalFormRow}>
                  <div><label className={styles.visuallyHidden} htmlFor="popup-author-email">Email address</label><input id="popup-author-email" name="email" type="email" autoComplete="email" placeholder="Email address" required /></div>
                  <div><label className={styles.visuallyHidden} htmlFor="popup-author-phone">Phone number</label><input id="popup-author-phone" name="phone" type="tel" autoComplete="tel" placeholder="Phone number" required /></div>
                </div>
                <button className={styles.planModalSubmit} type="submit" disabled={modalSubmitting}>{modalSubmitting ? "Sending..." : "Send me the plan"}<ArrowRight size={17} aria-hidden="true" /></button>
                {modalMessage && <p className={styles.planModalFormMessage} role="status">{modalMessage}</p>}
              </form>
              <p className={styles.planModalPrivacy}><LockKeyhole size={12} aria-hidden="true" />Your manuscript stays confidential. No spam, no royalty share — ever.</p>
              <div className={styles.planModalFormDivider} />
              <div className={styles.planModalAssurances}>
                <span><Clock3 size={13} aria-hidden="true" />Reply in 1 business hour</span>
                <span><LockKeyhole size={13} aria-hidden="true" />Under NDA</span>
                <span><Shield size={13} aria-hidden="true" />No obligation</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
