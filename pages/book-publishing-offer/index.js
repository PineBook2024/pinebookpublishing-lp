import useHubspotForm from "/hooks/hubspot";
import React, { useEffect, useRef, useState } from "react";
import CountryPhoneInput from "../../components/CountryPhoneInput";
import { Phone, Mail, MessageCircle, ArrowUpRight, Award, Trophy, BookOpen, Library } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import Head from "next/head";
import HomePopupNewLp from "../components/HomePopupNewLp";
import firstSuccessfulSubmission from "/utils/firstSuccessfulSubmission";
// import HalloweenScrollPumpkin from "../components/HalloweenScrollPumpkin";
import Script from "next/script";

import "swiper/css/effect-coverflow";
import Header from "../components/header";
import Hero from "../components/hero";
import Popup from "../components/popup";
import HeroForm from "../components/herform";
import Footer from "../components/Footer";
import {
  Autoplay,
  Pagination,
  Navigation,
  EffectCoverflow,
} from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/autoplay";
import { A11y } from "swiper/modules";
import { faArrowRight, faArrowLeft, faPlusCircle, faCheckCircle, faMinusCircle, faArrowDown, faArrowUp } from "@fortawesome/free-solid-svg-icons";
import { library } from "@fortawesome/fontawesome-svg-core";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import AnimateFade from "../components/fade";
import { useRouter } from 'next/navigation';

library.add(faArrowLeft, faArrowRight);
import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useTransform,
  nodeRef,
  rounded,
} from "framer-motion";

import { Swiper, SwiperSlide } from "swiper/react";
import Story from "../components/OfferSuccessStories";
import Chart from "../components/Chart";
import Faq from "../components/Faq";
import dynamic from 'next/dynamic';
import Packages from "../components/Packages";
import HomePopup from "../components/HomePopup";
import 'glightbox/dist/css/glightbox.min.css';
import BrandCTA from "../components/BrandCTA";
import HeroFormBookOffer from "../components/HerformBookOffer";
import PopupBundle from "../components/PopupBundle";
import PopupBundleBookPublish from "../components/PopupBundleBookPublish";
import BrandFooter from "../components/BrandFooter";
// import PortfolioSlider1 from "../components/PortfolioSlider1";
import PortfolioSlider4 from "../components/PortfolioSlider4";
import PortfolioSlider1 from "../components/PortfolioSlider1";
import PortfolioSlider2 from "../components/PortfolioSlider2";
import PortfolioSlider3 from "../components/PortfolioSlider3";
import PortfolioSlider5 from "../components/PortfolioSlider5";

const animatedBookOfferCounters = new Set();

