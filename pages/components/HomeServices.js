import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import styles from "../../styles/HomeServices.module.css";

const services = [
  {
    "number": "01",
    "title": "BOOK EDITING",
    "description": "We turn your drafts into masterpieces.",
    "href": "/book-editing",
    "icon": "/brand-img/service-icon1.png",
    "image": "/brand-img/service-img1.png"
  },
  {
    "number": "02",
    "title": "PROOFREADING",
    "description": "Catching every typo, ensuring perfection",
    "href": "/proofreading",
    "icon": "/brand-img/service-icon2.png",
    "image": "/brand-img/service-img2.png"
  },
  {
    "number": "03",
    "title": "BOOK FORMATTING",
    "description": "Giving your words the perfect structure.",
    "href": "/book-formatting",
    "icon": "/brand-img/service-icon3.png",
    "image": "/brand-img/service-img3.webp"
  },
  {
    "number": "04",
    "title": "Typesetting & Layout adjustment",
    "description": "Aligning your content with professional precision.",
    "href": "/typesetting-layout-adjustment",
    "icon": "/brand-img/service-icon4.png",
    "image": "/brand-img/service-img4.webp"
  },
  {
    "number": "05",
    "title": "BOOK PUBLISHING",
    "description": "Bringing your story to the shelves and screens of the world.",
    "href": "/book-publishing",
    "icon": "/brand-img/service-icon6.png",
    "image": "/brand-img/service-img6.webp"
  },
  {
    "number": "06",
    "title": "Print On Demand",
    "description": "Streamline your book printing process with our expert Print-On-Demand Services",
    "href": "/print-on-demand",
    "icon": "/brand-img/Printing Icon.png",
    "image": "/brand-img/Print on Demand.jpg"
  },
  {
    "number": "07",
    "title": "Audio Book",
    "description": "Turn your written words into lively audio experiences.",
    "href": "/audio-book",
    "icon": "/brand-img/Audiobook.png",
    "image": "/brand-img/Audiobook-imge.webp"
  },
  {
    "number": "08",
    "title": "ISBN & Barcode",
    "description": "Secure your book's identity with our ISBN registration services.",
    "href": "/isbn-and-barcode",
    "icon": "/brand-img/ISBN Barcode.png",
    "image": "/brand-img/ISBN-Barcode-imge.webp"
  }
];

export default function HomeServices() {
  return (
    <section className={styles.section} aria-labelledby="home-services-title">
      <div className={styles.inner}>
        <div className={styles.heading}>
          <div><h3>Our Publishing</h3><h2 className="home-section-title" id="home-services-title">Services</h2></div>
          <p className={styles.desktopIntro}>At Pine Book Publishing, we take your story from a rough draft to bookshelf-ready with our expert editing, publishing, and marketing services.<br></br> Whether you want Amazon Self Publishing Services, Lulu Self Publishing, or want to get your book published on any other retailer. We have covered all your needs. </p>
          <p className={styles.mobileIntro}>At Pine Book Publishing, we take your story from a rough draft to bookshelf-ready with our expert editing, publishing, and marketing services<br></br> Whether you want Self Publishing Services, lulu self publishing, or want to get your book published on any other retailer. We have covered all your needs. </p>
        </div>
        <div className={styles.grid}>
          {services.map(service => (
            <article className={styles.card} key={service.number}>
              <div className={styles.content}>
                <div className={styles.cardTop}>
                  <span className={styles.icon}><Image src={service.icon} width={28} height={28} alt="" /></span>
                  <span className={styles.number}>{service.number}</span>
                </div>
                <h4>{service.title}</h4>
                <p>{service.description}</p>
                <Link className={styles.link} href={service.href}>Read More<ArrowUpRight size={17} aria-hidden="true" /></Link>
              </div>
              <div className={styles.visual}><Image src={service.image} alt={service.title} fill sizes="(max-width: 600px) 100vw, 30vw" /></div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
