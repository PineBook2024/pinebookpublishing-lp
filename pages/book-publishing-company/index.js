import BookPublishingCompanyCta from "../../components/BookPublishingCompanyCta";
import Head from "next/head";
import { useRouter } from "next/router";
import videoTestimonials from "../../lib/authorTestimonials";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, Book, Check, ChevronLeft, ChevronRight, Clock3, Gift, Headphones, Loader, LockKeyhole, Menu, MessageCircle, PenLine, Phone, Play, Rocket, Search, Shield, Volume2, X } from "lucide-react";
import BrandFooterBook from "../components/BrandFooterBook";
import BookPublishingCompanyBundles from "../../components/BookPublishingCompanyBundles";
import BookPublishingCompanyShowcase from "../../components/BookPublishingCompanyShowcase";
import styles from "./BookPublishingCompany.module.css";
import CountryPhoneInput from "../../components/CountryPhoneInput";
import GoogleTranslateWidget from "../components/GoogleTranslateWidget";
import LanguageSelectorDropdown from "../components/LanguageSelectorDropdown";
import useHubspotForm from "../../hooks/hubspot";
import firstSuccessfulSubmission from "../../utils/firstSuccessfulSubmission";

const preferredPhoneCountries = ["US", "GB", "CA"];

const navigation = [
  ["Services", "#services"],
  ["Packages", "#packages"],
  ["Our Client Reviews", "#written-reviews"],
  ["How it works", "#how-it-works"],
  ["FAQ", "#faq"],
];

const publishingPlatforms = [
  { name: "Smashwords", src: "/images/Smashwords.png" },
  { name: "Barnes & Noble", src: "/images/Barnes-and-Noble.png" },
  { name: "Google Books", src: "/images/Google-Books.png" },
  { name: "Draft2Digital", src: "/images/Draft2digital.png" },
  { name: "Amazon", src: "/images/logo5.png" },
  { name: "Lulu", src: "/images/logo6.png" },
  { name: "Books-A-Million", src: "/images/logo7.png" },
  { name: "Kobo", src: "/images/logo8.png" },
];

const benefits = [
  "You keep your book rights and receive 100% of your royalties.",
  "We'll design your cover and book interior to suit your genre.",
  "We'll also take care of keyword optimization, book categories, enhanced product listings, and advertising.",
];

// These are the ten covers shown in Book Cover Design on /book-publishing-offer.
const offerDesignCovers = [
  ["Chhavyvann So 2-01.png", "Silent Fear", "Chhavyvann So", "MEMOIR"],
  ["full cover-01 (1).png", "I Am a Boy", "Pamela Avis Harry", "CHILDREN'S BOOKS"],
  ["Hardcover lulu.png", "Imposter Syndrome", "Dr. Joshan A. Flowers", "PERSONAL GROWTH"],
  ["Katie Loftis (Book 2) PB 2.png", "Dirt Is Forever Deadly", "Katie Loftis", "FICTION"],
  ["PAPERBACK-01.png", "Free Yourself From Pain", "Lesvi Ferrel", "HEALTH & WELLNESS"],
  ["PAPERBACK-4 compressed.png", "What More?", "Jeff Ramin", "MEMOIR"],
  ["Vikki LeBeau PB 3.png", "Cancer Deception", "Vikki LeBeau", "HEALTH & WELLNESS"],
  ["Jean Bosco N. Ruhashya Full cover.png", "Surviving the Double Genocide", "Jean Bosco N. Ruhashya", "MEMOIR"],
  ["Doris.jpg", "Hot? Cold? Heaven or Hell Bound?", "Eugene Hicks", "FAITH & SPIRITUALITY"],
  ["PB-cover-portrait.jpg", "Embracing My Grace Place", "S. Grace Love", "FAITH & SPIRITUALITY"],
].map(([filename, title, author, category]) => ({
  src: `/brand-img/${filename}`,
  title,
  author,
  category,
  fullWrap: filename !== "PB-cover-portrait.jpg",
}));

const coverRows = [offerDesignCovers.slice(0, 5), offerDesignCovers.slice(5)];

