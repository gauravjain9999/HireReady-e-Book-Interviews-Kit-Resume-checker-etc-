import Seo from '../components/common/Seo'
import { breadcrumbSchema, faqSchema } from '../utils/schema'
import Breadcrumbs from '../components/common/Breadcrumbs'
import Faq from '../components/common/Faq'
import BookGrid from '../components/books/BookGrid'
import { SITE, absoluteUrl } from '../config/site'
import { BOOKS } from '../data/books'
import { EBOOK_FAQS } from '../data/faqs'

const crumbs = [['Home', '/'], ['eBooks', '/ebooks']]

/* Product schema is generated from data/books.js, so prices never drift out of sync.
   Add aggregateRating only once you have real reviews. */
const productSchema = {
  '@type': 'ItemList',
  name: 'Interview prep eBooks',
  itemListElement: BOOKS.map((b, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    item: {
      '@type': b.isBundle ? 'Product' : ['Book', 'Product'],
      name: b.title,
      ...(b.isBundle ? {} : { bookFormat: 'https://schema.org/EBook', numberOfPages: b.pages }),
      image: absoluteUrl(`/covers/${b.id}.png`),
      description: b.description,
      brand: { '@type': 'Brand', name: SITE.name },
      offers: { '@type': 'Offer', price: String(b.price), priceCurrency: SITE.currencyCode, availability: 'https://schema.org/InStock', url: absoluteUrl(`/ebooks#${b.id}`) },
    },
  })),
}

const STEPS = [
  ['Step 1', 'Choose your eBook', 'Pick a single title or the complete bundle.'],
  ['Step 2', 'Pay securely', 'UPI, cards, netbanking and wallets through a secure payment page.'],
  ['Step 3', 'Download instantly', 'The download link appears right away and is also emailed to you.'],
]

export default function Ebooks() {
  return (
    <main id="main">
      <Seo
        title="Interview Prep eBooks — DSA, System Design, Placement & Resume"
        description="Buy interview preparation eBooks: Cracking FAANG DSA, System Design Interview Playbook, Service-Based Placement Kit, Behavioural Rounds and the ATS Resume Handbook. Instant PDF download."
        path="/ebooks"
        jsonLd={[breadcrumbSchema(crumbs), productSchema, faqSchema(EBOOK_FAQS)]}
      />

      <section className="band" style={{ paddingBottom: 16 }}>
        <div className="wrap">
          <Breadcrumbs items={crumbs} />
          <h1>Interview prep eBooks</h1>
          <p className="lede">Focused, no-fluff guides for each kind of interview. PDF format, readable on phone, tablet or laptop, with instant download after payment.</p>
          <div className="row small muted" style={{ gap: 24 }}>
            <span>✓ Instant PDF download</span>
            <span>✓ Secure UPI, card and netbanking</span>
            <span>✓ Free updates</span>
          </div>
        </div>
      </section>

      <section className="band" style={{ paddingTop: 8 }}>
        <div className="wrap">
          <BookGrid books={BOOKS} />
          <p className="note">Sample titles and prices. Edit them, and add your payment links, in src/data/books.js.</p>
        </div>
      </section>

      <section className="band panel" aria-labelledby="how">
        <div className="wrap">
          <div className="head"><h2 id="how">How buying works</h2></div>
          <div className="feature">
            {STEPS.map(([num, h, p]) => (
              <div key={num}>
                <div className="num">{num}</div>
                <h3>{h}</h3>
                <p className="muted small">{p}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="band" aria-labelledby="faq">
        <div className="wrap" style={{ maxWidth: 820 }}>
          <h2 id="faq">eBook FAQs</h2>
          <Faq items={EBOOK_FAQS} />
        </div>
      </section>
    </main>
  )
}