const offerNavLinks = [
  { label: "Home", href: "#home" },
  { label: "About Us", href: "#about" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Packages", href: "#packages" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "Case Studies", href: "#case-studies" },
  { label: "Contact", href: "#contact" },
];

// const PortfolioSlider1 = dynamic(() => import("/components/PortfolioSlider1"), {
//   ssr: false,
// });

// const PortfolioSlider2 = dynamic(() => import("/components/PortfolioSlider2"), {
//   ssr: false,
// });

// const PortfolioSlider3 = dynamic(() => import("/components/PortfolioSlider3"), {
//   ssr: false,
// });

// const PortfolioSlider4 = dynamic(() => import("/components/PortfolioSlider4"), {
//   ssr: false,
// });

// const PortfolioSlider1 = dynamic(() => import("/components/PortfolioSlider1"), {
//   ssr: false,
// });
// const PortfolioSlider2LP = dynamic(() => import("/components/PortfolioSlider2LP"), {
//   ssr: false,
// });
// const PortfolioSlider3LP = dynamic(() => import("/components/PortfolioSlider3LP"), {
//   ssr: false,
// });


// import PortfolioSlider2 from "../components/PortfolioSlider2";
// import PortfolioSlider3 from "../components/PortfolioSlider3";
// import PortfolioSlider4 from "../components/PortfolioSlider4";
// import PortfolioSlider1LP from "../components/PortfolioSlider1LP";
// import PortfolioSlider2LP from "../components/PortfolioSlider2LP";
// import PortfolioSlider3LP from "../components/PortfolioSlider3LP";
import BrandFooterBook from "../components/BrandFooterBook";
import DeferredSection from "../../components/DeferredSection";
const BrandVideoShowcase = dynamic(() => import("../components/BrandVideoShowcase"), { ssr: false });
import ExclusiveBookSigningParallax from "../components/ExclusiveBookSigningParallax";
import HomeCaseStudiesCarousel from "../components/HomeCaseStudiesCarousel";
const PortfolioVideoTrailersCarousel = dynamic(() => import("../components/PortfolioVideoTrailersCarousel"), { ssr: false });
import BrandHeroFriday from "../components/BrandHeroFriday";
import GoogleTranslate from "../components/GoogleTranslate";
import CustomLanguageSelector from "../components/CustomLanguageSelector";
import GoogleTranslateWidget from "../components/GoogleTranslateWidget";
import LanguageSelectorDropdown from "../components/LanguageSelectorDropdown";
import OfferActionButtons, { openExpertChat } from "@/components/OfferActionButtons";

const GLightbox = dynamic(
  () => import('glightbox').then((glightboxModule) => glightboxModule.default),
  { ssr: false }
);


export default function Home() {
  const router = useRouter();
  const swiperRef = useRef();
  const swiperRef2 = useRef();
  const swiperRef3 = useRef();
  const [activeCategory, setActiveCategory] = useState('Published Books');
  const [showPackages, setShowPackages] = useState(false);
  const [showPackages2, setShowPackages2] = useState(false);
  const [collapseOpen1, setCollapseOpen1] = useState(false);
  const [collapseOpen2, setCollapseOpen2] = useState(false);
  const [activePackageTab, setActivePackageTab] = useState('publishing');
  const [offerNavOpen, setOfferNavOpen] = useState(false);
  const [offerHeaderScrolled, setOfferHeaderScrolled] = useState(false);
  const offerNavbarSlotRef = useRef(null);
  const offerNavbarRef = useRef(null);

  useEffect(() => {
    const slot = offerNavbarSlotRef.current;
    const navbar = offerNavbarRef.current;
    if (!slot || !navbar) return;
    const updateHeader = () => {
      setOfferHeaderScrolled(slot.getBoundingClientRect().top <= 0);
    };
    const observer = new ResizeObserver(() => {
      slot.style.height = `${navbar.offsetHeight}px`;
      updateHeader();
    });
    observer.observe(navbar);
    updateHeader();
    window.addEventListener("scroll", updateHeader, { passive: true });
    window.addEventListener("resize", updateHeader);
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", updateHeader);
      window.removeEventListener("resize", updateHeader);
    };
  }, []);
  const [thanksgivingOpenRequest, setThanksgivingOpenRequest] = useState(0);
  const openThanksgivingOffer = () => setThanksgivingOpenRequest((request) => request + 1);

  const contentRef = useRef(null);

  const togglePackages2 = () => {
    setShowPackages2(!showPackages2);
    setCollapseOpen2(!collapseOpen2);
  };

  const togglePackages = () => {
    setShowPackages(!showPackages);
    setCollapseOpen1(!collapseOpen1);
  };

  const [isModalOpen, setModalOpen] = useState(false);
  const [selectedService, setSelectedService] = useState('');


  const openModal = (service) => {
    setSelectedService(service);
    setModalOpen(true);
  };

  const openQuotePopup = () => openModal('Book Publishing');

  const closeModal = () => {
    setModalOpen(false);
  };

  useEffect(() => {
    if (typeof window !== "undefined") {
      if (lightboxRef.current) {
        lightboxRef.current.destroy();
      }
      import('glightbox').then((GLightboxModule) => {
        const GLightbox = GLightboxModule.default;
        lightboxRef.current = GLightbox({
          selector: '.glightbox5'
        });
      });
    }

    return () => {
      if (lightboxRef.current) {
        lightboxRef.current.destroy();
      }
    };
  }, []);

  useEffect(() => {
    if (lightboxRef.current) {
      lightboxRef.current.reload();
    }
  }, [activeCategory]);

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


  const bookss = [
    {
      id: 1,
      src: "/brand-img/coming-soon-book9.png",
      title: 'Whats Left of Me',
      author: 'by: Jon Pampel',
      category: 'Coming Soon'
    },
    {
      id: 2,
      src: "/brand-img/coming-soon-book10.png",
      title: 'THE VOICES YOU ARE NOT HEARING',
      author: 'by: Pierce M. Zanders',
      category: 'Coming Soon'
    },
    {
      id: 3,
      src: "/brand-img/coming-soon-book11.png",
      title: 'Open Your Mouth Carefully',
      author: 'by: Tranell E. Bertons',
      category: 'Coming Soon'
    },
    {
      id: 4,
      src: "/brand-img/coming-soon-book12.png",
      title: 'Adventures with Milo and Sandy - The Curious Kitten',
      author: 'by: Danny Krebs',
      category: 'Coming Soon'
    },
    {
      id: 5,
      src: "/brand-img/coming-soon-book13.png",
      title: 'The Alphabet',
      author: 'by: Christine Keifer',
      category: 'Coming Soon'
    },
    {
      id: 6,
      src: "/brand-img/coming-soon-book14.png",
      title: 'Adventures with Milo and Sandy - The Magic Closet',
      author: 'by: Danny Krebs',
      category: 'Coming Soon'
    },
    {
      id: 7,
      src: "/brand-img/coming-soon-book5.png",
      title: 'The Truth About Giving in the Church',
      author: 'by: Eric Mills',
      category: 'Coming Soon'
    },
    {
      id: 8,
      src: "/brand-img/coming-soon-book6.png",
      title: 'Mystforgotten Chronicles - Hopeful Purpose',
      author: 'by: Hayden M Rusk',
      category: 'Coming Soon'
    },
    {
      id: 9,
      src: "/brand-img/Published-Books-Section/A. David.png",
      title: 'The Lost Gospel of Rabbits',
      author: 'by: A. David',
      category: 'Published Books',
      url: 'https://a.co/d/0XWuJ4u'
    },
    {
      id: 10,
      src: "/brand-img/Published-Books-Section/Ashlee Griffin.png",
      title: 'Fate: The Alpha King and His Unexpected Mate',
      author: 'by: Ashlee Griffin',
      category: 'Published Books',
      url: 'https://a.co/d/9m6GYKD'
    },
    {
      id: 11,
      src: "/brand-img/Published-Books-Section/C.B. Ryan.png",
      title: 'I am a Werewolf Hunter',
      author: 'by: C.B. Ryan',
      category: 'Published Books',
      url: 'https://a.co/d/bBHqxNO'
    },
    {
      id: 12,
      src: "/brand-img/Published-Books-Section/Carla Fendricks.png",
      title: 'Shattered Without A Break',
      author: 'by: Carla Fendricks',
      category: 'Published Books',
      url: 'https://a.co/d/4fidrBJ'
    },
    {
      id: 13,
      src: "/brand-img/Published-Books-Section/Che A. Abongwa.png",
      title: 'Behind Closed Doors: Male Experience of Domestic Violence in the Age of Denial ',
      author: 'by: Che A. Abongwa',
      category: 'Published Books',
      url: 'https://a.co/d/1nsoajL'
    },
    {
      id: 14,
      src: "/brand-img/Published-Books-Section/Chhavyvann So.png",
      title: 'Silent Fear: The True Story of my Life ',
      author: 'by: Chhavyvann So',
      category: 'Published Books',
      url: 'https://a.co/d/0fhsaTT'
    },
    {
      id: 15,
      src: "/brand-img/Published-Books-Section/Christopher Allen.png",
      title: 'Vetting The Book of Enoch For The Last Days',
      author: 'by: Christopher Allen',
      category: 'Published Books',
      url: 'https://a.co/d/hPZVuF3'
    },
    {
      id: 16,
      src: "/brand-img/Published-Books-Section/D.T. Weiss.png",
      title: 'ANOMALOUS: Exploring UFOs, Non-Human-Intelligence and Related Phenomena',
      author: 'by: D.T. Weiss',
      category: 'Published Books',
      url: 'https://a.co/d/d0zNDDB'
    },
    {
      id: 17,
      src: "/brand-img/Published-Books-Section/David Wolfson.png",
      title: 'Financial Syndicate: Some Job Opportunities Go Too Far',
      author: 'by: David Wolfson',
      category: 'Published Books',
      url: 'https://a.co/d/0XWuJ4u'
    },
    {
      id: 18,
      src: "/brand-img/Published-Books-Section/Dr. Joshan A. Flowers, DSL.png",
      title: 'Imposter Syndrome: Silencing the Self-Doubt Within the Workplace',
      author: 'by: Dr. Joshan A. Flowers, DSL',
      category: 'Published Books',
      url: 'https://a.co/d/9OBXNZs'
    },
    {
      id: 19,
      src: "/brand-img/Published-Books-Section/Edward Agbai.png",
      title: 'The 2023 Elections in Nigeria: Actors, Intrigues, and Winners',
      author: 'by: Edward Agbai',
      category: 'Published Books',
      url: 'https://a.co/d/8W8RCsb'
    },
    {
      id: 20,
      src: "/brand-img/Published-Books-Section/Evan M Franzen.png",
      title: 'Steven the Railroad Teen',
      author: 'by: Edward Agbai',
      category: 'Published Books',
      url: 'https://a.co/d/hLhYHea'
    },
    {
      id: 21,
      src: "/brand-img/Published-Books-Section/Frank Willard Morgan.png",
      title: "Jesus in Action at His Feasts: How John's Entire Gospel Builds on Jewish Festal Scriptures",
      author: 'by: Frank Willard Morgan',
      category: 'Published Books',
      url: 'https://a.co/d/9RWZI95'
    },
    {
      id: 22,
      src: "/brand-img/Published-Books-Section/J. Grace.png",
      title: "Are You Ready For Us?",
      author: 'by: J. Grace',
      category: 'Published Books',
      url: 'https://a.co/d/6Y9etUb'
    },
    {
      id: 23,
      src: "/brand-img/Published-Books-Section/J. L. Schaffer.png",
      title: "Caught in the Horizon",
      author: 'by: J. L. Schaffer',
      category: 'Published Books',
      url: 'https://a.co/d/3fKMB5m'
    },
    // {
    //     id: 24,
    //     src: "/brand-img/Published-Books-Section/J. L. Schaffer.png",
    //     title: "Caught in the Horizon",
    //     author: 'by: J. L. Schaffer',
    //     category: 'Published Books',
    //     url: 'https://a.co/d/3fKMB5m'
    // },
    {
      id: 25,
      src: "/brand-img/Published-Books-Section/J.E. Grace.png",
      title: "Mary and Her Little Lamby (Story-Song Series)",
      author: 'by: J.E. Grace',
      category: 'Published Books',
      url: 'https://a.co/d/bVRxqZd'
    },
    {
      id: 26,
      src: "/brand-img/Published-Books-Section/Jeff Ramin.png",
      title: "What More?",
      author: 'by: Jeff Ramin',
      category: 'Published Books',
      url: 'https://a.co/d/du0jfrb'
    },
    {
      id: 27,
      src: "/brand-img/Published-Books-Section/K. C. Climer  pt 1.png",
      title: "Cataclysm: The Rise of Teatrie Part 1",
      author: 'by: K. C. Climer ',
      category: 'Published Books',
      url: 'https://a.co/d/b8Rt1SZ'
    },
    {
      id: 28,
      src: "/brand-img/Published-Books-Section/Katie Loftis  -1.png",
      title: "Thorns are more Deadly",
      author: 'by: Katie Loftis',
      category: 'Published Books',
      url: 'https://a.co/d/7Ny4KeH'
    },
    {
      id: 29,
      src: "/brand-img/Published-Books-Section/Katie Loftis.png",
      title: "Dirt is Forever Deadly",
      author: 'by: Katie Loftis',
      category: 'Published Books',
      url: 'https://a.co/d/icKCEyF'
    },
    {
      id: 30,
      src: "/brand-img/Published-Books-Section/Larry NiMarLee.png",
      title: "The Man With The Knowledge Of Eleven-Eleven",
      author: 'by: Larry NiMarLee',
      category: 'Published Books',
      url: 'https://a.co/d/4mR2Fqx'
    },
    {
      id: 31,
      src: "/brand-img/Published-Books-Section/Leslie Vick.png",
      title: "Finding Our Way",
      author: 'by: Leslie Vick ',
      category: 'Published Books',
      url: 'https://a.co/d/17IqqNj'
    },
    {
      id: 32,
      src: "/brand-img/Published-Books-Section/Lesvi Ferrel -2.png",
      title: "Love and Laughter: Stories Between Abuelita and Her Little Grandchildren",
      author: 'by: Lesvi Ferrel',
      category: 'Published Books',
      url: 'https://a.co/d/2o8sa4k'
    },
    {
      id: 33,
      src: "/brand-img/Published-Books-Section/Lesvi Ferrel.png",
      title: "Free Yourself From Pain: Therapeutic Massages for Fibromyalgia, Neuropathy, and Body Reduction",
      author: 'by: Lesvi Ferrel',
      category: 'Published Books',
      url: 'https://a.co/d/1Tbi2T6'
    },
    {
      id: 34,
      src: "/brand-img/Published-Books-Section/Louis Crump Smithwick.png",
      title: "Gathering: A Collection of Poetry",
      author: 'by: Louis Crump Smithwick',
      category: 'Published Books',
      url: 'https://a.co/d/3w5Jxy7'
    },
    {
      id: 35,
      src: "/brand-img/Published-Books-Section/Megan Siebenlist.png",
      title: "Postpartum & Me",
      author: 'by: Megan Siebenlist',
      category: 'Published Books',
      url: 'https://a.co/d/aGD3kw4'
    },
    {
      id: 36,
      src: "/brand-img/Published-Books-Section/Michael Garrell.png",
      title: "All Blondes Live In Manhattan",
      author: 'by: Michael Garrell',
      category: 'Published Books',
      url: 'https://www.barnesandnoble.com/w/all-blondes-live-in-manhattan-michael-garrell/1145938971'
    },
    {
      id: 37,
      src: "/brand-img/Published-Books-Section/Michele Angelique Vann.png",
      title: "We Are Going to Turn This Thing Around: How to Turn Trauma into Triumph",
      author: 'by: Michele Angelique Vann',
      category: 'Published Books',
      url: 'https://a.co/d/8AMmMQT'
    },
    {
      id: 38,
      src: "/brand-img/Published-Books-Section/Neil Dutta.png",
      title: "Unravelling the World: Adventures Across Continents",
      author: 'by: Neil Dutta',
      category: 'Published Books',
      url: 'https://a.co/d/c8rkJFV'
    },
    {
      id: 39,
      src: "/brand-img/Published-Books-Section/Pamela Avis Harry.png",
      title: "I Am a Girl",
      author: 'by: Pamela Avis Harry',
      category: 'Published Books',
      url: 'https://a.co/d/cx73np1'
    },
    {
      id: 40,
      src: "/brand-img/Published-Books-Section/Ready Writer.png",
      title: "There's No Middle Ground, You Will Either Run to, or Run from This Book",
      author: 'by: Ready Writer',
      category: 'Published Books',
      url: 'https://a.co/d/15EsENy'
    },
    {
      id: 41,
      src: "/brand-img/Published-Books-Section/Reginald Wade.png",
      title: "An Uncivilized State",
      author: 'by: Reginald Wade',
      category: 'Published Books',
      url: 'https://a.co/d/109dGId'
    },
    {
      id: 42,
      src: "/brand-img/Published-Books-Section/Rob Sturgeon.png",
      title: "A Tale Told by a Timber Ghost-Spirit ",
      author: 'by: Rob Sturgeon',
      category: 'Published Books',
      url: 'https://a.co/d/eNzTRtZ'
    },
    {
      id: 43,
      src: "/brand-img/Published-Books-Section/Robert A Eckess.png",
      title: "Stewart, BC History",
      author: 'by: Robert A Eckess',
      category: 'Published Books',
      url: 'https://a.co/d/8MueLIB'
    },
    {
      id: 44,
      src: "/brand-img/Published-Books-Section/Rosetta Khalideen.png",
      title: "Time and the River",
      author: 'by: Rosetta Khalideen',
      category: 'Published Books',
      url: 'https://a.co/d/4uN6KrO'
    },
    {
      id: 45,
      src: "/brand-img/Published-Books-Section/Scott Andrews -2.png",
      title: "Rowen's Secrets: The Quest for the Templar Reliquaries - Part Two",
      author: 'by: Scott Andrews ',
      category: 'Published Books',
      url: 'https://a.co/d/eqnK9Yr'
    },
    {
      id: 46,
      src: "/brand-img/Published-Books-Section/Scott Andrews.png",
      title: "The Quest for the Templar Reliquaries: Rowen’s Secret - Part One",
      author: 'by: Scott Andrews ',
      category: 'Published Books',
      url: 'https://a.co/d/caE3lye'
    },
    {
      id: 47,
      src: "/brand-img/Published-Books-Section/Sherrie Campbell.png",
      title: "The Kingdom",
      author: 'by: Sherrie Campbell',
      category: 'Published Books',
      url: 'https://a.co/d/20fxiNk'
    },
    {
      id: 48,
      src: "/brand-img/Published-Books-Section/Terry-Ann Reid.png",
      title: "My Phonics Book: With Simple Words & Sentences",
      author: 'by: Terry-Ann Reid ',
      category: 'Published Books',
      url: 'https://a.co/d/7dBVBkz'
    },
    {
      id: 49,
      src: "/brand-img/Published-Books-Section/Tonya Richardson.png",
      title: "My Life in Poetry",
      author: 'by: Tonya Richardson',
      category: 'Published Books',
      url: 'https://a.co/d/8pwWdLC'
    },
    {
      id: 50,
      src: "/brand-img/Published-Books-Section/Vikki LeBeau.png",
      title: "Cancer Deception: Lean into the Message Behind the Truth",
      author: 'by: Vikki LeBeau',
      category: 'Published Books',
      url: 'https://www.amazon.com/dp/B0C3G6H7I8'
    },
    {
      id: 51,
      src: "/brand-img/Published-Books-Section/Zach Berger.png",
      title: "The Cocktail Playbook: 32 Game-Changing Recipes",
      author: 'by: Zach Berger',
      category: 'Published Books',
      url: 'https://www.amazon.com/dp/B0C1J2K3L4'
    },
    {
      id: 52,
      src: "/brand-img/Published-Books-Section/Zulfi Ahmed.png",
      title: "Why Quit?: The importance of commitment and follow through",
      author: 'by: Zulfi Ahmed',
      category: 'Published Books',
      url: 'https://a.co/d/0QRWazP'
    },
    {
      id: 53,
      src: "/brand-img/Published-Books-Section/Shiela Orsot.png",
      title: "JujuBean Adventures: OooBoys Burgers",
      author: 'by: Shiela Orsot',
      category: 'Published Books',
      url: 'https://a.co/d/6eOGrwT'
    },
    {
      id: 54,
      src: "/brand-img/Published-Books-Section/World Association for Academic Doctors.png",
      title: "Global Terrorism: Quest for Social and Economic Justice",
      author: 'by: World Association for Academic Doctors ',
      category: 'Published Books',
      url: 'https://a.co/d/40DWfAu'
    },
    {
      id: 55,
      src: "/brand-img/Published-Books-Section/David Van FleetNot.png",
      title: "Ella's Songs",
      author: 'by: David D. Van Fleet',
      category: 'Published Books',
      url: 'https://a.co/d/b3q8TeH'
    },
    {
      id: 56,
      src: "/brand-img/Published-Books-Section/K. C. Climer  pt 2Not.png",
      title: "Cataclysm: The Rise of Teatrie Part 2",
      author: 'by: K. C. Climer',
      category: 'Published Books',
      url: 'https://a.co/d/aZVedtv'
    },
    {
      id: 57,
      src: "/brand-img/Published-Books-Section/Angel Mercado.png",
      title: "The Well of Hope: Bloodlines",
      author: 'by: Angel Mercado',
      category: 'Published Books',
      url: 'https://a.co/d/4QTnH26'
    },
    {
      id: 58,
      src: "/brand-img/Published-Books-Section/56.png",
      title: "Facing Challenges: A Warrior's Story of Overcoming",
      author: 'by: Lesvi Ferrel',
      category: 'Published Books',
      url: 'https://a.co/d/aQtOC47'
    },
    {
      id: 59,
      src: "/brand-img/Published-Books-Section/60.png",
      title: "I Am a Boy",
      author: 'by: Pamela Avis Harry',
      category: 'Published Books',
      url: 'https://a.co/d/iwntism'
    },

  ];

  const filteredBooks = bookss.filter(book => book.category === activeCategory);

  // Form Integration
  const { submitMainContactForm } = useHubspotForm();
  const [email, setEmail] = useState("");
  const [fullName, setFullName] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [message, setMessage] = useState("");
  const [showSuccess, setShowSuccess] = useState(false);
  const [phoneError, setPhoneError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const lightboxRef = useRef(null);
  useEffect(() => {
    if (typeof window !== "undefined" && !lightboxRef.current) {
      import('glightbox').then((GLightboxModule) => {
        const GLightbox = GLightboxModule.default;
        lightboxRef.current = GLightbox({
          selector: '.glightbox'
        });
      });
    }

    return () => {
      if (lightboxRef.current) {
        lightboxRef.current.destroy();
      }
    };
  }, []);

  const steps = [
    { title: "Editing", imgTop: "/images/p-img-top.webp", imgBottom: "/images/p-img-bottom.webp", img: "/images/p-img.webp", img1: "/images/p-img1.webp", icon: "/images/Editing.png" },
    { title: "Proofreading", imgTop: "/images/p-img-top.webp", imgBottom: "/images/p-img-bottom.webp", img: "/images/p-img.webp", img1: "/images/p-img1.webp", icon: "/images/Proofreading.png" },
    { title: "TypeSetting", imgTop: "/images/p-img-top.webp", imgBottom: "/images/p-img-bottom.webp", img: "/images/p-img.webp", img1: "/images/p-img1.webp", icon: "/images/Typesetting & Layout adjustment.png" },
    { title: "Layout Adjustment", imgTop: "/images/p-img-top.webp", imgBottom: "/images/p-img-bottom.webp", img: "/images/p-img.webp", img1: "/images/p-img1.webp", icon: "/images/Typesetting & Layout adjustment.png" },
    { title: "Formatting", imgTop: "/images/p-img-top.webp", imgBottom: "/images/p-img-bottom.webp", img: "/images/p-img.webp", img1: "/images/p-img1.webp", icon: "/images/Formatting.png" },
    { title: "Cover Designing", imgTop: "/images/p-img-top.webp", imgBottom: "/images/p-img-bottom.webp", img: "/images/p-img.webp", img1: "/images/p-img1.webp", icon: "/images/Cover Design.png" },
    { title: "Cover Adjustment", imgTop: "/images/p-img-top.webp", imgBottom: "/images/p-img-bottom.webp", img: "/images/p-img.webp", img1: "/images/p-img1.webp", icon: "/images/Cover Design.png" },
    { title: "Publishing", imgTop: "/images/p-img-top.webp", imgBottom: "/images/p-img-bottom.webp", img: "/images/p-img.webp", img1: "/images/p-img1.webp", icon: "/images/Publishing.png" },
    // ... Add other steps similarly
  ];


  const processItems = [
    { icon: '/images/Editing.png', text: 'Editing' },
    { icon: '/images/Proofreading.png', text: 'Proofreading' },
    { icon: '/images/Typesetting & Layout adjustment.png', text: 'TypeSetting' },
    { icon: '/images/Typesetting & Layout adjustment.png', text: 'Layout Adjustment' },
    { icon: '/images/Formatting.png', text: 'Formatting' },
    { icon: '/images/Cover Design.png', text: 'Cover Designing' },
    { icon: '/images/Cover Design.png', text: 'Adjustment' },
    { icon: '/images/Publishing.png', text: 'Publishing' },
  ];


  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex(prevIndex => (prevIndex + 1) % steps.length);
    }, 3000); // Change step every 3 seconds
    return () => clearInterval(interval);
  }, []);

  // Object
  const packagesCard = [
    {
      id: 1,
      image: "/images/pp1.png",
      title: "Beginner",
      description: "Launch your book with our Beginner Package, offering comprehensive editing, custom cover art, multi-platform formatting, Amazon optimization, 1 ISBN, and full royalties with a few paperback copies."
    },
    {
      id: 2,
      image: "/images/pp2.png",
      title: "Standard",
      description: "Enhance your publishing experience with our Standard Package, which ensures meticulous editing, versatile publishing options and 2 ISBNs, complete with a full suite of formats and copies for distribution."
    },
    {
      id: 3,
      image: "/images/pp3.png",
      title: "Expert",
      description: "Propel your project to new peaks with our Expert Package, which includes advanced editing, 3 ISBNs, a dynamic website, a video trailer, and widespread distribution, ensuring full ownership and royalties."
    },
    {
      id: 4,
      image: "/images/pp4.png",
      title: "Enterprise",
      description: "Embark on your authorial journey with our Enterprise Package, which encompasses detailed editing, captivating cover design, strategic marketing, 3 ISBNs, and extensive distribution to bring your book to readers worldwide."
    }
  ];

  // Books Object
  const books = [
    { src: "/images/bb-01.png", width: 260, height: 700, type: "right", alt: "book mobile img ten" },
    { src: "/images/bb-02.png", width: 260, height: 700, type: "top", alt: "book mobile img eleven" },
    { src: "/images/bb-03.png", width: 260, height: 700, type: "top", alt: "book mobile img twelve" },
    { src: "/images/bb-04.png", width: 260, height: 500, type: "right", alt: "book mobile img thirteen" },
    { src: "/images/bb-05.png", width: 260, height: 289, type: "top", alt: "book mobile img fifteen" },
    { src: "/images/bb-06.png", width: 260, height: 289, type: "bottom", alt: "book mobile img sixteen" },
    { src: "/images/bb-07.png", width: 260, height: 289, type: "left", alt: "book mobile img seventeen" },
    { src: "/images/bb-08.png", width: 260, height: 289, type: "top", alt: "book mobile img eighteen" }
  ];


  // Object
  const clientLogos = [
    {
      href: "https://goo.gl/maps/D6kJBoXBJYwcZWkP7",
      src: "/images/Google Partner.png",
      alt: "LOGO",
      width: 130,
      height: 60
    },
    {
      href: "https://www.bbb.org/ca/on/richmond-hill/profile/publishers-book/pine-book-writing-inc-0107-1406919",
      src: "/images/BBB.png",
      alt: "LOGO",
      width: 130,
      height: 60
    },
    {
      href: "https://www.trustpilot.com/review/pinebookwriting.com",
      src: "/images/Trustpilot.png",
      alt: "LOGO",
      width: 130,
      height: 60
    },
    {
      href: "https://www.yelp.com/biz/pine-book-writing-richmond-hill",
      src: "/images/Yelp.png",
      alt: "LOGO",
      width: 130,
      height: 60
    },
    {
      href: "https://clutch.co/profile/pine-book-writing",
      src: "/images/Clutch.png",
      alt: "LOGO",
      width: 130,
      height: 60
    }
  ];


  // useEffect(() => {
  //   setTimeout(() => {
  //     router.push('/publishing-lp');
  //   }, 3000);
  // }, [router]);


  const handleChange = (e) => {
    const { name, value } = e.target;
    const setters = {
      fullName: setFullName,
      email: setEmail,
      message: setMessage,
      phoneNumber: setPhoneNumber,
    };

    const setter = setters[name];
    if (setter) {
      if (name === "phoneNumber") {
        const phoneRegex = /^\d{0,15}$/;
        if (phoneRegex.test(value)) {
          setter(value);
          setPhoneError("");
        } else {
          setPhoneError("Enter a valid international phone number");
        }
      } else {
        setter(value);
      }
    }
  };

  const submitLeadToCRM = async (payload) => {
    const res = await fetch("/api/lead-capture", {
      method: "POST",
      keepalive: true,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    const data = await res.json().catch(() => ({}));

    return {
      success: res.ok && data?.success !== false,
      status: res.status,
      data,
    };
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (phoneNumber.length < 9 || phoneNumber.length > 15) {
      setPhoneError("Enter a valid international phone number");
      return;
    }

    setIsSubmitting(true);

    const leadCapturePayload = {
      fullName,
      email,
      phoneNumber,
      message,
      // optional: service field agar ho:
      // service: selectedService || category || "",
    };

    try {
      const accepted = await firstSuccessfulSubmission([
        submitMainContactForm(fullName, email, phoneNumber, message).then(Boolean),
        fetch("/api/send-signup-email", {
          method: "POST",
          keepalive: true,
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            fullName,
            email,
            phoneNumber,
            message,
            formType: "contact",
            countryCode: "",
            referringPage: document.referrer || "Direct",
            currentPage: window.location.href,
          }),
        }).then(async (res) => {
          const data = await res.json().catch(() => ({}));
          return res.ok && data?.success !== false;
        }),
        submitLeadToCRM(leadCapturePayload).then((result) => result?.success === true),
      ]);

      if (accepted) {
        setShowSuccess(true);
        window.location.href = "thankyou-offer";
      } else {
        console.error("No lead destination confirmed the submission");
      }
    } catch (error) {
      console.error("Form submission error:", error);
    } finally {
      setIsSubmitting(false);
    }
  };



  const [openFAQ, setOpenFAQ] = useState(null);
  const toggleFAQ = (index) => {
    setOpenFAQ(openFAQ === index ? null : index);
  };

  const faqData = [
    { question: "How do I self-publish my book?", answer: "Self-publishing your book with Pine Book Publishing is simple. Start by submitting your manuscript, and our team will guide you through the editing, formatting, and cover design process." },
    { question: "Is publishing a book difficult?", answer: "Publishing a book doesn't have to be difficult, especially with Pine Book Publishing's support." },
    { question: "What is an ISBN and do I need one?", answer: "An ISBN (International Standard Book Number) is a unique identifier for your book used by retailers, libraries, and distributors." },
    { question: "Will I need to have my book copyrighted?", answer: "While your book is automatically copyrighted upon creation, registering your copyright provides additional legal protection." },
    { question: "Do you offer design services?", answer: "Yes, Pine Book Publishing offers comprehensive design services, including cover design, typesetting, and layout adjustment." },
    { question: "How do you handle distribution and marketing of books?", answer: "Pine Book Publishing handles distribution and marketing for your books, ensuring they reach the widest audience possible." }
  ];

  const settings = {
    // slidesPerView: 3,
    // speed: 500,
    // loop: true,
    // speed:1000,
    // arrows:true,
    // autoplay:true,
    // autoplay: {
    //   delay: 300
    // },
    breakpoints: {
      414: {
        slidesPerView: 2,
        navigation: false,
        Pagination: false,
      },
      768: {
        slidesPerView: 2,
        navigation: false,
        Pagination: false,
      },
      1024: {
        slidesPerView: 3,
        autoplay: {
          delay: 200,
        },
      },
    },
  };

  function Counter({ from, to, val, className = "font-poppins text-black" }) {
    const counterKey = `${to}${val}`;
    const hasAnimatedBefore = animatedBookOfferCounters.has(counterKey);
    const [count, setCount] = useState(hasAnimatedBefore ? to : from);
    const nodeRef = useRef(null);
    const inView = useInView(nodeRef, { once: true });
    const isAnimating = useRef(false);

    useEffect(() => {
      if (hasAnimatedBefore) {
        setCount(to);
        return;
      }

      if (inView && !isAnimating.current) {
        let frameId;
        const duration = 2400;
        const startTime = performance.now();
        const change = to - from;
        isAnimating.current = true;

        const tick = (now) => {
          const elapsed = Math.min((now - startTime) / duration, 1);
          const eased = 1 - Math.pow(1 - elapsed, 3);

          setCount(Math.round(from + change * eased));

          if (elapsed < 1) {
            frameId = requestAnimationFrame(tick);
          } else {
            setCount(to);
            animatedBookOfferCounters.add(counterKey);
            isAnimating.current = false;
          }
        };

        setCount(from);
        frameId = requestAnimationFrame(tick);

        return () => {
          cancelAnimationFrame(frameId);
          isAnimating.current = false;
        };
      }
    }, [counterKey, from, hasAnimatedBefore, inView, to]);

    return (
      <span className={className} ref={nodeRef}>
        {count}{val}
      </span>
    );
  }

  const handleOpenChat = () => {
    openExpertChat();
  };

  const handleOfferNavClick = (event, href) => {
    if (!href.startsWith("#")) return;

    event.preventDefault();
    setOfferNavOpen(false);

    const section = document.querySelector(href);
    if (!section) return;

    const headerOffset = 165;
    const sectionTop = section.getBoundingClientRect().top + window.pageYOffset - headerOffset;

    window.scrollTo({
      top: sectionTop,
      behavior: "smooth",
    });
  };

  const marketingPackages = [
    {
      title: "Rising Author Program",
      label: "",
      originalPrice: "$19,999",
      salePrice: "$12,499",
      discount: "37% OFF",
      // description: "A premium author marketing package focused on high-visibility promotion, media exposure, sales acceleration, and long-term branding support.",
      sections: [
        {
          heading: "Elite Visibility",
          items: ["Times Square Promotion", "Literary Exhibition Placement"],
        },
        {
          heading: "Media Exposure",
          items: ["Author Interviews", "Press Campaigns"],
        },
        {
          heading: "Sales Acceleration",
          items: ["Amazon Best Seller Campaign"],
        },
        {
          heading: "Long-Term Support",
          items: ["Dedicated Marketing Strategist", "12 Months Author Branding Support"],
        },
        {
          heading: "Guarantees",
          items: ["No Royalties Share", "100% Ownership Rights", "100% Satisfaction"],
        },
      ],
    },
    {
      title: "Bestselling Author Program",
      label: "Everything included in the Author Visibility Package, plus:",
      originalPrice: "$34,999",
      salePrice: "$24,999",
      discount: "28% OFF",
      // description: "Everything included in the Author Visibility Package, plus expanded visibility, media exposure, sales acceleration, brand expansion, and long-term author support.",
      sections: [
        {
          heading: "Elite Visibility",
          items: ["International Book Fair Representation"],
        },
        {
          heading: "Media Exposure",
          items: ["Podcast Tour Campaign", "Premium Author Interview Placements"],
        },
        {
          heading: "Sales Acceleration",
          items: ["Advanced Amazon Best Seller Campaigns", "Influencer Marketing Campaign"],
        },
        {
          heading: "Brand Expansion",
          items: ["Retail Bookstore Placement", "Global Distribution Growth"],
        },
        {
          heading: "Long-Term Support",
          items: ["Quarterly Performance Reviews", "24 Months Author Branding Support"],
        },
        {
          heading: "Guarantees",
          items: ["No Royalties Share", "100% Ownership Rights", "100% Satisfaction"],
        },
      ],
    },
    {
      title: "Legacy Author Program",
      label: "Everything included in the Author Influence Package, plus:",
      originalPrice: "$69,999",
      salePrice: "$49,999",
      discount: "28% OFF",
      // description: "Everything included in the Author Influence Package, plus premium visibility, expanded media outreach, sales acceleration, brand expansion, and long-term author branding support.",
      sections: [
        {
          heading: "Elite Visibility",
          items: ["Premium International Book Fair Representation", "Multi-Event Literary Exhibition Placement"],
        },
        {
          heading: "Media Exposure",
          items: ["Multi-Podcast Tour Campaign", "National & International Press Outreach"],
        },
        {
          heading: "Sales Acceleration",
          items: ["Comprehensive Amazon Best Seller Campaigns", "Expanded Influencer Marketing Network", "Reader Outreach Campaigns"],
        },
        {
          heading: "Brand Expansion",
          items: ["Merchandise Creation & Development", "Expanded Retail Placement Opportunities", "Enhanced Global Distribution Strategy"],
        },
        {
          heading: "Long-Term Support",
          items: ["Dedicated Marketing Team", "Quarterly Performance Reviews", "36 Months Author Branding Support"],
        },
        {
          heading: "Guarantees",
          items: ["No Royalties Share", "100% Ownership Rights", "100% Satisfaction"],
        },
      ],
    },
  ];

  return (
    <>
      <div className="book-offer-popup-theme">
        <HomePopupNewLp openRequest={thanksgivingOpenRequest} />
      </div>
      {/* <HalloweenScrollPumpkin /> */}
      <Head>
        <title>Book Publishing Services | Pine Book Publishing</title>
        <meta
          name="description"
          content="Hire Professional Book Publishing company. At Pine Book Publishing, we provide to comprehensive book publishing services. Your Trusted Book Writing Partners In The USA And Canada."
        />
        <meta name="google-site-verification" content="v2pKJGIZnMWCWw2QC5nuRPYT5gvDQlUtT0lZYFIhHYo" />
        <link rel="shortcut icon" href="/images/fav.png" />
        <meta name="robots" content="noindex" />

        {/* Google tag Manager Script */}
        <script async src="https://www.googletagmanager.com/gtag/js?id=AW-16471224604"></script>
        <script
          dangerouslySetInnerHTML={{
            __html: `
                window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date()); gtag('config', 'AW-16471224604'); 
              `,
          }}
        />
        <Script id="microsoft-uet" strategy="beforeInteractive">
          {`
          window.uetq = window.uetq || [];

          window.uetq.push('consent', 'default', {
            'ad_storage': 'denied'
          });

          (function(w,d,t,u,o)
          {
            w[u]=w[u]||[];
            o.ts=(new Date).getTime();

            var n=d.createElement(t);

            n.src="https://bat.bing.net/bat.js?ti="+o.ti+
              ("uetq"!=u ? "&q="+u : "");

            n.async=1;

            n.onload=n.onreadystatechange=function()
            {
              var s=this.readyState;

              if (!s || s==="loaded" || s==="complete")
              {
                o.q=w[u];
                w[u]=new UET(o);
                w[u].push("pageLoad");
                n.onload=n.onreadystatechange=null;
              }
            };

            var i=d.getElementsByTagName(t)[0];
            i.parentNode.insertBefore(n,i);

          })(window, document, "script", "uetq", {
            ti: "97267008",
            enableAutoSpaTracking: true
          });
        `}
        </Script>

      </Head>
      <main id="home" className="book-publishing-offer-page">
        <GoogleTranslateWidget />

        {/* <Header /> */}
        <header className={`book-offer-header${offerHeaderScrolled ? " is-scrolled" : ""}`}>
          <div className="book-offer-topbar">
            <div className="book-offer-topbar__inner">
              <Link href="tel:8887867135"><Phone size={14} aria-hidden="true" />Call Now</Link>
              <Link href="mailto:support@pinebookpublishing.com"><Mail size={14} aria-hidden="true" />support@pinebookpublishing.com</Link>
              <button type="button" onClick={handleOpenChat}><MessageCircle size={14} aria-hidden="true" />Talk to an Expert<ArrowUpRight size={14} aria-hidden="true" /></button>
              <LanguageSelectorDropdown />
            </div>
          </div>

          <div ref={offerNavbarSlotRef}>
            <div ref={offerNavbarRef} className="book-offer-navbar">
              <div className="book-offer-navbar__inner">
                <Link className="book-offer-navbar__logo" href="/book-publishing-offer" aria-label="Pine Book Publishing">
                  <Image alt="Pine Book Publishing" src="/brand-img/christmas-logo-PBP.gif" width={330} height={120} priority />
                </Link>

                <button
                  type="button"
                  className="book-offer-navbar__toggle"
                  onClick={() => setOfferNavOpen((open) => !open)}
                  aria-label="Toggle navigation"
                  aria-expanded={offerNavOpen}
                >
                  <span></span>
                  <span></span>
                  <span></span>
                </button>

                <nav className={`book-offer-navbar__menu ${offerNavOpen ? "is-open" : ""}`}>
                  <ul>
                    {offerNavLinks.map((item) => (
                      <li key={item.href}>
                        <Link href={item.href} onClick={(event) => handleOfferNavClick(event, item.href)}>{item.label}</Link>
                      </li>
                    ))}
                  </ul>
                </nav>
                <button type="button" className="book-offer-navbar__quote" onClick={openQuotePopup}>Get a Quote <span aria-hidden="true">→</span></button>
              </div>
            </div>
          </div>
        </header>
        {/* <HomePopup /> */}
        {/* <Hero  /> */}
        <Hero Component={HeroFormBookOffer} lightBackground christmasTheme>
          <OfferActionButtons label="Publish Your Book Now" alignLeft allGreen onTalkToExpert={openQuotePopup} />
        </Hero>
        {/* <HeroFormBookOffer /> */}
        <PopupBundleBookPublish referenceDesign isOpen={isModalOpen} onClose={closeModal} service={selectedService} />

        <section className="brnd-slider bg-black overflow-hidden">
          {/* <AnimateFade type={"right"}> */}
          <div className="container grid grid-cols-1 width-container position-relative">
            <div className="container mx-auto position-relative">
              <div className="book-sell-text ">
                <h3 className="font-poppins text-xl md:text-xl leading-3 font-bold">Sell Your <br></br> <span>Book With</span></h3>
              </div>
              <div className="bnd-slider offer-logo-marquee flex py-7">
                <div className="offer-logo-track">
                  {[0, 1, 2].map((group) => (
                    <div key={`offer-logo-set-${group}`} className="offer-logo-set">
                      {[
                        { src: "/images/Smashwords.png", width: 110, height: 80, className: "custom-logo-size" },
                        { src: "/images/Barnes-and-Noble.png", width: 70, height: 80 },
                        { src: "/images/Google-Books.png", width: 100, height: 80 },
                        { src: "/images/Draft2digital.png", width: 100, height: 120, className: "custom-logo-size" },
                        { src: "/images/logo5.png", width: 100, height: 80 },
                        { src: "/images/logo6.png", width: 100, height: 80 },
                        { src: "/images/logo7.png", width: 100, height: 80 },
                        { src: "/images/logo8.png", width: 100, height: 80 },
                      ].map((logo, idx) => (
                        <a key={`offer-logo-${group}-${idx}`} href="#" className="offer-logo-item">
                          <Image
                            alt="LOGO"
                            src={logo.src}
                            width={logo.width}
                            height={logo.height}
                            className={logo.className}
                            loading="lazy"
                          />
                        </a>
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
          {/* </AnimateFade> */}
        </section>


        <section className="book-offer-stats">
          {/* <div className="book-offer-stats__intro"><span>OUR IMPACT</span><h2>Stories published. Milestones achieved.</h2></div> */}
          <div className="book-offer-stats__grid">
            <div className="book-offer-stats__item">
              <div className="book-offer-stats__icon"><Award size={22} aria-hidden="true" /></div>
              <strong>
                <Counter from={0} to={100} val={"%"} className="book-offer-stats__count" />
              </strong>
              <span>
                Rights Ownership
              </span>
            </div>
            <div className="book-offer-stats__item">
              <div className="book-offer-stats__icon"><Trophy size={22} aria-hidden="true" /></div>
              <strong>
                <Counter from={0} to={99} val={"%"} className="book-offer-stats__count" />
              </strong>
              <span>
                Client Satisfaction
              </span>
            </div>
            <div className="book-offer-stats__item">
              <div className="book-offer-stats__icon"><BookOpen size={22} aria-hidden="true" /></div>
              <strong>
                <Counter from={0} to={500} val={"+"} className="book-offer-stats__count" />
              </strong>
              <span>
                Published Books

              </span>
            </div>
            <div className="book-offer-stats__item">
              <div className="book-offer-stats__icon"><Library size={22} aria-hidden="true" /></div>
              <strong>
                <Counter from={0} to={50} val={"k+"} className="book-offer-stats__count" />
              </strong>
              <span>
                Books Sold
                {/* <br /> */}

              </span>
            </div>
          </div>
        </section>

        <section id="about" className="about pt-14 overflow-hidden">
          <div className="container mx-auto px-5 md:px-0 w-100 lg:w-5/6">
            <div className="offer-about-layout grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 items-center">
              {/* <AnimateFade type={"top"}> */}
              <div className="abt-txt m1-h p1">
                <div className="offer-about-eyebrow"><span />ABOUT US</div>
                <h2 className="offer-about-title">Pine Book <span>Publishing</span></h2>
                <p className="pt-3">
                  At Pine Book Publishing, we know that many authors have great stories but often need the right support to get them ready for readers. That's why we're here. Our goal is to make publishing easier by offering professional editing, publishing, and marketing services that help every book stand out in a competitive market. We believe every author deserves a smooth publishing experience and a team they can trust.
                </p>
                <p className="offer-about-support">
                  From the day you decide to publish until your book reaches readers around the world, our experienced professionals work closely with you, offering guidance, honest support, and the attention your book deserves every step of the way.
                </p>
                <div className="offer-about-services">
                  <span><Award size={16} aria-hidden="true" />Expert editing</span>
                  <span><BookOpen size={16} aria-hidden="true" />Publishing support</span>
                  <span><MessageCircle size={16} aria-hidden="true" />Book marketing</span>
                </div>
                <div className="offer-section-actions flex flex-wrap gap-6">
                  <button type="button" className="book-publishing-cta-btn-3 shadow-xl mt-10 cursor-pointer bg-white" onClick={openQuotePopup}>Publish Your Book Now</button>
                  <button className="book-publishing-cta-btn-2 shadow-xl mt-10 cursor-pointer bg-white"><Link href="tel:8887867135">Call Now</Link></button>
                  <button type="button" className="book-publishing-cta-btn-3 shadow-xl mt-10 cursor-pointer bg-white" onClick={handleOpenChat}>Talk to an Expert</button>
                </div>
                {/* <div className="flex justify-start items-center mt-8 gap-2 md:gap-x-8 client-logo-sec about-logos-sec">
                  {clientLogos.map((logo, index) => (
                    <Link key={index} href={logo.href} target="_blank">
                      <Image
                        alt={logo.alt}
                        src={logo.src}
                        width={logo.width}
                        height={logo.height}
                      />
                    </Link>
                  ))}
                </div> */}
              </div>
              {/* </AnimateFade> */}
              <div className="abt-pic offer-about-visual text-center">
                {/* <AnimateFade type={"left"}> */}
                <Image src={"/images/About-us-img.webp"} width={500} height={570}
                  layout="responsive"
                  loading="lazy"
                  alt="Pine Book Publishing illustration of the creative publishing process"
                />
                {/* </AnimateFade> */}
                {/* <div className="offer-about-caption"><BookOpen size={20} aria-hidden="true" /><div><strong>From manuscript to bookshelf</strong><span>Support at every chapter.</span></div></div> */}
              </div>
            </div>

            <div className="book-joun relative p-5 rounded-lg md:p-10 mb-9">
              <div className="offer-genres__heading">
                <div><span></span></div>
                <div className="offer-genres__arrows">
                  <button type="button" aria-label="Previous book genre" onClick={() => swiperRef3.current?.slidePrev()}><ArrowUpRight style={{ transform: "rotate(-135deg)" }} size={18} aria-hidden="true" /></button>
                  <button type="button" aria-label="Next book genre" onClick={() => swiperRef3.current?.slideNext()}><ArrowUpRight style={{ transform: "rotate(45deg)" }} size={18} aria-hidden="true" /></button>
                </div>
              </div>
              <div className="text-center">
                <Swiper
                  className="offer-genres__slider"
                  spaceBetween={15}
                  slidesPerView={3}
                  loop={true}
                  autoplay={{
                    delay: 2500,
                    disableOnInteraction: false,
                  }}
                  pagination={false}
                  onBeforeInit={(swiper) => {
                    swiperRef3.current = swiper;
                  }}
                  modules={[Navigation, Autoplay, Pagination]}
                  breakpoints={{
                    "@0.00": {
                      slidesPerView: 1,
                      spaceBetween: 10,
                      navigation: {
                        enabled: false,
                      },
                      pagination: false,
                      navigation: true,
                    },
                    "@1.00": {
                      slidesPerView: 3,
                      spaceBetween: 15,
                    },
                  }}
                >
                  <SwiperSlide>
                    <div className="bg-white rounded-xl flex flex-row justify-between items-center border-about-card">
                      <Image
                        src={"/images/b1.png"}
                        width={100}
                        height={100}
                        loading="lazy"
                        alt="book img one"
                      ></Image>
                      <p className="p-4">
                        Explore worlds of knowledge and discovery.
                      </p>
                    </div>
                  </SwiperSlide>

                  <SwiperSlide>
                    <div className="bg-white rounded-xl flex flex-row items-center border-about-card">
                      <Image
                        src={"/images/b2.png"}
                        width={100}
                        height={100}
                        loading="lazy"
                        alt="book img two"
                      ></Image>
                      <p className="p-4">
                        Journey through the lives and experiences of others.
                      </p>
                    </div>
                  </SwiperSlide>

                  <SwiperSlide>
                    <div className="bg-white rounded-xl flex flex-row items-center border-about-card">
                      <Image
                        src={"/images/b3.png"}
                        width={100}
                        height={100}
                        loading="lazy"
                        alt="book img three"
                      ></Image>
                      <p className="p-4">
                        Get lost in imaginary worlds and captivating narratives.
                      </p>
                    </div>
                  </SwiperSlide>

                  <SwiperSlide>
                    <div className="bg-white rounded-xl flex flex-row items-center border-about-card">
                      <Image
                        src={"/images/b4.png"}
                        width={100}
                        height={100}
                        loading="lazy"
                        alt="book img four"
                      ></Image>
                      <p className="p-4">
                        Discover the truth and reality behind fascinating topics.
                      </p>
                    </div>
                  </SwiperSlide>

                  <SwiperSlide>
                    <div className="bg-white rounded-xl flex flex-row items-center border-about-card">
                      <Image
                        src={"/images/b5.png"}
                        width={100}
                        height={100}
                        loading="lazy"
                        alt="book img five"
                      ></Image>
                      <p className="p-4">
                        Dive into the personal stories and reflections of individuals.
                      </p>
                    </div>
                  </SwiperSlide>

                  <SwiperSlide>
                    <div className="bg-white rounded-xl flex flex-row items-center border-about-card">
                      <Image
                        src={"/images/b6.png"}
                        width={100}
                        height={100}
                        loading="lazy"
                        alt="book img six"
                      ></Image>
                      <p className="p-4">
                        Learn about the lives and achievements of remarkable figures.
                      </p>
                    </div>
                  </SwiperSlide>

                  <SwiperSlide>
                    <div className="bg-white rounded-xl flex flex-row items-center border-about-card">
                      <Image
                        src={"/images/b7.png"}
                        width={100}
                        height={100}
                        loading="lazy"
                        alt="book img seven"
                      ></Image>
                      <p className="p-4">
                        Embark on thrilling quests and adrenaline-pumping escapades.
                      </p>
                    </div>
                  </SwiperSlide>

                  <SwiperSlide>
                    <div className="bg-white rounded-xl flex flex-row items-center border-about-card">
                      <Image
                        src={"/images/b8.png"}
                        width={100}
                        height={100}
                        loading="lazy"
                        alt="book img eight"
                      ></Image>
                      <p className="p-4">
                        Indulge in tales of love, passion, and heartwarming connections.
                      </p>
                    </div>
                  </SwiperSlide>

                  <SwiperSlide>
                    <div className="bg-white rounded-xl flex flex-row items-center border-about-card">
                      <Image
                        src={"/images/b9.png"}
                        width={100}
                        loading="lazy"
                        alt="book img nine"
                        height={100}
                      ></Image>
                      <p className="p-4">
                        Experience a collection of diverse stories and perspectives.
                      </p>
                    </div>
                  </SwiperSlide>
                </Swiper>
              </div>
            </div>
          </div>
        </section>

        <section id="packages" className="package pb-5 pt-12">
          <div className="container mx-auto max-w-screen-xl">
            <div className="grid items-center grid-cols-1 text-center m1-h">
              <h3 className="text-3xl font-poppins md:text-4xl font-bold">
                Book Publishing Bundles
              </h3>
              <div className="package-tabs mt-8">
                <button
                  className={activePackageTab === 'publishing' ? 'active' : ''}
                  onClick={() => setActivePackageTab('publishing')}
                >
                  Publishing Packages
                </button>
                <button
                  className={activePackageTab === 'marketing' ? 'active' : ''}
                  onClick={() => setActivePackageTab('marketing')}
                >
                  Marketing Packages
                </button>
              </div>
            </div>

            {/* <div className="grid grid-cols-4 gap-4 items-top"> */}
            {/* <div className="grid grid-cols-1 px-6 mt-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4 xl:gap-x-8">
                        <div className="gap-8 brand-bundle-pack-wrap">
                            <div className="flex items-center pack-box">
                                <Image src={"/images/pp1.png"} width={40} height={50}></Image>
                                <h4 className="pl-2 text-xl font-poppins md:text-2xl">
                                    Standard
                                </h4>
                            </div>
                            <p>
                                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Quis ipsum suspendisse ultrices gravida. Risus commodo viverra maecenas accumsan lacus vel facilisis. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore
                            </p>
                        </div>
                        <div className="brand-bundle-pack-wrap">
                            <div className="flex items-center pack-box">
                                <Image src={"/images/pp2.png"} width={40} height={50}></Image>
                                <h4 className="pl-2 text-xl font-poppins md:text-2xl">
                                    Professional
                                </h4>
                            </div>
                            <p>
                                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Quis ipsum suspendisse ultrices gravida. Risus commodo viverra maecenas accumsan lacus vel facilisis. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore
                            </p>
                        </div>
                        <div className="brand-bundle-pack-wrap">
                            <div className="flex items-center pack-box">
                                <Image src={"/images/pp3.png"} width={40} height={50}></Image>
                                <h4 className="pl-2 text-xl font-poppins md:text-2xl">
                                    All-Inclusive
                                </h4>
                            </div>
                            <p>
                                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Quis ipsum suspendisse ultrices gravida. Risus commodo viverra maecenas accumsan lacus vel facilisis. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore
                            </p>
                        </div>
                        <div className="brand-bundle-pack-wrap">
                            <div className="flex items-center pack-box">
                                <Image src={"/images/pp4.png"} width={40} height={50}></Image>
                                <h4 className="pl-2 text-xl font-poppins md:text-2xl">
                                    Traditional
                                </h4>
                            </div>
                            <p>
                                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Quis ipsum suspendisse ultrices gravida. Risus commodo viverra maecenas accumsan lacus vel facilisis. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore
                            </p>
                        </div>
                    </div> */}
          </div>
        </section>

        {activePackageTab === 'publishing' ? (
          <>
            <section className="bg-white pt-5 pb-5">
              <h4 className="text-xl font-poppins md:text-xl font-bold mb-4 text-center">Limited Time Offer - Save <span className="blink_me fw-bold text-2xl">50%</span> On Book Publishing Services</h4>

              <div className="width-container">
                <div className="container mx-auto">
                  <div className="packages-wrapper flex flex-col md:flex-row justify-center gap-12">
                    <div className="single-packages relative">
                      {/* <span className="hover-top-vector"></span> */}

                      <h4 className="text-2xl font-poppins mb-6 text-center pt-4 pb-4 hover-top-vector relative">Basic Package
                        <br></br>
                        <div className="flex justify-center">
                          <button className="tag-50-per-off"><del className="text-red italic">$700</del> | <span className="blink_me">$349 USD</span></button>
                        </div>
                      </h4>
                      <div className="single-packages-content mb-5 px-10">
                        <div className="flex gap-2 mb-5 items-center items-center text-xl">
                          Preparing Your Manuscript
                        </div>
                        <div className="flex gap-2 mb-5 items-center">
                          <Image src={"/images/check-mark.png"} className="icon" width={13} height={13}></Image>
                          Editorial Support
                        </div>
                        <div className="flex gap-2 mb-5 items-center">
                          <Image src={"/images/check-mark.png"} className="icon" width={13} height={13}></Image>
                          Proofreading
                        </div>
                        <div className="flex gap-2 mb-5 items-center">
                          <Image src={"/images/check-mark.png"} className="icon" width={13} height={13}></Image>
                          Typesetting
                        </div>
                        <div className="flex gap-2 mb-5 items-center">
                          <Image src={"/images/check-mark.png"} className="icon" width={13} height={13}></Image>
                          Layout Adjustment
                        </div>
                        <div className="flex gap-2 mb-5 items-center">
                          <Image src={"/images/check-mark.png"} className="icon" width={13} height={13}></Image>
                          Basic Formatting
                        </div>
                        <div className="flex gap-2 mb-5 items-center">
                          <Image src={"/images/check-mark.png"} className="icon" width={13} height={13}></Image>
                          2 Revisions Per Draft
                        </div>
                        <div className="flex gap-2 mb-5 items-center items-center text-xl">
                          Book Publishing
                        </div>
                        <div className="flex gap-2 mb-5 items-center items-center">
                          <Image src={"/images/check-mark.png"} className="icon" width={13} height={13}></Image>
                          Account Creation
                        </div>
                        <div className="flex gap-2 mb-5 items-center">
                          <Image src={"/images/check-mark.png"} className="icon" width={13} height={13}></Image>
                          Account Verification
                        </div>
                        <div className="flex gap-2 mb-5 items-center">
                          <Image src={"/images/check-mark.png"} className="icon" width={13} height={13}></Image>
                          Account Optimization
                        </div>
                        <div className="flex gap-2 mb-5 items-center">
                          <Image src={"/images/check-mark.png"} className="icon" width={13} height={13}></Image>
                          Available on Kindle
                        </div>
                        <div className="flex gap-2 mb-5 items-center">
                          <Image src={"/images/check-mark.png"} className="icon" width={13} height={13}></Image>
                          eBook Format
                        </div>
                        <div className="flex gap-2 mb-5 items-center items-center text-xl">
                          Guarantees
                        </div>
                        <div className="flex gap-2 mb-5 items-center items-center">
                          <Image src={"/images/check-mark.png"} className="icon" width={13} height={13}></Image>
                          No Royalties Share
                        </div>
                        <div className="flex gap-2 mb-5 items-center">
                          <Image src={"/images/check-mark.png"} className="icon" width={13} height={13}></Image>
                          100% Ownership Rights
                        </div>
                        <div className="flex gap-2 mb-5 items-center">
                          <Image src={"/images/check-mark.png"} className="icon" width={13} height={13}></Image>
                          100% Satisfaction
                        </div>
                      </div>
                      <div className="text-center">
                        <button className="package-get-started-btn text-md mt-7" onClick={() => openModal('Basic')}>
                          START PROJECT
                        </button>
                      </div>

                      <div className="single-packages-footer flex  w-100 justify-center">
                        <div >
                          <h5 className="text-xl">Share your idea!</h5>
                          <p className="text-md text-black"><Link href="tel:(888) 786-7135">(888) 786-7135</Link></p>
                        </div>
                        <span className="border-line mx-8"></span>
                        <div>
                          <h5 className="text-xl">Want to discuss?</h5>
                          <button className="text-md text-black blink_me pl-2" onClick={handleOpenChat}>Live Chat Now</button>
                        </div>
                      </div>
                    </div>
                    <div className="single-packages relative">
                      <h4 className="text-2xl font-poppins mb-6 text-center pt-4 pb-4 hover-top-vector relative">Start Up Package
                        <br></br>
                        <div className="flex justify-center">
                          <button className="tag-50-per-off"><del className="text-red italic">$2,000</del> | <span className="blink_me">$999 USD</span></button>
                        </div>
                      </h4>
                      {/* <div className="flex justify-center">
                    <button className="tag-50-per-off">GRAB IT NOW: <span className="blink_me">50% OFF</span></button>
                  </div> */}
                      <div className="single-packages-content mb-5 px-10">
                        <div className="flex gap-2 mb-5 items-center items-center text-xl">
                          Preparing Your Manuscript
                        </div>
                        <div className="flex gap-2 mb-5 items-center">
                          <Image src={"/images/check-mark.png"} className="icon" width={13} height={13}></Image>
                          Editorial Support
                        </div>
                        <div className="flex gap-2 mb-5 items-center">
                          <Image src={"/images/check-mark.png"} className="icon" width={13} height={13}></Image>
                          Proofreading

                        </div>
                        <div className="flex gap-2 mb-5 items-center">
                          <Image src={"/images/check-mark.png"} className="icon" width={13} height={13}></Image>
                          Typesetting
                        </div>
                        <div className="flex gap-2 mb-5 items-center">
                          <Image src={"/images/check-mark.png"} className="icon" width={13} height={13}></Image>
                          Layout Adjustment

                        </div>
                        <div className="flex gap-2 mb-5 items-center">
                          <Image src={"/images/check-mark.png"} className="icon" width={13} height={13}></Image>
                          Publishing Standard Formatting
                        </div>
                        <div className="flex gap-2 mb-5 items-center">
                          <Image src={"/images/check-mark.png"} className="icon" width={13} height={13}></Image>
                          3 Revisions Per Draft

                        </div>
                        <div className="flex gap-2 mb-5 items-center items-center text-xl">
                          Designing your Cover
                        </div>
                        <div className="flex gap-2 mb-5 items-center">
                          <Image src={"/images/check-mark.png"} className="icon" width={13} height={13}></Image>
                          Graphic OR Illustrated Design
                        </div>
                        <div className="flex gap-2 mb-5 items-center">
                          <Image src={"/images/check-mark.png"} className="icon" width={13} height={13}></Image>
                          Cover Layout
                        </div>
                        <div className="flex gap-2 mb-5 items-center">
                          <Image src={"/images/check-mark.png"} className="icon" width={13} height={13}></Image>
                          Cover Formatting
                        </div>
                        <div className="flex gap-2 mb-5 items-center">
                          <Image src={"/images/check-mark.png"} className="icon" width={13} height={13}></Image>
                          Front, Back & Spine
                        </div>
                        <div className="flex gap-2 mb-5 items-center items-center text-xl">
                          Book Publishing
                        </div>
                        <div className="flex gap-2 mb-5 items-center">
                          <Image src={"/images/check-mark.png"} className="icon" width={13} height={13}></Image>
                          Account Creation
                        </div>
                        <div className="flex gap-2 mb-5 items-center">
                          <Image src={"/images/check-mark.png"} className="icon" width={13} height={13}></Image>
                          Account Verification
                        </div>
                        <div className="flex gap-2 mb-5 items-center">
                          <Image src={"/images/check-mark.png"} className="icon" width={13} height={13}></Image>
                          Account Optimization
                        </div>
                        <div className="flex gap-2 mb-5 items-center">
                          <Image src={"/images/check-mark.png"} className="icon" width={13} height={13}></Image>
                          Available on Amazon & Kindle
                        </div>
                        <div className="flex gap-2 mb-5 items-center">
                          <Image src={"/images/check-mark.png"} className="icon" width={13} height={13}></Image>
                          eBook Format
                        </div>
                        <div className="flex gap-2 mb-5 items-center">
                          <Image src={"/images/check-mark.png"} className="icon" width={13} height={13}></Image>
                          Paperback Format
                        </div>
                        <div className="flex gap-2 mb-5 items-center items-center text-xl">
                          Guarantees
                        </div>
                        <div className="flex gap-2 mb-5 items-center">
                          <Image src={"/images/check-mark.png"} className="icon" width={13} height={13}></Image>
                          No Royalties Share
                        </div>
                        <div className="flex gap-2 mb-5 items-center">
                          <Image src={"/images/check-mark.png"} className="icon" width={13} height={13}></Image>
                          100% Ownership Rights
                        </div>
                        <div className="flex gap-2 mb-5 items-center">
                          <Image src={"/images/check-mark.png"} className="icon" width={13} height={13}></Image>
                          100% Satisfaction
                        </div>
                      </div>
                      <div className="text-center">
                        <button className="package-get-started-btn text-md mt-7" onClick={() => openModal('Start up')}>
                          START PROJECT
                        </button>
                      </div>
                      <div className="single-packages-footer flex  w-100 justify-center">
                        <div >
                          <h5 className="text-xl">Share your idea!</h5>
                          <p className="text-md text-black"><Link href="tel:(888) 786-7135">(888) 786-7135</Link></p>
                        </div>
                        <span className="border-line mx-8"></span>
                        <div>
                          <h5 className="text-xl">Want to discuss?</h5>
                          <button className="text-md text-black blink_me pl-2" onClick={handleOpenChat}>Live Chat Now</button>
                        </div>
                      </div>
                    </div>
                    <div className="single-packages relative">
                      <Image src={"/images/badge.png"} className="package-badge" width={80} height={80}></Image>
                      <h4 className="text-2xl font-poppins mb-6 text-center pt-4 pb-4 hover-top-vector relative">Standard Package
                        <br></br>
                        <div className="flex justify-center">
                          <button className="tag-50-per-off"><del className="text-red italic">$3,000</del> | <span className="blink_me">$1499 USD</span></button>
                        </div>
                      </h4>
                      {/* <div className="flex justify-center">
                    <button className="tag-50-per-off">$1000 | $499: <span className="blink_me">50% OFF</span></button>
                  </div> */}
                      <div className="single-packages-content mb-5 px-10">
                        <div className="flex gap-2 mb-5 items-center items-center text-xl">
                          Preparing Your Manuscript
                        </div>
                        <div className="flex gap-2 mb-5 items-center">
                          <Image src={"/images/check-mark.png"} className="icon" width={13} height={13}></Image>
                          Editorial Support
                        </div>
                        <div className="flex gap-2 mb-5 items-center">
                          <Image src={"/images/check-mark.png"} className="icon" width={13} height={13}></Image>
                          Proofreading

                        </div>
                        <div className="flex gap-2 mb-5 items-center">
                          <Image src={"/images/check-mark.png"} className="icon" width={13} height={13}></Image>
                          Typesetting

                        </div>
                        <div className="flex gap-2 mb-5 items-center">
                          <Image src={"/images/check-mark.png"} className="icon" width={13} height={13}></Image>
                          Layout Adjustment

                        </div>
                        <div className="flex gap-2 mb-5 items-center">
                          <Image src={"/images/check-mark.png"} className="icon" width={13} height={13}></Image>
                          Publishing Standard Formatting
                        </div>
                        <div className="flex gap-2 mb-5 items-center">
                          <Image src={"/images/check-mark.png"} className="icon" width={13} height={13}></Image>
                          5 Revisions Per Draft
                        </div>
                        <div className="flex gap-2 mb-5 items-center items-center text-xl">
                          Designing your Cover
                        </div>
                        <div className="flex gap-2 mb-5 items-center">
                          <Image src={"/images/check-mark.png"} className="icon" width={13} height={13}></Image>
                          Graphic OR Illustrated Design
                        </div>
                        <div className="flex gap-2 mb-5 items-center">
                          <Image src={"/images/check-mark.png"} className="icon" width={13} height={13}></Image>
                          Cover Layout
                        </div>
                        <div className="flex gap-2 mb-5 items-center">
                          <Image src={"/images/check-mark.png"} className="icon" width={13} height={13}></Image>
                          Cover Formatting
                        </div>
                        <div className="flex gap-2 mb-5 items-center">
                          <Image src={"/images/check-mark.png"} className="icon" width={13} height={13}></Image>
                          Front, Back & Spine
                        </div>
                        <div className="flex gap-2 mb-5 items-center">
                          <Image src={"/images/check-mark.png"} className="icon" width={13} height={13}></Image>
                          ISBN + Barcode (2X)
                        </div>
                        <div className="flex gap-2 mb-5 items-center items-center text-xl">
                          Book Publishing
                        </div>
                        <div className="flex gap-2 mb-5 items-center">
                          <Image src={"/images/check-mark.png"} className="icon" width={13} height={13}></Image>
                          Account Creation
                        </div>
                        <div className="flex gap-2 mb-5 items-center">
                          <Image src={"/images/check-mark.png"} className="icon" width={13} height={13}></Image>
                          Account Verification
                        </div>
                        <div className="flex gap-2 mb-5 items-center">
                          <Image src={"/images/check-mark.png"} className="icon" width={13} height={13}></Image>
                          Account Optimization
                        </div>
                        <div className="flex gap-2 mb-5 items-center">
                          <Image src={"/images/check-mark.png"} className="icon" width={13} height={13}></Image>
                          Available on Amazon & Kindle
                        </div>
                        <div className="flex gap-2 mb-5 items-center">
                          <Image src={"/images/check-mark.png"} className="icon" width={13} height={13}></Image>
                          Available on Barnes & Noble
                        </div>
                        <div className="flex gap-2 mb-5 items-center">
                          <Image src={"/images/check-mark.png"} className="icon" width={13} height={13}></Image>
                          eBook Format
                        </div>
                        <div className="flex gap-2 mb-5 items-center">
                          <Image src={"/images/check-mark.png"} className="icon" width={13} height={13}></Image>
                          Paperback Format
                        </div>
                        <div className="flex gap-2 mb-5 items-center">
                          <Image src={"/images/check-mark.png"} className="icon" width={13} height={13}></Image>
                          Hardcover Format
                        </div>
                        <div className="flex gap-2 mb-5 items-center items-center text-xl">
                          Guarantees
                        </div>
                        <div className="flex gap-2 mb-5 items-center">
                          <Image src={"/images/check-mark.png"} className="icon" width={13} height={13}></Image>
                          No Royalties Share
                        </div>
                        <div className="flex gap-2 mb-5 items-center">
                          <Image src={"/images/check-mark.png"} className="icon" width={13} height={13}></Image>
                          100% Ownership Rights
                        </div>
                        <div className="flex gap-2 mb-5 items-center">
                          <Image src={"/images/check-mark.png"} className="icon" width={13} height={13}></Image>
                          100% Satisfaction
                        </div>
                      </div>
                      <div className="text-center">
                        <button className="package-get-started-btn text-md mt-7" onClick={() => openModal('Standard')}>
                          START PROJECT
                        </button>
                      </div>

                      <div className="single-packages-footer flex  w-100 justify-center">
                        <div >
                          <h5 className="text-xl">Share your idea!</h5>
                          <p className="text-md text-black"><Link href="tel:(888) 786-7135">(888) 786-7135</Link></p>
                        </div>
                        <span className="border-line mx-8"></span>
                        <div>
                          <h5 className="text-xl">Want to discuss?</h5>
                          <button className="text-md text-black blink_me pl-2" onClick={handleOpenChat}>Live Chat Now</button>
                        </div>
                      </div>
                    </div>
                  </div>

                  <section className="table-sec overflow-x-scroll max-w-screen-xl mx-auto">
                    <div className="container mx-auto m1-h mt-10 text-center">
                      <button className="compare-now-btn mb-10 mt-5" onClick={togglePackages2} aria-expanded={showPackages2}>Compare Packages
                        <FontAwesomeIcon
                          className="ml-2"
                          icon={collapseOpen2 ? faArrowUp : faArrowDown}
                          color="#0d0f38"
                        />
                      </button>
                    </div>
                    <div className="">
                      <div className={`container container-compare mx-auto transition-height duration-500 ease-in-out ${showPackages2 ? 'expanded' : 'collapsed'}`} ref={contentRef}>
                        <div className="md:w-full w-[500px] responsive-width">
                          <table className="w-full mb-14 table-auto bundle-comparison-chart table-fixed">
                            <thead className="chart-header-custom">
                              <tr>
                                <th
                                  className="mainpage-regular"
                                ></th>

                                <th className="font-poppins">
                                  <div className="heading">
                                    Basic Package
                                  </div>
                                </th >

                                <th className="font-poppins heading">
                                  <div className="heading">
                                    Start Up Package
                                  </div>
                                </th>

                                <th className="font-poppins heading">
                                  <div className="heading">
                                    Standard Package
                                  </div>
                                </th>
                              </tr>
                            </thead>
                            <tbody className="text-center">
                              <tr className="m-4">
                                <th className="text-2xl md:text-2xl text-start p-3 font-bold"
                                  colspan="4"
                                  scope="row">Preparing Your Manuscript</th>
                              </tr>

                              <tr>
                                <td>Editorial Support</td>
                                <td>
                                  ✔️
                                </td>
                                <td>
                                  ✔️
                                </td>
                                <td>
                                  ✔️
                                </td>
                              </tr>
                              <tr>
                                <td>Proofreading</td>
                                <td>✔️</td>
                                <td>✔️</td>
                                <td>✔️</td>
                              </tr>
                              <tr>
                                <td>Typesetting</td>
                                <td>
                                  ✔️
                                </td>
                                <td>✔️</td>
                                <td>✔️</td>
                              </tr>
                              <tr>
                                <td>Layout Adjustment</td>
                                <td>
                                  ✔️
                                </td>
                                <td>✔️</td>
                                <td>✔️</td>
                              </tr>
                              <tr>
                                <td>Basic Formatting</td>
                                <td>
                                  ✔️
                                </td>
                                <td>✔️</td>
                                <td>✔️</td>
                              </tr>
                              <tr>
                                <td>Publishing Standard Formatting</td>
                                <td>
                                  ❌
                                </td>
                                <td>✔️</td>
                                <td>✔️</td>
                              </tr>
                              <tr>
                                <td>Revisions Per Draft</td>
                                <td>
                                  2
                                </td>
                                <td>3</td>
                                <td>5</td>
                              </tr>

                              <tr className="m-4">
                                <th className="text-2xl md:text-2xl text-start p-3 font-bold pl-5"
                                  colspan="4"
                                  scope="row">Preparing your Book Cover</th>
                              </tr>
                              <tr>
                                <td>Graphic OR Illustrated Design</td>
                                <td>
                                  ❌
                                </td>
                                <td>
                                  ✔️
                                </td>
                                <td>
                                  ✔️
                                </td>
                              </tr>
                              <tr>
                                <td>Cover Layout</td>
                                <td>
                                  ❌
                                </td>
                                <td>
                                  ✔️
                                </td>
                                <td>
                                  ✔️
                                </td>
                              </tr>
                              <tr>
                                <td>Cover Formatting</td>
                                <td>❌</td>
                                <td>✔️</td>
                                <td>✔️</td>
                              </tr>
                              <tr>
                                <td>Front, Back & Spine</td>
                                <td>
                                  ❌
                                </td>
                                <td>✔️</td>
                                <td>✔️</td>
                              </tr>
                              <tr>
                                <td>ISBN + Barcode (2X)</td>
                                <td>
                                  ❌
                                </td>
                                <td>❌</td>
                                <td>✔️</td>
                              </tr>
                              <tr className="m-4">
                                <th className="text-2xl md:text-2xl text-start p-3 font-bold pl-5 "
                                  colspan="4"
                                  scope="row">Preparing for Print and Distribution</th>
                              </tr>
                              <tr>
                                <td>Account Creation</td>
                                <td>
                                  ✔️
                                </td>
                                <td>
                                  ✔️
                                </td>
                                <td>
                                  ✔️
                                </td>
                              </tr>
                              <tr>
                                <td>Account Verification</td>
                                <td>
                                  ✔️
                                </td>
                                <td>
                                  ✔️
                                </td>
                                <td>
                                  ✔️
                                </td>
                              </tr>
                              <tr>
                                <td>Account Optimization</td>
                                <td>
                                  ✔️
                                </td>
                                <td>
                                  ✔️
                                </td>
                                <td>
                                  ✔️
                                </td>
                              </tr>
                              <tr>
                                <td>Kindle</td>
                                <td>✔️</td>
                                <td>✔️</td>
                                <td>✔️</td>
                              </tr>
                              <tr>
                                <td>Amazon</td>
                                <td>❌</td>
                                <td>✔️</td>
                                <td>✔️</td>
                              </tr>
                              <tr>
                                <td>Barnes and Noble</td>
                                <td>
                                  ❌
                                </td>
                                <td>❌</td>
                                <td>✔️</td>
                              </tr>
                              <tr>
                                <td>eBook Format</td>
                                <td>
                                  ✔️
                                </td>
                                <td>✔️</td>
                                <td>✔️</td>
                              </tr>
                              <tr>
                                <td>Paperback Format</td>
                                <td>
                                  ❌
                                </td>
                                <td>✔️</td>
                                <td>✔️</td>
                              </tr>
                              <tr>
                                <td>Hardcover Format</td>
                                <td>
                                  ❌
                                </td>
                                <td>❌</td>
                                <td>✔️</td>
                              </tr>

                              <tr className="m-4">
                                <th className="text-2xl md:text-2xl text-start p-3 font-bold pl-5"
                                  colspan="4"
                                  scope="row">Guarantees</th>
                              </tr>
                              <tr>
                                <td>No Royalties Share</td>
                                <td>
                                  ✔️
                                </td>
                                <td>
                                  ✔️
                                </td>
                                <td>
                                  ✔️
                                </td>
                              </tr>
                              <tr>
                                <td>100% Ownership Rights</td>
                                <td>
                                  ✔️
                                </td>
                                <td>
                                  ✔️
                                </td>
                                <td>
                                  ✔️
                                </td>
                              </tr>
                              <tr>
                                <td>100% Satisfaction</td>
                                <td>✔️</td>
                                <td>✔️</td>
                                <td>✔️</td>
                              </tr>
                            </tbody>
                          </table>
                        </div>
                      </div>
                    </div>
                  </section>

                  <div className="packages-wrapper flex flex-col md:flex-row justify-center gap-12 mt-0">
                    <div className="single-packages relative">
                      <h4 className="text-2xl font-poppins mb-6 text-center pt-4 pb-4 hover-top-vector relative">Expert Package
                        {/* <br></br>
                        <div className="flex justify-center">
                          <button className="tag-50-per-off"><del className="text-red italic">$7,000</del> | <span className="blink_me">$3,499 USD</span></button>
                        </div> */}
                      </h4>
                      {/* <div className="flex justify-center">
                    <button className="tag-50-per-off">GRAB IT NOW: <span className="blink_me">50% OFF</span></button>
                  </div> */}
                      <div className="single-packages-content mb-5 px-10">
                        <div className="flex gap-2 mb-5 items-center items-center text-xl">
                          Preparing Your Manuscript
                        </div>
                        <div className="flex gap-2 mb-5 items-center">
                          <Image src={"/images/check-mark.png"} className="icon" width={13} height={13}></Image>
                          Editorial Support
                        </div>
                        <div className="flex gap-2 mb-5 items-center">
                          <Image src={"/images/check-mark.png"} className="icon" width={13} height={13}></Image>
                          Proofreading
                        </div>
                        <div className="flex gap-2 mb-5 items-center">
                          <Image src={"/images/check-mark.png"} className="icon" width={13} height={13}></Image>
                          Typesetting
                        </div>
                        <div className="flex gap-2 mb-5 items-center">
                          <Image src={"/images/check-mark.png"} className="icon" width={13} height={13}></Image>
                          Layout Adjustment
                        </div>
                        <div className="flex gap-2 mb-5 items-center">
                          <Image src={"/images/check-mark.png"} className="icon" width={13} height={13}></Image>
                          Publishing Standard Formatting
                        </div>
                        <div className="flex gap-2 mb-5 items-center">
                          <Image src={"/images/check-mark.png"} className="icon" width={13} height={13}></Image>
                          5 Revisions Per Draft
                        </div>
                        <div className="flex gap-2 mb-5 items-center items-center text-xl">
                          Designing your Cover
                        </div>
                        <div className="flex gap-2 mb-5 items-center">
                          <Image src={"/images/check-mark.png"} className="icon" width={13} height={13}></Image>
                          Graphic OR Illustrated Design
                        </div>
                        <div className="flex gap-2 mb-5 items-center">
                          <Image src={"/images/check-mark.png"} className="icon" width={13} height={13}></Image>
                          Cover Layout
                        </div>
                        <div className="flex gap-2 mb-5 items-center">
                          <Image src={"/images/check-mark.png"} className="icon" width={13} height={13}></Image>
                          Cover Formatting
                        </div>
                        <div className="flex gap-2 mb-5 items-center">
                          <Image src={"/images/check-mark.png"} className="icon" width={13} height={13}></Image>
                          Front, Back & Spine
                        </div>
                        <div className="flex gap-2 mb-5 items-center">
                          <Image src={"/images/check-mark.png"} className="icon" width={13} height={13}></Image>
                          ISBN + Barcode (2X)
                        </div>
                        <div className="flex gap-2 mb-5 items-center items-center text-xl">
                          Book Publishing
                        </div>
                        <div className="flex gap-2 mb-5 items-center">
                          <Image src={"/images/check-mark.png"} className="icon" width={13} height={13}></Image>
                          Account Creation
                        </div>
                        <div className="flex gap-2 mb-5 items-center">
                          <Image src={"/images/check-mark.png"} className="icon" width={13} height={13}></Image>
                          Account Verification
                        </div>
                        <div className="flex gap-2 mb-5 items-center">
                          <Image src={"/images/check-mark.png"} className="icon" width={13} height={13}></Image>
                          Account Optimization
                        </div>
                        <div className="flex gap-2 mb-5 items-center">
                          <Image src={"/images/check-mark.png"} className="icon" width={13} height={13}></Image>
                          Available on Amazon & Kindle
                        </div>
                        <div className="flex gap-2 mb-5 items-center">
                          <Image src={"/images/check-mark.png"} className="icon" width={13} height={13}></Image>
                          Available on Barnes & Noble
                        </div>
                        <div className="flex gap-2 mb-5 items-center">
                          <Image src={"/images/check-mark.png"} className="icon" width={13} height={13}></Image>
                          Available on Google Books
                        </div>
                        <div className="flex gap-2 mb-5 items-center">
                          <Image src={"/images/check-mark.png"} className="icon" width={13} height={13}></Image>
                          eBook Format
                        </div>
                        <div className="flex gap-2 mb-5 items-center">
                          <Image src={"/images/check-mark.png"} className="icon" width={13} height={13}></Image>
                          Paperback Format
                        </div>
                        <div className="flex gap-2 mb-5 items-center">
                          <Image src={"/images/check-mark.png"} className="icon" width={13} height={13}></Image>
                          Hardcover Format
                        </div>
                        <div className="flex gap-2 mb-5 items-center items-center text-xl">
                          Online Presence
                        </div>
                        <div className="flex gap-2 mb-5 items-center">
                          <Image src={"/images/check-mark.png"} className="icon" width={13} height={13}></Image>
                          3 - 5 Page Authors Website
                        </div>
                        <div className="flex gap-2 mb-5 items-center">
                          <Image src={"/images/check-mark.png"} className="icon" width={13} height={13}></Image>
                          1 - Year Domain & Hosting
                        </div>
                        <div className="flex gap-2 mb-5 items-center">
                          <Image src={"/images/check-mark.png"} className="icon" width={13} height={13}></Image>
                          30 - 60 Seconds Book Trailer
                        </div>
                        <div className="flex gap-2 mb-5 items-center items-center text-xl">
                          Guarantees
                        </div>
                        <div className="flex gap-2 mb-5 items-center">
                          <Image src={"/images/check-mark.png"} className="icon" width={13} height={13}></Image>
                          No Royalties Share
                        </div>
                        <div className="flex gap-2 mb-5 items-center">
                          <Image src={"/images/check-mark.png"} className="icon" width={13} height={13}></Image>
                          100% Ownership Rights
                        </div>
                        <div className="flex gap-2 mb-5 items-center">
                          <Image src={"/images/check-mark.png"} className="icon" width={13} height={13}></Image>
                          100% Satisfaction
                        </div>
                      </div>
                      <div className="text-center mb-4">
                        <h5 className="font-poppins text-xl flex justify-center items-center gap-3">
                          EASY PAYMENT PLAN
                          <div className="tooltip">
                            <Image src={"/images/question-icon.png"} className="icon" width={20} height={20}></Image>
                            <span className="tooltip-content">
                              <ul>
                                <li> 50% PAYMENT UPFRONT.</li>
                                <li> REMAINING 50% CAN BE PAID IN 2-3 MONTHS INSTALLMENTS</li>
                                OR
                                <li> AFTER THE DELIVERY OF 3 CHAPTERS.</li>
                              </ul>
                            </span>
                          </div>
                        </h5>
                      </div>
                      <div className="text-center">
                        <button className="package-get-started-btn text-md mt-5" onClick={() => openModal('Expert')}>
                          Publish Your Book Now
                        </button>
                      </div>

                      <div className="single-packages-footer flex  w-100 justify-center">
                        <div >
                          <h5 className="text-xl">Share your idea!</h5>
                          <p className="text-md text-black"><Link href="tel:(888) 786-7135">(888) 786-7135</Link></p>
                        </div>
                        <span className="border-line mx-8"></span>
                        <div>
                          <h5 className="text-xl">Want to discuss?</h5>
                          <button className="text-md text-black blink_me pl-2" onClick={handleOpenChat}>Live Chat Now</button>
                        </div>
                      </div>
                    </div>
                    <div className="single-packages relative">
                      <Image src={"/images/badge.png"} className="package-badge" width={80} height={80}></Image>
                      <h4 className="text-2xl font-poppins mb-6 text-center pt-4 pb-4 hover-top-vector relative">Premium Package
                        {/* <br></br>
                        <div className="flex justify-center">
                          <button className="tag-50-per-off"><del className="text-red italic">$15,000</del> | <span className="blink_me">$7,499 USD</span></button>
                        </div> */}
                      </h4>
                      {/* <div className="flex justify-center">
                    <button className="tag-50-per-off">GRAB IT NOW: <span className="blink_me">50% OFF</span></button>
                  </div> */}
                      <div className="single-packages-content mb-5 px-10">
                        <div className="flex gap-2 mb-5 items-center items-center text-xl">
                          Preparing Your Manuscript
                        </div>
                        <div className="flex gap-2 mb-5 items-center">
                          <Image src={"/images/check-mark.png"} className="icon" width={13} height={13}></Image>
                          Editorial Support
                        </div>
                        <div className="flex gap-2 mb-5 items-center">
                          <Image src={"/images/check-mark.png"} className="icon" width={13} height={13}></Image>
                          Proofreading

                        </div>
                        <div className="flex gap-2 mb-5 items-center">
                          <Image src={"/images/check-mark.png"} className="icon" width={13} height={13}></Image>
                          Typesetting
                        </div>
                        <div className="flex gap-2 mb-5 items-center">
                          <Image src={"/images/check-mark.png"} className="icon" width={13} height={13}></Image>
                          Layout Adjustment

                        </div>
                        <div className="flex gap-2 mb-5 items-center">
                          <Image src={"/images/check-mark.png"} className="icon" width={13} height={13}></Image>
                          Publishing Standard Formatting

                        </div>
                        <div className="flex gap-2 mb-5 items-center">
                          <Image src={"/images/check-mark.png"} className="icon" width={13} height={13}></Image>
                          5 Revisions Per Draft

                        </div>
                        <div className="flex gap-2 mb-5 items-center items-center text-xl">
                          Designing your Cover
                        </div>
                        <div className="flex gap-2 mb-5 items-center">
                          <Image src={"/images/check-mark.png"} className="icon" width={13} height={13}></Image>
                          Graphic OR Illustrated Design
                        </div>
                        <div className="flex gap-2 mb-5 items-center">
                          <Image src={"/images/check-mark.png"} className="icon" width={13} height={13}></Image>
                          Cover Layout
                        </div>
                        <div className="flex gap-2 mb-5 items-center">
                          <Image src={"/images/check-mark.png"} className="icon" width={13} height={13}></Image>
                          Cover Formatting
                        </div>
                        <div className="flex gap-2 mb-5 items-center">
                          <Image src={"/images/check-mark.png"} className="icon" width={13} height={13}></Image>
                          Front, Back & Spine
                        </div>
                        <div className="flex gap-2 mb-5 items-center">
                          <Image src={"/images/check-mark.png"} className="icon" width={13} height={13}></Image>
                          ISBN + Barcode (2X)
                        </div>
                        <div className="flex gap-2 mb-5 items-center items-center text-xl">
                          Book Publishing
                        </div>
                        <div className="flex gap-2 mb-5 items-center">
                          <Image src={"/images/check-mark.png"} className="icon" width={13} height={13}></Image>
                          Account Creation
                        </div>
                        <div className="flex gap-2 mb-5 items-center">
                          <Image src={"/images/check-mark.png"} className="icon" width={13} height={13}></Image>
                          Account Verification
                        </div>
                        <div className="flex gap-2 mb-5 items-center">
                          <Image src={"/images/check-mark.png"} className="icon" width={13} height={13}></Image>
                          Account Optimization
                        </div>
                        <div className="flex gap-2 mb-5 items-center">
                          <Image src={"/images/check-mark.png"} className="icon" width={13} height={13}></Image>
                          Available on Amazon & Kindle
                        </div>
                        <div className="flex gap-2 mb-5 items-center">
                          <Image src={"/images/check-mark.png"} className="icon" width={13} height={13}></Image>
                          Available on Barnes & Noble
                        </div>
                        <div className="flex gap-2 mb-5 items-center">
                          <Image src={"/images/check-mark.png"} className="icon" width={13} height={13}></Image>
                          Available on Google Books
                        </div>
                        <div className="flex gap-2 mb-5 items-center">
                          <Image src={"/images/check-mark.png"} className="icon" width={13} height={13}></Image>
                          Available on Smashwords
                        </div>
                        <div className="flex gap-2 mb-5 items-center">
                          <Image src={"/images/check-mark.png"} className="icon" width={13} height={13}></Image>
                          eBook Format
                        </div>
                        <div className="flex gap-2 mb-5 items-center">
                          <Image src={"/images/check-mark.png"} className="icon" width={13} height={13}></Image>
                          Paperback Format
                        </div>
                        <div className="flex gap-2 mb-5 items-center">
                          <Image src={"/images/check-mark.png"} className="icon" width={13} height={13}></Image>
                          Hardcover Format
                        </div>
                        <div className="flex gap-2 mb-5 items-center items-center text-xl">
                          12 Months Brand Marketing
                        </div>
                        <div className="flex gap-2 mb-5 items-center">
                          <Image src={"/images/check-mark.png"} className="icon" width={13} height={13}></Image>
                          Logo Design (Complimentary)
                        </div>
                        <div className="flex gap-2 mb-5 items-center">
                          <Image src={"/images/check-mark.png"} className="icon" width={13} height={13}></Image>
                          3 - 5 Page Authors Website
                        </div>
                        <div className="flex gap-2 mb-5 items-center">
                          <Image src={"/images/check-mark.png"} className="icon" width={13} height={13}></Image>
                          1 - Year Domain & Hosting
                        </div>
                        <div className="flex gap-2 mb-5 items-center">
                          <Image src={"/images/check-mark.png"} className="icon" width={13} height={13}></Image>
                          30 - 60 Seconds Book Trailer
                        </div>
                        <div className="flex gap-2 mb-5 items-center">
                          <Image src={"/images/check-mark.png"} className="icon" width={13} height={13}></Image>
                          Organic Google Marketing
                        </div>
                        <div className="flex gap-2 mb-5 items-center">
                          <Image src={"/images/check-mark.png"} className="icon" width={13} height={13}></Image>
                          Social Media Marketing
                          (Facebook, Instagram & Twitter)
                        </div>
                        <div className="flex gap-2 mb-5 items-center items-center text-xl">
                          Guarantees
                        </div>
                        <div className="flex gap-2 mb-5 items-center">
                          <Image src={"/images/check-mark.png"} className="icon" width={13} height={13}></Image>
                          No Royalties Share
                        </div>
                        <div className="flex gap-2 mb-5 items-center">
                          <Image src={"/images/check-mark.png"} className="icon" width={13} height={13}></Image>
                          100% Ownership Rights
                        </div>
                        <div className="flex gap-2 mb-5 items-center">
                          <Image src={"/images/check-mark.png"} className="icon" width={13} height={13}></Image>
                          100% Satisfaction
                        </div>
                      </div>
                      <div className="text-center">
                        <h5 className="font-poppins text-xl flex justify-center items-center gap-3">
                          EASY PAYMENT PLAN
                          <div className="tooltip">
                            <Image src={"/images/question-icon.png"} className="icon" width={20} height={20}></Image>
                            <span className="tooltip-content">
                              <ul>
                                <li> 50% PAYMENT UPFRONT.</li>
                                <li> REMAINING 50% CAN BE PAID IN 2-3 MONTHS INSTALLMENTS</li>
                                OR
                                <li> AFTER THE DELIVERY OF 3 CHAPTERS.</li>
                              </ul>
                            </span>
                          </div>
                        </h5>
                      </div>
                      <div className="text-center">
                        <button className="package-get-started-btn text-md mt-8" onClick={() => openModal('Premium')}>
                          Publish Your Book Now
                        </button>
                      </div>
                      <div className="single-packages-footer flex  w-100 justify-center">
                        <div >
                          <h5 className="text-xl">Share your idea!</h5>
                          <p className="text-md text-black"><Link href="tel:(888) 786-7135">(888) 786-7135</Link></p>
                        </div>
                        <span className="border-line mx-8"></span>
                        <div>
                          <h5 className="text-xl">Want to discuss?</h5>
                          <button className="text-md text-black blink_me pl-2" onClick={handleOpenChat}>Live Chat Now</button>
                        </div>
                      </div>
                    </div>
                    <div className="single-packages relative">
                      <h4 className="text-2xl font-poppins mb-6 text-center pt-4 pb-4 hover-top-vector relative">Enterprise Package
                        {/* <br></br>
                        <div className="flex justify-center">
                          <button className="tag-50-per-off"><del className="text-red italic">$25,000</del> | <span className="blink_me">$12,499 USD</span></button>
                        </div> */}
                      </h4>
                      {/* <div className="flex justify-center">
                    <button className="tag-50-per-off">GRAB IT NOW: <span className="blink_me">50% OFF</span></button>
                  </div> */}
                      <div className="single-packages-content mb-5 px-10">
                        <div className="flex gap-2 mb-5 items-center items-center text-xl">
                          Preparing Your Manuscript
                        </div>
                        <div className="flex gap-2 mb-5 items-center">
                          <Image src={"/images/check-mark.png"} className="icon" width={13} height={13}></Image>
                          Editorial Support
                        </div>
                        <div className="flex gap-2 mb-5 items-center">
                          <Image src={"/images/check-mark.png"} className="icon" width={13} height={13}></Image>
                          Proofreading

                        </div>
                        <div className="flex gap-2 mb-5 items-center">
                          <Image src={"/images/check-mark.png"} className="icon" width={13} height={13}></Image>
                          Typesetting

                        </div>
                        <div className="flex gap-2 mb-5 items-center">
                          <Image src={"/images/check-mark.png"} className="icon" width={13} height={13}></Image>
                          Layout Adjustment

                        </div>
                        <div className="flex gap-2 mb-5 items-center">
                          <Image src={"/images/check-mark.png"} className="icon" width={13} height={13}></Image>
                          Publishing Standard Formatting
                        </div>
                        <div className="flex gap-2 mb-5 items-center">
                          <Image src={"/images/check-mark.png"} className="icon" width={13} height={13}></Image>
                          5 Revisions Per Draft
                        </div>
                        <div className="flex gap-2 mb-5 items-center items-center text-xl">
                          Designing your Cover
                        </div>
                        <div className="flex gap-2 mb-5 items-center">
                          <Image src={"/images/check-mark.png"} className="icon" width={13} height={13}></Image>
                          Graphic OR Illustrated Design
                        </div>
                        <div className="flex gap-2 mb-5 items-center">
                          <Image src={"/images/check-mark.png"} className="icon" width={13} height={13}></Image>
                          Cover Layout
                        </div>
                        <div className="flex gap-2 mb-5 items-center">
                          <Image src={"/images/check-mark.png"} className="icon" width={13} height={13}></Image>
                          Cover Formatting
                        </div>
                        <div className="flex gap-2 mb-5 items-center">
                          <Image src={"/images/check-mark.png"} className="icon" width={13} height={13}></Image>
                          Front, Back & Spine
                        </div>
                        <div className="flex gap-2 mb-5 items-center">
                          <Image src={"/images/check-mark.png"} className="icon" width={13} height={13}></Image>
                          ISBN + Barcode (2X)
                        </div>
                        <div className="flex gap-2 mb-5 items-center items-center text-xl">
                          Book Publishing
                        </div>
                        <div className="flex gap-2 mb-5 items-center">
                          <Image src={"/images/check-mark.png"} className="icon" width={13} height={13}></Image>
                          Account Creation
                        </div>
                        <div className="flex gap-2 mb-5 items-center">
                          <Image src={"/images/check-mark.png"} className="icon" width={13} height={13}></Image>
                          Account Verification
                        </div>
                        <div className="flex gap-2 mb-5 items-center">
                          <Image src={"/images/check-mark.png"} className="icon" width={13} height={13}></Image>
                          Account Optimization
                        </div>
                        <div className="flex gap-2 mb-5 items-center">
                          <Image src={"/images/check-mark.png"} className="icon" width={13} height={13}></Image>
                          Available on Amazon & Kindle
                        </div>
                        <div className="flex gap-2 mb-5 items-center">
                          <Image src={"/images/check-mark.png"} className="icon" width={13} height={13}></Image>
                          Available on Barnes & Noble
                        </div>
                        <div className="flex gap-2 mb-5 items-center">
                          <Image src={"/images/check-mark.png"} className="icon" width={13} height={13}></Image>
                          Available on Google Books
                        </div>
                        <div className="flex gap-2 mb-5 items-center">
                          <Image src={"/images/check-mark.png"} className="icon" width={13} height={13}></Image>
                          Available on Smashwords
                        </div>
                        <div className="flex gap-2 mb-5 items-center">
                          <Image src={"/images/check-mark.png"} className="icon" width={13} height={13}></Image>
                          Available on Draft2Digital
                        </div>
                        <div className="flex gap-2 mb-5 items-center">
                          <Image src={"/images/check-mark.png"} className="icon" width={13} height={13}></Image>
                          Available on ACX
                        </div>
                        <div className="flex gap-2 mb-5 items-center">
                          <Image src={"/images/check-mark.png"} className="icon" width={13} height={13}></Image>
                          eBook Format
                        </div>
                        <div className="flex gap-2 mb-5 items-center">
                          <Image src={"/images/check-mark.png"} className="icon" width={13} height={13}></Image>
                          Paperback Format
                        </div>
                        <div className="flex gap-2 mb-5 items-center">
                          <Image src={"/images/check-mark.png"} className="icon" width={13} height={13}></Image>
                          Hardcover Format
                        </div>
                        <div className="flex gap-2 mb-5 items-center">
                          <Image src={"/images/check-mark.png"} className="icon" width={13} height={13}></Image>
                          Audiobook Format
                        </div>
                        <div className="flex gap-2 mb-5 items-center items-center text-xl">
                          24 Months Brand Marketing
                        </div>
                        <div className="flex gap-2 mb-5 items-center">
                          <Image src={"/images/check-mark.png"} className="icon" width={13} height={13}></Image>
                          Logo Design (Complimentary)
                        </div>
                        <div className="flex gap-2 mb-5 items-center">
                          <Image src={"/images/check-mark.png"} className="icon" width={13} height={13}></Image>
                          3 - 5 Page Authors Website
                        </div>
                        <div className="flex gap-2 mb-5 items-center">
                          <Image src={"/images/check-mark.png"} className="icon" width={13} height={13}></Image>
                          2 - Year Domain & Hosting
                        </div>
                        <div className="flex gap-2 mb-5 items-center">
                          <Image src={"/images/check-mark.png"} className="icon" width={13} height={13}></Image>
                          60 - 90 Seconds Video Trailer
                        </div>
                        <div className="flex gap-2 mb-5 items-center">
                          <Image src={"/images/check-mark.png"} className="icon" width={13} height={13}></Image>
                          Organic Google Marketing
                        </div>
                        <div className="flex gap-2 mb-5 items-center">
                          <Image src={"/images/check-mark.png"} className="icon" width={13} height={13}></Image>
                          Blogs & Article Postings
                        </div>
                        <div className="flex gap-2 mb-5 items-center">
                          <Image src={"/images/check-mark.png"} className="icon" width={13} height={13}></Image>
                          Press Releases (150+ Platforms)
                        </div>
                        <div className="flex gap-2 mb-5 items-center">
                          <Image src={"/images/check-mark.png"} className="icon" width={13} height={13}></Image>
                          Social Media Marketing
                          (Facebook, Instagram, Twitter, YouTube, TikTok)
                        </div>
                        <div className="flex gap-2 mb-5 items-center items-center text-xl">
                          Guarantees
                        </div>
                        <div className="flex gap-2 mb-5 items-center">
                          <Image src={"/images/check-mark.png"} className="icon" width={13} height={13}></Image>
                          No Royalties Share
                        </div>
                        <div className="flex gap-2 mb-5 items-center">
                          <Image src={"/images/check-mark.png"} className="icon" width={13} height={13}></Image>
                          100% Ownership Rights
                        </div>
                        <div className="flex gap-2 mb-5 items-center">
                          <Image src={"/images/check-mark.png"} className="icon" width={13} height={13}></Image>
                          100% Satisfaction
                        </div>
                      </div>
                      <div className="text-center">
                        <h5 className="font-poppins text-xl flex justify-center items-center gap-3">
                          EASY PAYMENT PLAN
                          <div className="tooltip">
                            <Image src={"/images/question-icon.png"} className="icon" width={20} height={20}></Image>
                            <span className="tooltip-content">
                              <ul>
                                <li> 50% PAYMENT UPFRONT.</li>
                                <li> REMAINING 50% CAN BE PAID IN 2-3 MONTHS INSTALLMENTS</li>
                                OR
                                <li> AFTER THE DELIVERY OF 3 CHAPTERS.</li>
                              </ul>
                            </span>
                          </div>

                        </h5>
                      </div>
                      <div className="text-center">
                        <button className="package-get-started-btn text-md mt-8" onClick={() => openModal('Enterprise')}>
                          Publish Your Book Now
                        </button>
                      </div>

                      <div className="single-packages-footer flex  w-100 justify-center">
                        <div >
                          <h5 className="text-xl">Share your idea!</h5>
                          <p className="text-md text-black"><Link href="tel:(888) 786-7135">(888) 786-7135</Link></p>
                        </div>
                        <span className="border-line mx-8"></span>
                        <div>
                          <h5 className="text-xl">Want to discuss?</h5>
                          <button className="text-md text-black blink_me pl-2" onClick={handleOpenChat}>Live Chat Now</button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            <section className="table-sec overflow-x-scroll max-w-screen-xl mx-auto">
              <div className="container mx-auto m1-h mt-10 text-center">
                <button className="compare-now-btn mb-10 mt-5" onClick={togglePackages} aria-expanded={showPackages}>Compare Packages
                  <FontAwesomeIcon
                    className="ml-2"
                    icon={collapseOpen1 ? faArrowUp : faArrowDown}
                    color="#0d0f38"
                  />
                </button>
              </div>
              <div className="">
                <div className={`container container-compare mx-auto transition-height duration-500 ease-in-out ${showPackages ? 'expanded' : 'collapsed'}`} ref={contentRef}>
                  <div className="md:w-full w-[500px] responsive-width">
                    <table className="w-full mb-14 table-auto bundle-comparison-chart table-fixed">
                      <thead className="chart-header-custom">
                        <tr>
                          <th
                            className="mainpage-regular"
                          ></th>

                          <th className="font-poppins">
                            <div className="heading">
                              Expert Package
                            </div>
                          </th >
                          <th className="font-poppins">
                            <div className="heading">
                              Premium Package
                            </div>
                          </th>

                          <th className="font-poppins">
                            <div className="heading">
                              Enterprise Package
                            </div>
                          </th>
                        </tr>
                      </thead>
                      <tbody className="text-center">
                        <tr className="m-4">
                          <th className="text-2xl md:text-2xl text-start p-3 font-bold"
                            colspan="4"
                            scope="row">Preparing Your Manuscript</th>
                        </tr>
                        <tr>
                          <td>Editorial Support</td>
                          <td>
                            ✔️
                          </td>
                          <td>
                            ✔️
                          </td>
                          <td>
                            ✔️
                          </td>
                        </tr>
                        <tr>
                          <td>Proofreading</td>
                          <td>✔️</td>
                          <td>✔️</td>
                          <td>✔️</td>
                        </tr>
                        <tr>
                          <td>Typesetting</td>
                          <td>
                            ✔️
                          </td>
                          <td>✔️</td>
                          <td>✔️</td>
                        </tr>
                        <tr>
                          <td>Layout Adjustment</td>
                          <td>
                            ✔️
                          </td>
                          <td>✔️</td>
                          <td>✔️</td>
                        </tr>
                        <tr>
                          <td>Basic Formatting</td>
                          <td>
                            ✔️
                          </td>
                          <td>✔️</td>
                          <td>✔️</td>
                        </tr>
                        <tr>
                          <td>Publishing Standard Formatting</td>
                          <td>
                            ✔️
                          </td>
                          <td>✔️</td>
                          <td>✔️</td>
                        </tr>
                        <tr>
                          <td>Revisions Per Draft</td>
                          <td>
                            5
                          </td>
                          <td>5</td>
                          <td>5</td>
                        </tr>
                        <tr className="m-4">
                          <th className="text-2xl md:text-2xl text-start p-3 font-bold pl-5"
                            colspan="4"
                            scope="row">Preparing your Book Cover</th>
                        </tr>
                        <tr>
                          <td>Graphic OR Illustrated Design</td>
                          <td>
                            ✔️
                          </td>
                          <td>
                            ✔️
                          </td>
                          <td>
                            ✔️
                          </td>
                        </tr>
                        <tr>
                          <td>Cover Layout</td>
                          <td>
                            ✔️
                          </td>
                          <td>
                            ✔️
                          </td>
                          <td>
                            ✔️
                          </td>
                        </tr>
                        <tr>
                          <td>Cover Formatting</td>
                          <td>✔️</td>
                          <td>✔️</td>
                          <td>✔️</td>
                        </tr>
                        <tr>
                          <td>Front, Back & Spine</td>
                          <td>
                            ✔️
                          </td>
                          <td>✔️</td>
                          <td>✔️</td>
                        </tr>
                        <tr>
                          <td>ISBN + Barcode (2X)</td>
                          <td>
                            ✔️
                          </td>
                          <td>✔️</td>
                          <td>✔️</td>
                        </tr>
                        <tr className="m-4">
                          <th className="text-2xl md:text-2xl text-start p-3 font-bold pl-5 "
                            colspan="4"
                            scope="row">Preparing for Print and Distribution</th>
                        </tr>
                        <tr>
                          <td>Account Creation</td>
                          <td>
                            ✔️
                          </td>
                          <td>
                            ✔️
                          </td>
                          <td>
                            ✔️
                          </td>
                        </tr>
                        <tr>
                          <td>Account Verification</td>
                          <td>
                            ✔️
                          </td>
                          <td>
                            ✔️
                          </td>
                          <td>
                            ✔️
                          </td>
                        </tr>
                        <tr>
                          <td>Account Optimization</td>
                          <td>
                            ✔️
                          </td>
                          <td>
                            ✔️
                          </td>
                          <td>
                            ✔️
                          </td>
                        </tr>
                        <tr>
                          <td>Kindle</td>
                          <td>✔️</td>
                          <td>✔️</td>
                          <td>✔️</td>
                        </tr>
                        <tr>
                          <td>Amazon</td>
                          <td>✔️</td>
                          <td>✔️</td>
                          <td>✔️</td>
                        </tr>
                        <tr>
                          <td>Barnes and Noble</td>
                          <td>
                            ✔️
                          </td>
                          <td>✔️</td>
                          <td>✔️</td>
                        </tr>
                        <tr>
                          <td>Google Books</td>
                          <td>✔️</td>
                          <td>✔️</td>
                          <td>✔️</td>
                        </tr>
                        <tr>
                          <td>Smashwords</td>
                          <td>
                            ❌
                          </td>
                          <td>✔️</td>
                          <td>✔️</td>
                        </tr>
                        <tr>
                          <td>Draft2Digital</td>
                          <td>
                            ❌
                          </td>
                          <td>❌</td>
                          <td>✔️</td>
                        </tr>
                        <tr>
                          <td>ACX</td>
                          <td>
                            ❌
                          </td>
                          <td>❌</td>
                          <td>✔️</td>
                        </tr>
                        <tr>
                          <td>eBook Format</td>
                          <td>
                            ✔️
                          </td>
                          <td>✔️</td>
                          <td>✔️</td>
                        </tr>
                        <tr>
                          <td>Paperback Format</td>
                          <td>
                            ✔️
                          </td>
                          <td>✔️</td>
                          <td>✔️</td>
                        </tr>
                        <tr>
                          <td>Hardcover Format</td>
                          <td>
                            ✔️
                          </td>
                          <td>✔️</td>
                          <td>✔️</td>
                        </tr>
                        <tr>
                          <td>Audiobook Format</td>
                          <td>
                            ❌
                          </td>
                          <td>❌</td>
                          <td>✔️</td>
                        </tr>

                        {/* <tr className="m-4">
                                        <td className="text-2xl md:text-2xl text-start p-3 font-bold"
                                            colspan="4"
                                            scope="row">Guarantees</td>
                                    </tr>
                                    <tr>
                                        <td>No Royalties Share</td>
                                        <td>
                                            ✔️
                                        </td>
                                        <td>
                                            ✔️
                                        </td>
                                        <td>
                                            ✔️
                                        </td>
                                    </tr>
                                    <tr>
                                        <td>100% Ownership Rights</td>
                                        <td>
                                            ✔️
                                        </td>
                                        <td>
                                            ✔️
                                        </td>
                                        <td>
                                            ✔️
                                        </td>
                                    </tr>
                                    <tr>
                                        <td>100% Satisfaction</td>
                                        <td>✔️</td>
                                        <td>✔️</td>
                                        <td>✔️</td>
                                    </tr> */}
                        <tr className="m-4">
                          <th className="text-2xl md:text-2xl text-start p-3 font-bold pl-5"
                            colspan="4"
                            scope="row">Online Presence</th>
                        </tr>
                        <tr>
                          <td>Author Website</td>
                          <td>
                            3-5 Pages
                          </td>
                          <td>
                            3-5 Pages
                          </td>
                          <td>
                            3-5 Pages
                          </td>
                        </tr>
                        <tr>
                          <td>Domain & Hosting</td>
                          <td>
                            1 Year
                          </td>
                          <td>
                            1 Year
                          </td>
                          <td>
                            2 Year
                          </td>
                        </tr>
                        <tr className="m-4">
                          <th className="text-2xl md:text-2xl text-start p-3 font-bold pl-5"
                            colspan="4"
                            scope="row">Marketing & Branding</th>
                        </tr>
                        <tr>
                          <td>Book Trailer</td>
                          <td>
                            30-60 Seconds
                          </td>
                          <td>
                            30-60 Seconds
                          </td>
                          <td>
                            60-90 Seconds
                          </td>
                        </tr>
                        <tr>
                          <td>Social Media Marketing</td>
                          <td>
                            ❌
                          </td>
                          <td>
                            3 Platforms
                          </td>
                          <td>
                            6 Platforms
                          </td>
                        </tr>
                        <tr>
                          <td>Organic Google Marketing</td>
                          <td>
                            ❌
                          </td>
                          <td>
                            6 Months
                          </td>
                          <td>
                            12 Months
                          </td>
                        </tr>
                        <tr>
                          <td>Blog & Article Posting</td>
                          <td>
                            ❌
                          </td>
                          <td>
                            ❌
                          </td>
                          <td>
                            ✔️
                          </td>
                        </tr>
                        <tr>
                          <td>Press Releases</td>
                          <td>
                            ❌
                          </td>
                          <td>
                            ❌
                          </td>
                          <td>
                            150+ Platforms
                          </td>
                        </tr>
                        <tr className="m-4">
                          <th className="text-2xl md:text-2xl text-start p-3 font-bold pl-5"
                            colspan="4"
                            scope="row">Guarantees</th>
                        </tr>
                        <tr>
                          <td>100% Royalties</td>
                          <td>
                            ✔️
                          </td>
                          <td>
                            ✔️
                          </td>
                          <td>
                            ✔️
                          </td>
                        </tr>
                        <tr>
                          <td>100% Ownership Rights</td>
                          <td>
                            ✔️
                          </td>
                          <td>
                            ✔️
                          </td>
                          <td>
                            ✔️
                          </td>
                        </tr>
                        {/* <tr>
                                        <td>100% Satisfaction</td>
                                        <td>
                                            ✔️
                                        </td>
                                        <td>
                                            ✔️
                                        </td>
                                        <td>
                                            ✔️
                                        </td>
                                    </tr> */}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </section>
          </>
        ) : (
          <section className="bg-white pt-5 pb-5">
            <div className="width-container">
              <div className="container mx-auto">
                <div className="packages-wrapper marketing-packages-wrapper flex flex-col md:flex-row justify-center gap-12">
                  {marketingPackages.map((item) => (
                    <div className="single-packages marketing-package-card relative" key={item.title}>
                      <span className="marketing-discount-badge">{item.discount}</span>
                      <h4 className="text-2xl font-poppins mb-6 text-center pt-4 pb-4 hover-top-vector relative">
                        {item.title}
                        {/* <br></br>

                        <div className="marketing-package-price pt-2">
                          <span className="marketing-package-original-price">{item.originalPrice}</span>
                          <span className="marketing-package-sale-price">{item.salePrice}</span>
                        </div> */}
                      </h4>
                      <div className="single-packages-content marketing-packages-content mb-5 px-10">
                        <span>{item.label}</span>
                        <p className="marketing-package-desc">{item.description}</p>
                        {item.sections.map((section) => (
                          <div key={section.heading} className="marketing-package-section">
                            <div className="flex gap-2 mb-5 items-center text-xl">
                              {section.heading}
                            </div>
                            {section.items.map((feature) => (
                              <div className="flex gap-2 mb-5 items-center" key={feature}>
                                <Image src={"/images/check-mark.png"} className="icon" width={13} height={13}></Image>
                                {feature}
                              </div>
                            ))}
                          </div>
                        ))}
                      </div>
                      <div className="text-center">
                        <button className="package-get-started-btn text-md mt-7" onClick={() => openModal(item.title)}>
                          GET A QUOTE
                        </button>
                      </div>
                      <div className="single-packages-footer flex  w-100 justify-center">
                        <div>
                          <h5 className="text-xl">Share your idea!</h5>
                          <p className="text-md text-black"><Link href="tel:(888) 786-7135">(888) 786-7135</Link></p>
                        </div>
                        <span className="border-line mx-8"></span>
                        <div>
                          <h5 className="text-xl">Want to discuss?</h5>
                          <button className="text-md text-black blink_me pl-2" onClick={handleOpenChat}>Live Chat Now</button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>
        )}

        <div className="w-full max-w-6xl mx-auto py-8 relative home-book-cover">
          {/* <div class="max-w-6xl mx-auto px-6"><h2 class="text-3xl font-bold mb-2 text-center">Our Portfolio</h2><p class="text-center text-gray-600 mb-8">A few of the bestselling books we’ve proudly published for our amazing authors.</p></div> */}
          {/* Custom Previous Button */}
          <div
            className="absolute top-1/2 -left-10 transform -translate-y-1/2 bk-sil2 portfoilio-slider5-icon prev cursor-pointer"
            onClick={() => swiperRef2.current?.slidePrev()}
          >
            <FontAwesomeIcon icon={faArrowLeft} color="#000" width={18} />
          </div>
          <div className="flex space-x-4 justify-center mb-12">
            {['Published Books', 'Coming Soon'].map(category => (
              <button
                key={category}
                className={`px-4 py-2 font-poppins ${activeCategory === category ? 'active' : 'in-active'}`}
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>
          {/* Swiper Slider */}
          <Swiper
            spaceBetween={30}
            slidesPerView={4}
            autoplay={{
              delay: 2500,
              disableOnInteraction: false,
            }}
            loop={true}
            onSwiper={(swiper) => (swiperRef2.current = swiper)}
            className="mySwiper"
            modules={[Navigation, Autoplay, Pagination]}
            breakpoints={{
              "@0.00": {
                slidesPerView: 1,
                spaceBetween: 10,
              },
              "@1.00": {
                slidesPerView: 4,
                spaceBetween: 10,
              },
            }}
          >

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 justify-center">
              {filteredBooks.map(book => (
                <SwiperSlide key={book.id}>
                  <div className="relative h-full flex flex-col gap-6 books">
                    <a
                      href={book.src}
                      className="glightbox5 block"
                      data-gallery="portfolio-books"
                      data-glightbox={`title: ${book.title}; description: ${book.author || ""}`}
                    >
                      <Image src={book.src} alt={`Book ${book.id}`} width={260} height={380} sizes="(max-width: 700px) 45vw, 260px" className="object-contain" />
                    </a>
                    <div className="content">
                      <h4 className="text-size-custom">{book.title}</h4>
                      <h4>{book.author}</h4>
                    </div>
                  </div>
                </SwiperSlide>
              ))}
            </div>
          </Swiper>

          {/* Custom Next Button */}
          <div
            className="absolute top-1/2 -right-10 transform -translate-y-1/2 bk-sil2 portfoilio-slider5-icon next cursor-pointer"
            onClick={() => swiperRef2.current?.slideNext()}
          >
            <FontAwesomeIcon icon={faArrowRight} color="#000" width={18} />
          </div>
          <OfferActionButtons label="Publish Your Book Now" onTalkToExpert={openQuotePopup} />
          {/* <hr className="h-[2px] bg-gray-100 dark:bg-gray-600 mt-10 border-none" /> */}
        </div>

        {/* <section className="portfolio overflow-hidden	 py-14">
          <div className="grid grid-cols-1 ">
            <div className="container mx-auto text-center">
              <div className="portfolio-h m1-h">
                <h3 className="font-poppins text-3xl md:text-4xl">
                  Unveiling Our Authors’ Creations:
                  <br />
                  <span>Book Showcase</span>
                </h3>
              </div>

              <div className="block md:hidden lg:hidden">
                <Swiper
                  className="px-20 gap-x-32 "
                  spaceBetween={15}
                  slidesPerView={1}
                  loop={true}
                  autoplay={{
                    delay: 2500,
                    disableOnInteraction: false,
                  }}
                  pagination={false}
                  onBeforeInit={(swiper) => {
                    swiperRef.current = swiper;
                  }}
                  modules={[Navigation, Autoplay, Pagination]}
                  breakpoints={{
                    "@0.00": {
                      slidesPerView: 1,
                      spaceBetween: 10,

                      navigation: {
                        enabled: false,
                      },
                      pagination: false,
                      navigation: true,
                    },
                    "@1.00": {
                      slidesPerView: 1,
                      spaceBetween: 15,
                    },
                  }}
                >
                  <SwiperSlide className="mx-auto text-center">
                    <div className="flex justify-center">
                      <Image src={"/images/bb1-min.webp"} width={260} height={289} loading="lazy" className="glightbox" layout="responsive" alt="book img ten" />
                    </div>
                  </SwiperSlide>

                  <SwiperSlide>
                    <div className="flex justify-center">
                      <Image src={"/images/bb5-min.webp"} width={260} height={289} loading="lazy" className="glightbox" layout="responsive" alt="book img eleven" />
                    </div>
                  </SwiperSlide>

                  <SwiperSlide>
                    <div className="flex justify-center">
                      <Image src={"/images/bb8-min.webp"} width={260} height={289} loading="lazy" className="glightbox" layout="responsive" alt="book img twoelve" />
                    </div>
                  </SwiperSlide>

                  <SwiperSlide>
                    <div className="flex justify-center">
                      <Image src={"/images/bb4-min.webp"} width={260} height={289} loading="lazy" className="glightbox" layout="responsive" alt="book img thirteen" />
                    </div>
                  </SwiperSlide>

                  <SwiperSlide>
                    <div className="flex justify-center">
                      <Image src={"/images/bb3-min.webp"} width={260} height={289} loading="lazy" className="glightbox" layout="responsive" alt="book img fifteen" />
                    </div>
                  </SwiperSlide>
                  <SwiperSlide>
                    <div className="flex justify-center">
                      <Image src={"/images/bb6-min.webp"} width={260} height={289} loading="lazy" className="glightbox" layout="responsive" alt="book img sixteen" />
                    </div>
                  </SwiperSlide>

                  <SwiperSlide>
                    <div className="flex justify-center">
                      <Image src={"/images/bb7-min.webp"} width={260} height={289} loading="lazy" className="glightbox" layout="responsive" alt="book img seventeen" />
                    </div>
                  </SwiperSlide>

                  <SwiperSlide>
                    <div className="flex justify-center">
                      <Image src={"/images/bb2-min.webp"} width={260} height={289} loading="lazy" className="glightbox" layout="responsive" alt="book img eighteen" />
                    </div>
                  </SwiperSlide>
                </Swiper>

              </div>


              <div className="grid grid-cols-4 gap-4 width-container books-collage">
                {books.map((book, index) => (
                  <div key={index}>
                    <Image src={book.src} width={book.width} height={book.height} loading="lazy" alt={book.alt} className="book-zoom-effect glightbox" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section> */}
        <section id="portfolio" className="bg-[#fff] pt-10">
          <PortfolioSlider4><OfferActionButtons label="Publish Your Book Now" onTalkToExpert={openQuotePopup} /></PortfolioSlider4>
          <PortfolioSlider1 />
          <PortfolioSlider2 />
          <PortfolioSlider3 />
          <PortfolioSlider5><OfferActionButtons label="Publish Your Book Now" onTalkToExpert={openQuotePopup} /></PortfolioSlider5>
        </section>

        <DeferredSection>
          <PortfolioVideoTrailersCarousel><OfferActionButtons label="Publish Your Book Now" onTalkToExpert={openQuotePopup} /></PortfolioVideoTrailersCarousel>
        </DeferredSection>



        {/* <section className="package py-14 overflow-hidden">
          <div className="container mx-auto">
            <div className="grid grid-cols-1 mb-14 items-center m1-h text-center">
              <h3 className="font-poppins text-5xl md:text-7xl">
                Publishing Packages
              </h3>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-y-10 sm:grid-cols-2 lg:grid-cols-4 xl:gap-x-8 width-container">
              {packagesCard.map((pkg) => (
                <div key={pkg.id} className="pack-wrap gap-8">
                  <div className="pack-box flex items-center">
                    <Image src={pkg.image} width={40} height={50} loading="lazy" alt="icon" />
                    <h4 className="pl-2 font-poppins text-2xl md:text-3xl">
                      {pkg.title}
                    </h4>
                  </div>
                  <p>
                    {pkg.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section> */}

        {/* <Chart /> */}
        {/* <Packages /> */}



        {/* <section className="process pt-14">
          <div className="container mx-auto text-center m1-h ">
            <h3 className="font-poppins text-3xl md:text-4xl">
              Our Book Publishing Process
            </h3>
            <p className="pt-2">
              At Pine Book Publishing, we've streamlined Our Book Publishing
              Process to <br></br>ensure authors have a seamless experience from start to
              finish.
            </p>
            <Image
              className="py-10 book-publishing-infograph-img"
              src={"/images/processs.gif"}
              width={1280}
              height={400}
              loading="lazy"
              alt="process"
            ></Image>
          </div>

          <div className="counter -mb-16">
            <div className="container mx-auto">
     
              <div className="mt-6 grid grid-cols-1 px-6 gap-y-10 sm:grid-cols-2 mx-5 lg:grid-cols-4 xl:gap-x-8">
                <div className="conter-box rounded-lg bg-white py-8 px-5 text-center content-center" >
                  <h2 className="text-xl">
                    <Counter from={0} to={15} val={"+"} />
                  </h2>
                  <span className="text-sm">
                    Years of industry experience
                  </span>
                </div>

                <div className="conter-box rounded-lg bg-white py-8 px-5 text-center content-center" >
                  <h2>
                    <Counter from={0} to={500} val={"+"} />
                  </h2>
                  <span className="text-sm">Published Books</span>
                </div>

                <div className="conter-box rounded-lg bg-white py-8 px-5 text-center content-center" >
                  <h2>
                    <Counter from={0} to={100} val={"+"} />
                  </h2>
                  <span className="text-sm">Ongoing Clients</span>
                </div>

                <div className="conter-box rounded-lg bg-white py-8 px-5 text-center content-center" >
                  <h2>
                    <Counter from={0} to={99} val={"+"} />
                  </h2>
                  <span className="text-sm">Client Satisfaction Rate</span>
                </div>
              </div>
            </div>
          </div>
        </section> */}



        <section className="my-7 py-20 overflow-hidden">
          <div className="text-center mb-6 new-lp3-why-choose-us-title">
            <h2 className="text-3xl text-black uppercase font-bold">Our Process: From Concept to Perfection</h2>
          </div>
          <div className="lg:block md:block hidden">
            <div className="new-lp3-process-wrapper max-w-screen-xl mx-auto">
              {steps.map((step, index) => (
                <div key={index} className={`process-item ${index === activeIndex ? 'active' : ''}`}>
                  <h3>{step.title}</h3>
                  <div>
                    <Image src={step.icon} width={40} height={40} alt="icon" />
                    <Image className="p-img" src={index % 2 === 0 ? step.imgTop : step.imgBottom} width={130} height={130} alt="process" />
                    <Image src={step.img} width={130} height={130} alt="process" />
                    <Image src={step.img1} width={130} height={130} alt="process" />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:hidden md:hidden block">
            <div className="new-lp3-process-wrapper max-w-screen-xl mx-auto">
              <Swiper
                spaceBetween={30}
                slidesPerView={1}
                pagination={{ clickable: true }}
                loop={true}
              >
                {processItems.map((item, index) => (
                  <SwiperSlide key={index}>
                    <div className='process-item-mob'>
                      <img loading="lazy" decoding="async" src={item.icon} height={40} width={40} alt="icon" />
                      <h3 className="text-black text-2xl mt-3">{item.text}</h3>
                    </div>
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>
          </div>

          <OfferActionButtons label="Publish Your Book Now" onTalkToExpert={openQuotePopup} />
        </section>

        <div id="testimonials">
          <Story><OfferActionButtons label="Publish Your Book Now" onTalkToExpert={openQuotePopup} /></Story>
        </div>


        <section
          className="writtenReviewsSection"
          id="written-reviews"
          aria-labelledby="written-reviews-title"
        >
          <div className="writtenReviewsInner">
            <h3>
              <span>REVIEWS</span>
            </h3>

            <h2 id="written-reviews-title">
              <span>WHAT AUTHORS SAY ABOUT WORKING WITH US</span>
            </h2>

            <p className="writtenReviewsIntro">
              Rated <strong>4.4 out of 5 on Trustpilot.</strong> Here's
              what some of our authors have shared about their experience.
            </p>

            <div
              className="reviewsMarquee"
              tabIndex={0}
              role="region"
              aria-label="Author reviews. Hover or focus to pause scrolling."
            >
              <div className="reviewsMarqueeTrack">
                {[0, 1].map((copy) => (
                  <div
                    className="reviewsMarqueeGroup"
                    key={copy}
                    aria-hidden={copy === 1 ? true : undefined}
                  >
                    {writtenReviews.map((review) => (
                      <article
                        className={`writtenReviewCard ${review.featured ? "writtenReviewCardFeatured" : ""
                          }`}
                        key={review.author}
                      >
                        <span className="writtenReviewBadge">
                          {review.label}
                        </span>

                        <span
                          className="writtenReviewStars"
                          role="img"
                          aria-label="5 out of 5 stars"
                        >
                          ★★★★★
                        </span>

                        <blockquote>“{review.quote}”</blockquote>

                        <div className="writtenReviewAttribution">
                          <h3>{review.author}</h3>

                          <span>
                            {review.date
                              ? `Trustpilot review • ${review.date}`
                              : "Trustpilot review"}
                          </span>

                          {review.url && (
                            <a
                              href={review.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              tabIndex={copy === 1 ? -1 : undefined}
                            >
                              Read review on Trustpilot
                            </a>
                          )}
                        </div>
                      </article>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <DeferredSection><BrandVideoShowcase /></DeferredSection>


        <ExclusiveBookSigningParallax><OfferActionButtons label="Publish Your Book Now" onTalkToExpert={openQuotePopup} /></ExclusiveBookSigningParallax>

        <div id="case-studies">
          <HomeCaseStudiesCarousel />
        </div>

        <section className="book-publishing-cta-section mx-auto px-6 py-10 md:py-0 relative">
          <div className="container flex items-center flex-col md:flex-row max-w-screen-xl mx-auto">
            <div className="basis-1/2 text-center flex justify-end">
              <Image src={"/images/book-image-big.png"} width={400} height={200} className="aos-init aos-animate book-publishing-cta-img" alt="Why Quit book cover" ></Image>
            </div>
            <div className="basis-1/2 md:ml-20">
              <span className="offer-book-cta-eyebrow">YOUR NEXT CHAPTER</span>
              <h2 className="text-white font-poppins text-3xl md:text-5xl aos-init aos-animate font-bold" data-aos="flip-down">Let's Tell Your Story to the World!
              </h2>
              <p className="text-white mt-7">Ready to share your fascinating story with your potential audience? Contact Pine Book Publishing and get a free quote now!
              </p>
              <div className="offer-section-actions flex flex-wrap gap-6">
                <button type="button" className="book-publishing-cta-btn-1 shadow-xl mt-10 cursor-pointer bg-white" onClick={openQuotePopup}>Publish Your Book Now</button>
                <button className="book-publishing-cta-btn-2 shadow-xl mt-10 cursor-pointer bg-white"><Link href="tel:8887867135">Call Now</Link></button>
                <button type="button" className="book-publishing-cta-btn-1 shadow-xl mt-10 cursor-pointer bg-white" onClick={handleOpenChat}>Talk to an Expert</button>
              </div>
            </div>
          </div>
        </section>

        <Faq />

        <section id="contact" className="btm-form overflow-hidden width-container">
          <div className="container mx-auto px-8 md:px-20">
            <div className="form-mid-wrap pt-4 bg-gray-200 connect-form-border mb-12">
              <div className="offer-contact-layout flex flex-col md:flex-row items-end">
                <div className="offer-contact-portrait basis-1/3 hidden md:block position-relative">
                  {/* <AnimateFade type={"right"} className="position-relative"> */}
                  <Image
                    className="text-center pt-10 contact-form-img"
                    src={"/images/contact-user.webp"}
                    width={550}
                    height={250}
                    layout="responsive"
                    loading="lazy"
                    alt="Publishing support representative"
                  ></Image>
                  {/* </AnimateFade> */}
                  <div className="offer-contact-note"><MessageCircle size={20} aria-hidden="true" /><span>Your next chapter<br /><strong>starts with a conversation.</strong></span></div>
                </div>

                <form className="basis-1/2 px-5 mb-5  md:ml-20" onSubmit={handleSubmit}>
                  <span className="offer-contact-eyebrow">LET'S TALK ABOUT YOUR BOOK</span>
                  <h3 className="text-black leading-20 font-bold text-4xl md:text-4xl font-poppins text-start">
                    Connect Us Now!
                  </h3>
                  <p className="text-black leading-6  pb-5 text-base pt-2">
                    Have questions? Reach out to Pine Book Publishing for
                    personalized assistance.
                  </p>

                  <div className="relative mb-3">
                    <input
                      name="fullName"
                      onChange={handleChange}
                      value={fullName}
                      required
                      className="pl-4 pr-4 py-2 border rounded-lg w-full connect-form-input"
                      placeholder="Enter your Name"
                    />
                  </div>

                  <div className="relative mb-3">
                    <CountryPhoneInput
                      name="phoneNumber"
                      onChange={handleChange}
                      value={phoneNumber}
                      required
                      className="pl-4 pr-4 py-2 border rounded-lg w-full connect-form-input"
                      placeholder="Enter your Number"
                    />
                    {phoneError && (
                      <span className="text-red-500 text-md mt-1">{phoneError}</span>
                    )}
                  </div>

                  <div className="relative mb-3">
                    <input
                      type="text"
                      name="email"
                      onChange={handleChange}
                      value={email}
                      required
                      className="pl-4 pr-4 py-2 border rounded-lg w-full connect-form-input"
                      placeholder="Enter your Email"
                    />
                  </div>

                  <div className="relative mb-3">
                    <textarea
                      onChange={handleChange}
                      value={message}
                      required
                      placeholder="Enter your Message"
                      name="message"
                      className="resize-none pl-4 pr-4 py-2 border rounded-lg w-full connect-form-input"
                      rows={3}
                    ></textarea>
                    <div
                      className="absolute inset-y-0 left-0 pl-3 pt-3 
                              flex items-start  
                              pointer-events-none"
                    ></div>
                  </div>
                  {showSuccess && (
                    <p className="px-1 py-2 text-green-700">
                      Form submitted Successfully!
                    </p>
                  )}
                  <button className="p-4 w-full bg-green-500 uppercase text-white rounded submit-btn mb-10" type="submit" disabled={isSubmitting}>
                    Submit
                  </button>
                </form>
              </div>
            </div>
          </div>
        </section>

        {/* <Footer /> */}
        {/* <BrandFooter /> */}
        <BrandFooterBook />

        {/* <motion.p className="font-acumin text-5xl text-center text-black leading-loose font-bold hover:text-[#EBFA0B]" ref={nodeRef} >{rounded}<Counter from={100} to={1000} val={"10"} />100</motion.p> */}

      </main>
    </>
  );
}