const authorTestimonials = videoTestimonials.map((video) => ({
  name: video.clientname.trim(),
  book: video.BookTitle.trim(),
  consultant: video.Consultant,
  projectManager: video.ProjectManager.trim(),
  youtube: true,
  videoUrl: video.src,
  poster: `https://img.youtube.com/vi/${video.src.split('/embed/')[1].split('?')[0]}/hqdefault.jpg`,
}));

const writtenReviews = [
  {
    "label": "Aside from issues on what I wanted…",
    "quote": "Aside from issues on what I wanted regarding cover art and stuff regarding my first PM, I’ve been enjoying working with Pine Book. Thanks to my new PM Amara I’m feeling more confident about my book once it’s done as like with any soon to be publisher/author they’ll wonder if their work will do well and make many want to read it. Whatever happens I’m confident that things will go well especially with my continued partnership with Pine Book.",
    "author": "EvanF",
    "date": "Oct 16, 2024",
    "url": "https://www.trustpilot.com/reviews/670ebb76b0812c1bb50e9102"
  },
  {
    "label": "I came to Pine Book Writing to…",
    "quote": "I came to Pine Book Writing to re-launch my books. My project manager was Lia and she helped me so much with the editing process which, is by far the hardest thing to do. She then helped me with my covers and I know it wasn’t easy but, Lia knew I had a vision and she helped me recreate it! Thank you to everyone that assisted on this project!!!",
    "author": "Unique Spencer",
    "date": "Oct 16, 2024",
    "url": "https://www.trustpilot.com/reviews/670ec0c34bd9530b421c7a35"
  },
  {
    "label": "Highly recommended",
    "quote": "After two disappointing experiences with other publishers, I finally found Pine Book Writing, and it was a game-changer. Their professionalism was outstanding, and working with them was a pleasure. Steve, Ryan, and Fiona were exceptional, guiding me through every step of the project with expertise and care. I highly recommend Pine Book Writing for anyone seeking a top-notch publishing experience.",
    "author": "Mary Gunn",
    "date": "Sep 5, 2024",
    "url": "https://www.trustpilot.com/reviews/66d8f839c119e14570f3cc3a"
  },
  {
    "label": "Top notch from beginning to end",
    "quote": "Top notch from beginning to end. Finally found a publishing company who does what they promise. Lia and the group at Pine book is the real deal. I'm not easy to work with, because I expect to get what I pay for. Let me tell you I got everything and more. They delivered my book when they said they would and followed up even after the release to make sure I was still happy with everything. They made this more enjoyable by keeping me in the loop the whole time. Also they weren’t pushy, they did it the way I asked. Will definitely turn to them for my second book. If you want a fair price and the best service look no further. Thank you Pine book.",
    "author": "BigKid Gamez",
    "date": "Sep 13, 2024",
    "url": "https://www.trustpilot.com/users/64ed33d046ee6200126f1c6c"
  },
  {
    "label": "This is John Bowman",
    "quote": "This is John Bowman. I would just love to give a shout out to Pine Book Writing, my experience with them has really been beyond words. From.Lia Sinclair, Damon Peters for taking me on. I am a Christian and it has been an answer to my prayers after 4 1/2 years looking for an honest publisher thank you all so much.",
    "author": "John Bowman",
    "date": "May 30, 2024",
    "url": "https://www.trustpilot.com/reviews/6659123899d40666a7b06b45"
  },
  {
    "label": "results for value.",
    "quote": "I had a great experience because as a first-time author I didn't really know the process. They helped walk me through the process step by step. Whenever I needed to talk with them, they made time for me. We had a big project, and they helped me finish it. My time spent with Pine Book Publishing produced results. They helped me finish my project and for that I am very thankful.",
    "author": "kyle climer",
    "date": "Jul 21, 2024",
    "url": "https://www.trustpilot.com/reviews/669d127512bc98c19572c5d1"
  },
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
    title: "Getting Your Book Published",
    description: "Self-publishing platforms require details such as trim size, ISBNs, keywords, categories, and pricing. First-time authors may find the setup confusing at first.",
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
  }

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
  {
    title: "Marketing",
    description: "After publication, we can help promote your book through our marketing services and reach more potential readers.",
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
  { question: "Are you an independent book publishing company?", answer: "Yes. Pine Book Publishing is an independent publishing company that helps authors professionally publish and distribute their books across leading online publishing platforms." },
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
  const router = useRouter();
  const { submitMainContactForm } = useHubspotForm();
  const [menuOpen, setMenuOpen] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [phones, setPhones] = useState({ hero: "", final: "", modal: "" });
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
  const coverDialogRef = useRef(null);
  const [activeCover, setActiveCover] = useState(null);

  useEffect(() => {
    if (!activeCover) return;
    const dialog = coverDialogRef.current;
    const previousOverflow = document.body.style.overflow;
    dialog.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      dialog.close();
      document.body.style.overflow = previousOverflow;
    };
  }, [activeCover]);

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
      const focusable = Array.from(modalPanelRef.current?.querySelectorAll('a[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled])') || []);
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
      const payload = {
        fullName: fields.get("name"),
        email: fields.get("email"),
        phoneNumber: fields.get("phone"),
        message: fields.get("message") || "Requested a free publishing plan from the popup.",
        service: formKind === "modal" ? "Book publishing company free plan popup" : formKind === "final" ? "Book publishing company strategy call" : "Book publishing company free plan",
      };
      const postSubmission = async (url, body) => {
        const response = await fetch(url, {
          method: "POST",
          keepalive: true,
          signal: AbortSignal.timeout(15000),
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(body),
        });
        const result = await response.json().catch(() => null);
        return response.ok && result?.success === true;
      };
      const accepted = await firstSuccessfulSubmission([
        submitMainContactForm(payload.fullName, payload.email, payload.phoneNumber,
          `${payload.message}\n\nService: ${payload.service}\nSource: ${window.location.href}`).then(Boolean),
        postSubmission("/api/send-signup-email", {
          ...payload,
          message: `${payload.message}\n\nService: ${payload.service}`,
          formType: payload.service,
          referringPage: document.referrer || "Direct",
          currentPage: window.location.href,
        }),
        postSubmission("/api/lead-capture", payload),
      ]);
      if (!accepted) throw new Error("We couldn't send your request. Please try again or call (888) 786-7135.");
      setMessage(formKind === "final" ? "Thanks! We'll be in touch about your strategy call." : "Thanks! We'll be in touch with your free plan.");
      form.reset();
      setPhones((current) => ({ ...current, [formKind]: "" }));
      await router.push("/thank-you?from=book-publishing-company");
    } catch (error) {
      setMessage(error.message || "We couldn't send your request. Please call us instead.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className={styles.page}>
      <GoogleTranslateWidget />
      <dialog ref={coverDialogRef} className={styles.coverDialog} aria-label={activeCover ? activeCover.title + " book cover preview" : "Book cover preview"} onClose={() => setActiveCover(null)} onClick={(event) => { if (event.target === event.currentTarget) setActiveCover(null); }}>
        {activeCover && <div className={styles.coverPreview}>
          <button type="button" className={styles.coverPreviewClose} aria-label="Close book cover preview" onClick={() => setActiveCover(null)} autoFocus><X size={24} /></button>
          <img src={activeCover.src} alt={activeCover.title + " full book cover"} />
          <p>{activeCover.title}</p>
        </div>}
      </dialog>
      <Head>
        <title>Book Publishing Company | Pine Book Publishing</title>
        <meta name="description" content="Professional book editing, design, publishing and Amazon launch support for authors." />
      </Head>
      <div className={styles.announcement}>
        <div className={styles.announcementInner}>
          <div className={styles.announcementMessage}>
            <Clock3 size={13} aria-hidden="true" />
            <span>Now booking this quarter&apos;s launches. <strong>We take on only 12 new authors a month,</strong> so every book gets real attention.</span>
          </div>
          <div className={styles.languageBar}>
            <a className={styles.headerPhone} href="tel:+18887867135"><Phone size={15} aria-hidden="true" /><span>(888) 786-7135</span></a>
            <a className={styles.supportEmail} href="mailto:support@pinebookpublishing.com">support@pinebookpublishing.com</a>
            <LanguageSelectorDropdown />
          </div>
        </div>
      </div>
      <header className={styles.header}>
        <div className={styles.headerInner}>
          <a className={styles.logoLink} href="/book-publishing-company" aria-label="Pine Book Publishing home"><Image className={styles.logo} src="/brand-img/book-publishing-company/pine-book-publishing-logo.png" alt="Pine Book Publishing" width={155} height={67} priority /></a>
          <nav className={`${styles.navigation} ${menuOpen ? styles.navigationOpen : ""}`} aria-label="Main navigation">
            {navigation.map(([label, href]) => <a key={href} href={href} onClick={() => setMenuOpen(false)}>{label}</a>)}
          </nav>
          <div className={styles.headerActions}>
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
            <h2>Your book, professionally<br /><span>published</span> worldwide.</h2>
            <p className={styles.intro}>We help authors publish their books without having to navigate the complexities of self-publishing on their own. From editing and cover design to formatting, publishing, and book advertising, we handle the work involved in getting your book ready for readers. First-time authors can get the support they need throughout the process.</p>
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
            <div className={styles.cardEyebrow}><span />PUBLISH YOUR BOOK WORLDWIDE</div>
            <h2 id="form-title">&amp; Become a <span>Best-Selling Author!</span></h2>
            <div className={styles.goldRule} />
            <p className={styles.formDescription}>Tell us about your book. We&apos;ll map the launch and send a written scope.</p>
            <form className={styles.form} onSubmit={submitPlan}>
              <label className={styles.visuallyHidden} htmlFor="book-author-name">Your name</label>
              <input id="book-author-name" name="name" autoComplete="name" placeholder="Your name" required />
              <div className={styles.formRow}>
                <div><label className={styles.visuallyHidden} htmlFor="book-author-email">Email address</label><input id="book-author-email" name="email" type="email" autoComplete="email" placeholder="Email address" required /></div>
                <div><label className={styles.visuallyHidden} htmlFor="book-author-phone">Phone number</label><CountryPhoneInput preferredCountries={preferredPhoneCountries} id="book-author-phone" name="phone" value={phones.hero} onChange={(event) => setPhones((current) => ({ ...current, hero: event.target.value }))} wrapperClassName={styles.countryPhone} placeholder="Phone number" required /></div>
              </div>
              <label className={styles.visuallyHidden} htmlFor="book-author-message">Tell us about your book</label>
              <textarea id="book-author-message" name="message" placeholder="Message — genre, length, where your book is right now" rows="4" required />
              <button className={styles.submitButton} type="submit" disabled={submitting}>{submitting ? "Sending..." : "Get Started"}<ArrowRight size={17} /></button>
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
          <div className={styles.platformLogos} role="group" aria-label="Publishing platforms">
            <div className={styles.platformTrack}>
              {[0, 1, 2].map((group) => (
                <div className={styles.platformSet} key={group} aria-hidden={group > 0}>
                  {publishingPlatforms.map((platform) => (
                    <div className={styles.platformLogo} key={platform.name}>
                      <img src={platform.src} alt={group === 0 ? platform.name : ""} />
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className={styles.statsSection} aria-label="Publishing results">
        <div className={styles.statsGrid}>
          <div className={styles.stat}><strong>500+</strong><span>Books published</span></div>
          <div className={styles.stat}><strong>99%</strong><span>Client satisfaction</span></div>
          <div className={styles.stat}><strong>100%</strong><span>Rights ownership</span></div>
          <div className={styles.stat}><strong>400+</strong><span>Publishing platforms</span></div>
        </div>
      </section>

      <section className={styles.portfolioSection} id="published-work" aria-labelledby="published-work-title">
        <div className={styles.portfolioInner}>
          <div className={styles.portfolioEyebrow}><span />Covers We Have Put on Shelf</div>
          <h2 id="published-work-title">A LOOK AT OUR BOOK COVERS</h2>
          <p className={styles.portfolioIntro}>Here are some of the covers we've designed for our authors, across a range of genres and styles.</p>
          <div className={styles.coverMarquee} aria-label="Book cover design gallery">
            {coverRows.map((row, rowIndex) => (
              <div className={styles.coverMarqueeRow} key={rowIndex}>
                <div className={`${styles.coverTrack} ${rowIndex === 1 ? styles.coverTrackReverse : ""}`}>
                  {[0, 1, 2].map((copyIndex) => (
                    <div className={styles.coverSet} key={copyIndex} aria-hidden={copyIndex > 0}>
                      {row.map((cover) => (
                        <button type="button" className={styles.coverTile} key={cover.src} tabIndex={copyIndex > 0 ? -1 : 0} aria-label={`View ${cover.title} book cover`} onClick={() => setActiveCover(cover)}>
                          <img className={cover.fullWrap ? styles.coverFullWrap : undefined} src={cover.src} alt={copyIndex > 0 ? "" : `${cover.title} book cover`} width="132" height="200" loading="lazy" />
                          <span className={styles.coverOverlay}>
                            <span className={styles.coverCategory}>{cover.category}</span>
                            <strong className={styles.coverTitle}>{cover.title}</strong>
                            <span className={styles.coverAuthor}>{cover.author}</span>
                            <span className={styles.coverStoryLink}>
                              View cover <Search size={11} aria-hidden="true" />
                            </span>
                          </span>
                        </button>
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

        </div>
        <div className={styles.portfolioFloats}>
          <a href="tel:+18887867135" aria-label="Call us"><Phone size={21} /></a>
          <a href="#free-plan" onClick={openPlanModal} aria-label="Get your free publishing plan"><Gift size={21} /></a>
        </div>
        <BookPublishingCompanyCta onOpenPlan={openPlanModal} onOpenChat={openChat} />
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
                  <article className={styles.testimonialCard} key={testimonial.videoUrl}>
                    <div className={styles.testimonialMedia}>
                      {testimonial.youtube ? (
                        activeTestimonialVideo === testimonial.videoUrl ? (
                          <iframe className={styles.testimonialVideo} src={`${testimonial.videoUrl}${testimonial.videoUrl.includes("?") ? "&" : "?"}autoplay=1`} title={`${testimonial.name} ? ${testimonial.book}`} allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen style={{ border: 0 }} />
                        ) : (
                          <>
                            <img className={styles.testimonialVideo} src={testimonial.poster} alt={`${testimonial.name} video testimonial`} loading="lazy" />
                            <button className={styles.testimonialPlay} type="button" aria-label={`Play ${testimonial.name} video testimonial for ${testimonial.book}`} onClick={() => {
                              Object.values(testimonialVideoRefs.current).forEach((video) => video.pause());
                              setActiveTestimonialVideo(testimonial.videoUrl);
                            }}><Play size={17} fill="currentColor" /></button>
                          </>
                        )
                      ) : <video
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
                      />}
                      {!testimonial.youtube && activeTestimonialVideo !== testimonial.videoUrl && (
                        <button className={styles.testimonialPlay} type="button" aria-label={`Play ${testimonial.name} video testimonial`} onClick={() => testimonialVideoRefs.current[testimonial.videoUrl]?.play()}><Play size={17} fill="currentColor" /></button>
                      )}
                    </div>
                    <div className={styles.testimonialBody}>
                      <div className={styles.testimonialHeading}>
                        <h3>{testimonial.name}</h3>
                      </div>
                      <p className={styles.testimonialBook}>{testimonial.book}</p>
                      {testimonial.consultant && <p className={styles.testimonialDescription}><strong>Consultant:</strong> {testimonial.consultant}<br /><strong>Project Manager:</strong> {testimonial.projectManager}</p>}
                      {testimonial.description && <p className={styles.testimonialDescription}>{testimonial.description}</p>}
                    </div>
                  </article>
                ))}
              </div>
            </div>
            <button className={`${styles.testimonialArrow} ${styles.testimonialArrowPrevious}`} type="button" onClick={() => scrollTestimonials(-1)} disabled={!testimonialArrows.previous} aria-label="Previous author stories"><ChevronLeft size={22} /></button>
            <button className={`${styles.testimonialArrow} ${styles.testimonialArrowNext}`} type="button" onClick={() => scrollTestimonials(1)} disabled={!testimonialArrows.next} aria-label="Next author stories"><ChevronRight size={22} /></button>
          </div>

        </div>
        <BookPublishingCompanyCta onOpenPlan={openPlanModal} onOpenChat={openChat} />
      </section>

      <BookPublishingCompanyBundles onOpenPlan={openPlanModal} onOpenChat={openChat} />

      <BookPublishingCompanyShowcase onOpenPlan={openPlanModal} onOpenChat={openChat} />

      <section className={styles.writtenReviewsSection} id="written-reviews" aria-labelledby="written-reviews-title">
        <div className={styles.writtenReviewsInner}>
          <h3><span>REVIEWS</span></h3>
          <h2 id="written-reviews-title"><span>WHAT AUTHORS SAY ABOUT WORKING WITH
            US</span></h2>

          <p className={styles.writtenReviewsIntro}>Rated
            <strong> 4.4 out of 5 on Trustpilot.</strong> Here's what some of our authors have shared about their experience.
          </p>
          <div className={styles.reviewsMarquee} tabIndex={0} role="region" aria-label="Author reviews. Hover or focus to pause scrolling.">
            <div className={styles.reviewsMarqueeTrack}>
              {[0, 1].map((copy) => (
                <div className={styles.reviewsMarqueeGroup} key={copy} aria-hidden={copy === 1 ? true : undefined}>
                  {writtenReviews.map((review) => (
                    <article className={`${styles.writtenReviewCard} ${review.featured ? styles.writtenReviewCardFeatured : ""}`} key={review.author}>
                      <span className={styles.writtenReviewBadge}>{review.label}</span>
                      <span className={styles.writtenReviewStars} role="img" aria-label="5 out of 5 stars">★★★★★</span>
                      <blockquote>“{review.quote}”</blockquote>
                      <div className={styles.writtenReviewAttribution}>
                        <h3>{review.author}</h3>
                        <span>{review.date ? `Trustpilot review ? ${review.date}` : "Trustpilot review"}</span>
                        {review.url && <a href={review.url} target="_blank" rel="noopener noreferrer" tabIndex={copy === 1 ? -1 : undefined}>Read review on Trustpilot</a>}
                      </div>
                    </article>
                  ))}

                </div>
              ))}
            </div>
          </div>
        </div>
        <BookPublishingCompanyCta onOpenPlan={openPlanModal} onOpenChat={openChat} />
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

        </div>
        <BookPublishingCompanyCta onOpenPlan={openPlanModal} onOpenChat={openChat} />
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

        </div>
        <BookPublishingCompanyCta onOpenPlan={openPlanModal} onOpenChat={openChat} />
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

        </div>
        <BookPublishingCompanyCta onOpenPlan={openPlanModal} onOpenChat={openChat} />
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

        </div>
        <BookPublishingCompanyCta onOpenPlan={openPlanModal} onOpenChat={openChat} />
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

        </div>
        <BookPublishingCompanyCta onOpenPlan={openPlanModal} onOpenChat={openChat} />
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
                <div className={styles.faqCall}>or call <a href="tel:+18887867135">(888) 786-7135</a></div>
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
              <a className={styles.portfolioPhone} href="tel:+18887867135"><Phone size={16} aria-hidden="true" />(888) 786-7135</a>
              <button className={styles.portfolioChat} type="button" onClick={openChat}><MessageCircle size={16} aria-hidden="true" />Live chat</button>
            </div>
          </div>
          <div className={styles.finalCard}>
            <form className={styles.finalForm} onSubmit={(event) => submitPlan(event, "final")}>
              <label className={styles.visuallyHidden} htmlFor="strategy-author-name">Your Name</label>
              <input id="strategy-author-name" name="name" autoComplete="name" placeholder="Your Name" required />
              <div className={styles.finalFormRow}>
                <div><label className={styles.visuallyHidden} htmlFor="strategy-author-email">Email Address</label><input id="strategy-author-email" name="email" type="email" autoComplete="email" placeholder="Email Address" required /></div>
                <div><label className={styles.visuallyHidden} htmlFor="strategy-author-phone">Phone Number</label><CountryPhoneInput preferredCountries={preferredPhoneCountries} id="strategy-author-phone" name="phone" value={phones.final} onChange={(event) => setPhones((current) => ({ ...current, final: event.target.value }))} wrapperClassName={styles.countryPhone} placeholder="Phone Number" required /></div>
              </div>
              <label className={styles.visuallyHidden} htmlFor="strategy-author-message">Tell Us About Your Book</label>
              <textarea id="strategy-author-message" name="message" placeholder="Tell Us About Your Book" rows="4" required />
              <div className={styles.finalSubmitWrap}><button className={styles.finalSubmit} type="submit" disabled={finalSubmitting}>{finalSubmitting ? "Sending..." : "Book a Consultation"}<ArrowRight size={17} aria-hidden="true" /></button></div>
              {finalFormMessage && <p className={styles.finalFormMessage} role="status">{finalFormMessage}</p>}
            </form>
            <p className={styles.finalPrivacy}><LockKeyhole size={12} aria-hidden="true" />Your manuscript and personal details will be treated confidentially.</p>
          </div>
        </div>
        <BookPublishingCompanyCta onOpenPlan={openPlanModal} onOpenChat={openChat} />
      </section>
      <BrandFooterBook phoneHref="tel:+18887867135" />
      {planModalOpen && (
        <div className={styles.planModalBackdrop} onClick={() => setPlanModalOpen(false)}>
          <div className={styles.planModal} ref={modalPanelRef} role="dialog" aria-modal="true" aria-labelledby="plan-modal-title" aria-describedby="plan-modal-description" onClick={(event) => event.stopPropagation()}>
            <button className={styles.planModalClose} type="button" aria-label="Close publishing plan popup" onClick={() => setPlanModalOpen(false)}><X size={18} aria-hidden="true" /></button>
            <div className={styles.planModalInfo}>
              <div className={styles.planModalEyebrow}><Gift size={14} aria-hidden="true" />FREE 30-MINUTE STRATEGY CALL</div>
              <h2 id="plan-modal-title">Get your publishing plan.</h2>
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
              <div className={styles.planModalFormEyebrow}><span />PUBLISH YOUR BOOK WORLDWIDE</div>
              <h3>&amp; Become a <span>Best-Selling Author!</span></h3>
              <div className={styles.planModalRule} />
              <h4>Where should we send it?</h4>
              <p className={styles.planModalFormIntro}>Four fields. The consultant takes it from there.</p>
              <form className={styles.planModalForm} onSubmit={(event) => submitPlan(event, "modal")}>
                <label className={styles.visuallyHidden} htmlFor="popup-author-name">Your name</label>
                <input id="popup-author-name" ref={modalNameRef} name="name" autoComplete="name" placeholder="Your name" required />
                <div className={styles.planModalFormRow}>
                  <div><label className={styles.visuallyHidden} htmlFor="popup-author-email">Email address</label><input id="popup-author-email" name="email" type="email" autoComplete="email" placeholder="Email address" required /></div>
                  <div><label className={styles.visuallyHidden} htmlFor="popup-author-phone">Phone number</label><CountryPhoneInput preferredCountries={preferredPhoneCountries} id="popup-author-phone" name="phone" value={phones.modal} onChange={(event) => setPhones((current) => ({ ...current, modal: event.target.value }))} wrapperClassName={styles.countryPhone} placeholder="Phone number" required /></div>
                </div>
                <label className={styles.visuallyHidden} htmlFor="popup-author-message">Message</label>
                <textarea id="popup-author-message" name="message" placeholder="Message — genre, length, where your book is right now" />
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
