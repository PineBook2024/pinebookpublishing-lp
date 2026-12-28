import { useState, useId } from "react";
import { Plus, Minus } from "lucide-react";
import styles from "../../styles/HomeFaqs.module.css";
export default function HomeFaqs() {
 const [openFAQ,setOpenFAQ]=useState(0);
 const id=useId();
    const faqData = [
        { question: "How long does the book publishing process typically take?", answer: "Whether you choose Amazon kindle publishing or want to get your book on any other online retailer. The publishing process may take a few weeks to months. It depends on factors like manuscript complexity and the service package chosen. " },
        { question: "What genres of books do you specialize in publishing?", answer: "We specialize in publishing a wide range of genres, including fiction, non-fiction, memoirs, poetry, and more on a variety of platforms, such as kindle and lulu self publishing, etc. Our goal is to accommodate diverse author interests and reader preferences." },
        { question: "Do you offer editing and proofreading services as part of your publishing packages?", answer: "Yes, we offer comprehensive editing and proofreading services to ensure your manuscript meets professional standards before publication. These services are typically included in our publishing packages." },
        { question: "Can I choose my own cover design, or do you provide options?", answer: "You have the option to choose your own cover design from our selection of pre-designed templates or work with our team to create a custom cover that reflects your book's essence and resonates with your target audience." },
        { question: "What distribution channels do you use to get my book into readers' hands?", answer: "We utilize various distribution channels, including online retailers like Amazon, Kindle, Lulu, Barnes & Noble, Kobo and our own platform, to make your book available to a wide audience globally. We also offer options for print-on-demand and eBook distribution." },
        { question: "How much control do I have over pricing and royalties for my published book?", answer: "As an author, you retain control over pricing and royalties for your book. We provide guidance and support in setting competitive prices and offer transparent royalty structures to ensure you receive fair compensation for your work." }
    ];


 return <section className={styles.section} aria-labelledby={id+'-title'}><div className={styles.inner}>
 <h2 className={`${styles.title} home-section-title`} id={id+'-title'}>Frequently Asked Questions</h2>
 <div className={styles.columns}>{[0,1].map(column=><div className={styles.column} key={column}>
 {faqData.slice(column*3,column*3+3).map((faq,index)=>{const number=column*3+index;const open=openFAQ===number;return <div className={styles.item} data-open={open} key={number}>
 <h3 className={styles.question}><button type="button" aria-expanded={open} aria-controls={id+'-answer-'+number} id={id+'-question-'+number} onClick={()=>setOpenFAQ(open?null:number)}>
 <span>{faq.question}</span><span className={styles.toggle} aria-hidden="true">{open?<Minus size={17}/>:<Plus size={17}/>}</span>
 </button></h3>
 <div className={styles.answer} id={id+'-answer-'+number} role="region" aria-labelledby={id+'-question-'+number} aria-hidden={!open}><div className={styles.answerInner}><p>{faq.answer}</p></div></div>
 </div>;})}</div>)}</div>
 </div></section>;
}
