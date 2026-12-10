import { Phone, Table2 } from 'lucide-react';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';
import s from '../styles/BookPublishingNewLp.module.css';

import { publishingOfferPackages as plans } from '../data/publishingOfferPackages';

const inclusions = [...new Set(plans.flatMap(plan => plan.features))];
const comparison = inclusions.map(feature => [feature, ...plans.map(plan => plan.features.includes(feature) ? 'Included' : 'Not included')]);

export default function PublishingPackagesSection({ onSelectPlan }) {
  return (
    <section id="publishing-packages" className={s.packagesSection} aria-labelledby="packages-heading">
      <div className={s.container}>
        <div className={s.packagesHeading} data-reveal>
          <div className={s.packagesEyebrow}><span />PUBLISHING PACKAGES</div>
          <h2 id="packages-heading">Publishing packages for every stage of your book.</h2>
          <p>Compare the main differences here. Your consultation confirms the right fit, scope<br className={s.packagesBreak} /> and fee for your manuscript.</p>
          <a className={s.packagesHelp} href="tel:8882341372"><Phone size={16} aria-hidden="true" />Not sure which plan fits? Call (888) 234-1372</a>
        </div>
        <div className={s.packagesGrid}>
          {plans.map(plan => (
            <article className={`${s.packageCard} ${plan.featured ? s.featuredPackage : ''}`} key={plan.name} aria-label={`${plan.name} package`} data-reveal>
              <div className={s.packageIntro}><div className={s.packageName}>BOOK PUBLISHING</div><h3>{plan.name}</h3></div>
              <div className={s.packagePricing}>{plan.originalPrice && <div className={s.packageOriginalPrice}><del>{plan.originalPrice}</del><span>Save 30%</span></div>}<div className={s.packagePrice}><strong className={plan.price === 'Get a Quote' ? s.packageQuotePrice : undefined}>{plan.price}</strong>{plan.price !== 'Get a Quote' && <span>USD</span>}</div>{plan.payment && <span className={s.paymentBadge}>Easy payment plan</span>}</div>
              <div className={s.packageFullFeatures} tabIndex={0} role="region" aria-label={`${plan.name} inclusions`}>
                {plan.groups.map(group => <div className={s.packageFeatureGroup} key={group.title}><h4>{group.title}</h4><ul>{group.items.map(feature => <li key={feature}>{feature}</li>)}</ul></div>)}
                {plan.paymentTerms && <div className={s.packageFeatureGroup}><h4>EASY PAYMENT PLAN</h4><p>{plan.paymentTerms}</p></div>}
              </div>
              <div className={s.packageActions}><a className={s.packageStart} href="#publishing-quote" onClick={() => onSelectPlan?.(`${plan.name} — ${plan.price}`)}>Get Started →</a><a className={s.packageCall} href="tel:8882341372" aria-label={`Call about the ${plan.name} plan`}><Phone size={14} aria-hidden="true" />Call about this plan</a></div>
            </article>
          ))}
        </div>
        <aside className={s.packageTerms} aria-label="Before you commit" data-reveal>
          <div><div className={s.termsEyebrow}>BEFORE YOU COMMIT</div><h3>You approve the terms<br />before work starts</h3></div>
          <div><h4>What costs extra</h4><p>Ads, extra copies, non-US shipping and out-of-scope changes.</p></div>
          <div><h4>Your accounts</h4><p>Set up in your name. Royalties go to you.</p></div>
          <div><h4>Refunds</h4><p>Full refund before work begins. <a href="/terms-and-conditions">Full terms</a></p></div>
        </aside>
        <details className={s.packageComparison} onToggle={() => ScrollTrigger.refresh()}>
          <summary className={s.comparisonToggle}>
            <span className={s.comparisonIcon}><Table2 size={22} strokeWidth={1.7} aria-hidden="true" /></span>
            <span className={s.comparisonClosed}><strong>Compare all plans side by side</strong><span>See all {comparison.length} inclusions, from editing to marketing</span></span>
            <span className={s.comparisonOpen}><strong>Hide the full comparison</strong><span>Collapse the table</span></span>
            <span className={s.comparisonArrow} aria-hidden="true">▾</span>
          </summary>
          <div className={s.comparisonContent}><p className={s.comparisonHint}>Swipe to see all columns →</p><div className={s.comparisonScroll} tabIndex={0} role="region" aria-label="Publishing plans comparison; scroll horizontally to see all columns">
            <table className={s.comparisonTable}><caption className={s.visuallyHidden}>Compare all publishing package inclusions</caption><thead><tr><th scope="col">Included</th>{plans.map(plan => <th key={plan.name} scope="col">{plan.name}<span>{plan.price}</span></th>)}</tr></thead><tbody>{comparison.map(([label, ...values]) => <tr key={label}><th scope="row">{label}</th>{values.map((value, index) => <td key={plans[index].name}>{value}</td>)}</tr>)}</tbody></table>
          </div></div>
        </details>
      </div>
    </section>
  );
}
