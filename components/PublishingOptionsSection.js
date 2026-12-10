import s from '../styles/BookPublishingNewLp.module.css';

const options = [
  ['Upfront service fees', 'One-time package fee, from $490', 'Platform setup is usually free; you pay any freelancers you hire', 'Usually none; terms vary by contract'],
  ['Who handles production', 'Our editors, designers and your project manager', 'You, or freelancers you hire', 'The publisher, under contract'],
  ['Publishing account control', 'Accounts in your name', 'You', 'The publisher'],
  ['Distribution setup', 'Included for the platforms in your plan', 'You', 'The publisher'],
  ['Marketing scope', 'Brand marketing in Premium and Enterprise', 'Whatever you do or hire', 'Varies by contract'],
  ['Rights', 'You keep 100%', 'You keep 100%', 'Set by the contract; publishers usually license publishing rights'],
];

export default function PublishingOptionsSection() {
  return (
    <section className={s.optionsSection} aria-labelledby="options-heading">
      <div className={s.container}>
        <div className={s.optionsHeading} data-reveal>
          <div className={s.optionsEyebrow}><span />YOUR OPTIONS</div>
          <h2 id="options-heading">Books Publishing Service vs doing it yourself vs a traditional publisher</h2>
        </div>
        <div className={s.optionsScroll} role="region" aria-label="Compare publishing options; scroll horizontally to see all columns" tabIndex={0} data-reveal>
          <table className={s.optionsTable} aria-describedby="options-note">
            <caption className={s.visuallyHidden}>Publishing services, doing it yourself, and traditional publishing compared</caption>
            <colgroup><col /><col /><col /><col /></colgroup>
            <thead><tr><th scope="col"><span className={s.visuallyHidden}>Comparison criteria</span></th><th scope="col">Books Publishing Service</th><th scope="col">Doing it yourself</th><th scope="col">Traditional publisher</th></tr></thead>
            <tbody>{options.map(([label, ...values]) => <tr key={label}><th scope="row">{label}</th>{values.map((value, index) => <td key={index}>{value}</td>)}</tr>)}</tbody>
          </table>
        </div>
        <p className={s.optionsNote} id="options-note">Traditional publishing terms vary by publisher and contract. This table compares typical responsibilities, not specific offers.</p>
      </div>
    </section>
  );
}
