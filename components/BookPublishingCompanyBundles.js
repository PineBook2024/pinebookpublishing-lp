import BookPublishingCompanyCta from "./BookPublishingCompanyCta";
import { Fragment, useState } from "react";
import { ArrowRight, Check, ChevronDown, Globe2, Shield } from "lucide-react";
import bundleData from "../data/bookPublishingCompanyBundles.json";
import styles from "./BookPublishingCompanyBundles.module.css";

export default function BookPublishingCompanyBundles({ onOpenPlan, onOpenChat }) {
  const [activeTab, setActiveTab] = useState("publishing");
  const [openComparisonIndex, setOpenComparisonIndex] = useState(null);
  const data = bundleData[activeTab];
  const tiers = activeTab === "publishing"
    ? [data.packages.slice(0, 3), data.packages.slice(3)]
    : [data.packages];

  const changeTab = (tab) => {
    setActiveTab(tab);
    setOpenComparisonIndex(null);
  };

  return (
    <section className={styles.section} id="packages" aria-labelledby="packages-title">
      <div className={styles.inner}>
        <div className={styles.eyebrow}><span />{activeTab === "publishing" ? "PUBLISHING PACKAGES" : "MARKETING PACKAGES"}</div>
        <h2 id="packages-title">Book Publishing Bundles</h2>
        <div className={styles.tabs} role="tablist" aria-label="Book publishing bundles">
          <button type="button" role="tab" id="publishing-tab" aria-controls="bundle-panel" aria-selected={activeTab === "publishing"} className={activeTab === "publishing" ? styles.active : ""} onClick={() => changeTab("publishing")}>Publishing Packages</button>
          <button type="button" role="tab" id="marketing-tab" aria-controls="bundle-panel" aria-selected={activeTab === "marketing"} className={activeTab === "marketing" ? styles.active : ""} onClick={() => changeTab("marketing")}>Marketing Packages</button>
        </div>

        <div id="bundle-panel" role="tabpanel" aria-labelledby={`${activeTab}-tab`}>
          {activeTab === "publishing" && <p className={styles.offer}>Limited Time Offer - Save <strong>50%</strong> On Book Publishing Services</p>}
          {tiers.map((tier, tierIndex) => (
            <Fragment key={`${activeTab}-${tierIndex}`}>
              <div className={styles.cards}>
                {tier.map((bundle) => {
                  const featured = bundle.featured || bundle.name === "Standard Package";
                  const hasOffer = Boolean(bundle.price || bundle.discount);
                  return (
                    <article className={`${styles.card} ${featured ? styles.featured : ""} ${hasOffer ? "" : styles.unpriced}`} key={bundle.name}>
                      <header className={styles.cardHeader}>
                        <div className={styles.titleRow}>
                          <h3>{bundle.name}</h3>
                          {(featured || bundle.discount) && <span className={styles.badge}>{featured ? "BEST SELLER" : bundle.discount}</span>}
                        </div>
                      </header>
                      {hasOffer && <div className={styles.pricePanel}>
                        <span className={styles.priceIcon}><Globe2 size={17} aria-hidden="true" /></span>
                        <div>
                          <span className={styles.priceLabel}>{bundle.price ? "PACKAGE OFFER" : "MARKETING OFFER"}</span>
                          {bundle.price ? <strong><del>{bundle.originalPrice}</del> {bundle.price}</strong> : <strong>{bundle.discount}</strong>}
                        </div>
                      </div>}
                      {bundle.label && <p className={styles.description}>{bundle.label}</p>}
                      <div className={styles.featureWindow}>
                        {bundle.groups.map((group) => (
                          <div className={styles.group} key={group.title}>
                            <h4>{group.title}</h4>
                            <ul>{group.items.map((feature) => <li key={feature}><span className={styles.featureCheck}><Check size={11} strokeWidth={2.5} aria-hidden="true" /></span>{feature}</li>)}</ul>
                          </div>
                        ))}
                      </div>
                      <button className={`${styles.action} ${featured ? styles.actionFeatured : ""}`} type="button" onClick={onOpenPlan}>{activeTab === "publishing" ? "Start project" : "Get a quote"}<ArrowRight size={16} aria-hidden="true" /></button>
                    </article>
                  );
                })}
              </div>

              {data.comparisons?.[tierIndex] && <>
                <button className={styles.compareToggle} type="button" aria-expanded={openComparisonIndex === tierIndex} aria-controls={`bundle-comparison-${tierIndex}`} onClick={() => setOpenComparisonIndex(openComparisonIndex === tierIndex ? null : tierIndex)}>
                  Compare {tier.map((bundle) => bundle.name.replace(" Package", "").replace(" Author Program", "")).join(", ")} <ChevronDown size={18} className={openComparisonIndex === tierIndex ? styles.chevronOpen : ""} aria-hidden="true" />
                </button>
                {openComparisonIndex === tierIndex && <div className={styles.comparisonScroll} id={`bundle-comparison-${tierIndex}`}>
                  <table className={styles.comparison}>
                    <thead><tr><th scope="col">Services</th>{tier.map((bundle) => <th scope="col" key={bundle.name}>{bundle.name}</th>)}</tr></thead>
                    <tbody>{data.comparisons[tierIndex].map((row, index) => row.length === 1
                      ? <tr className={styles.comparisonGroup} key={`${row[0]}-${index}`}><th colSpan={tier.length + 1} scope="rowgroup">{row[0]}</th></tr>
                      : <tr key={`${row[0]}-${index}`}><th scope="row">{row[0]}</th>{row.slice(1).map((value, column) => <td className={value.includes("❌") || value === "—" ? styles.no : value.includes("✔") ? styles.yes : ""} key={column}>{value}</td>)}</tr>
                    )}</tbody>
                  </table>
                </div>}
              </>}
            </Fragment>
          ))}
          <div className={styles.guarantees} aria-label="Publishing guarantees">
            <span><Shield size={16} aria-hidden="true" />100% ownership rights</span>
            <span><Shield size={16} aria-hidden="true" />100% satisfaction guaranteed</span>
            <span><Shield size={16} aria-hidden="true" />No hidden charges</span>
            <span><Shield size={16} aria-hidden="true" />Money-back guarantee</span>
          </div>
          <p className={styles.note}>Not sure which book publishing package is right for you? Send us your manuscript, and we'll help you choose the services your book needs and provide a written quote.</p>
        </div>
      </div>
      <BookPublishingCompanyCta onOpenPlan={onOpenPlan} onOpenChat={onOpenChat} />
    </section>
  );
}
