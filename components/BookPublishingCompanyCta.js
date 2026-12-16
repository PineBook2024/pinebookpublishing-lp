import { ArrowRight, MessageCircle, Phone } from "lucide-react";
import styles from "../pages/book-publishing-company/BookPublishingCompany.module.css";

export default function BookPublishingCompanyCta({ onOpenPlan, onOpenChat }) {
  return (
    <div className={styles.sectionCtaWrap}>
      <div className={styles.portfolioCta}>
        <strong>Your book does not have to be one of them.</strong>
        <div className={styles.portfolioCtaActions}>
          <a className={styles.portfolioPrimary} href="#free-plan" onClick={onOpenPlan}>Talk to Our Team <ArrowRight size={17} aria-hidden="true" /></a>
          <a className={styles.portfolioPhone} href="tel:+18887867135"><Phone size={16} aria-hidden="true" />(888) 786-7135</a>
          <button className={styles.portfolioChat} type="button" onClick={onOpenChat}><MessageCircle size={16} aria-hidden="true" />Live chat</button>
        </div>
      </div>
    </div>
  );
}
