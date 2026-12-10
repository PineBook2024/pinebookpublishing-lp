import { useState } from "react";
import { ArrowRight, Check, ChevronDown, MessageCircle, Phone } from "lucide-react";
import bundleData from "../data/bookPublishingCompanyBundles.json";
import styles from "./BookPublishingCompanyBundles.module.css";

export default function BookPublishingCompanyBundles({ onOpenPlan, onOpenChat }) {
  const [activeTab, setActiveTab] = useState("publishing");
  const [comparisonOpen, setComparisonOpen] = useState(false);
  const data = bundleData[activeTab];

  const changeTab = (tab) => {
    setActiveTab(tab);
    setComparisonOpen(false);
  };

  return (
    <section className={styles.section} id="packages" aria-labelledby="packages-title">
      <div className={styles.inner}>
        <div className={styles.eyebrow}><span />PUBLISHING PACKAGES</div>
        <h2 id="packages-title">Book Publishing Bundles</h2>
        <div className={styles.tabs} role="tablist" aria-label="Book publishing bundles">
          <button type="button" role="tab" id="publishing-tab" aria-controls="bundle-panel" aria-selected={activeTab === "publishing"} className={activeTab === "publishing" ? styles.active : ""} onClick={() => changeTab("publishing")}>Publishing Packages</button>
          <button type="button" role="tab" id="marketing-tab" aria-controls="bundle-panel" aria-selected={activeTab === "marketing"} className={activeTab === "marketing" ? styles.active : ""} onClick={() => changeTab("marketing")}>Marketing Packages</button>
        </div>

        <div id="bundle-panel" role="tabpanel" aria-labelledby={`${activeTab}-tab`}>
          {activeTab === "publishing" && <p className={styles.offer}>Limited Time Offer - Save <strong>50%</strong> On Book Publishing Services</p>}
          <div className={styles.cards}>
            {data.packages.map((bundle) => (
              <article className={styles.card} key={bundle.name}>
                <header className={styles.cardHeader}>
                  <h3>{bundle.name}</h3>
                  <div className={styles.price}><del>{bundle.originalPrice}</del><span>{bundle.price}</span></div>
                </header>
                <div className={styles.features}>
                  {bundle.groups.map((group) => (
                    <div className={styles.group} key={group.title}>
                      <h4>{group.title}</h4>
                      <ul>{group.items.map((feature) => <li key={feature}><Check size={15} aria-hidden="true" />{feature}</li>)}</ul>
                    </div>
                  ))}
                </div>
                <button className={styles.start} type="button" onClick={onOpenPlan}>START PROJECT <ArrowRight size={16} aria-hidden="true" /></button>
                <footer className={styles.cardFooter}>
                  <div><strong>Share your idea!</strong><a href="tel:+18887867135"><Phone size={13} aria-hidden="true" />(888) 786-7135</a></div>
                  <div><strong>Want to discuss?</strong><button type="button" onClick={onOpenChat}><MessageCircle size={13} aria-hidden="true" />Live Chat Now</button></div>
                </footer>
              </article>
            ))}
          </div>

          <button className={styles.compareButton} type="button" aria-expanded={comparisonOpen} aria-controls="bundle-comparison" onClick={() => setComparisonOpen(!comparisonOpen)}>Comparison <ChevronDown size={17} className={comparisonOpen ? styles.chevronOpen : ""} aria-hidden="true" /></button>
          {comparisonOpen && <div className={styles.comparisonScroll} id="bundle-comparison">
            <table className={styles.comparison}>
              <thead><tr><th scope="col">Services</th>{data.packages.map((bundle) => <th scope="col" key={bundle.name}>{bundle.name}</th>)}</tr></thead>
              <tbody>{data.comparison.map((row, index) => row.length === 1
                ? <tr className={styles.comparisonGroup} key={`${row[0]}-${index}`}><th colSpan="4" scope="rowgroup">{row[0]}</th></tr>
                : <tr key={`${row[0]}-${index}`}><th scope="row">{row[0]}</th>{row.slice(1).map((value, column) => <td className={value.includes("❌") ? styles.no : value.includes("✔") ? styles.yes : ""} key={column}>{value}</td>)}</tr>
              )}</tbody>
            </table>
          </div>}
        </div>
      </div>
    </section>
  );
}
