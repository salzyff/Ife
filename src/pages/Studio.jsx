import { useState } from 'react'
import { Link } from 'react-router-dom'
import Reveal from '../components/Reveal'
import SmartImage from '../components/SmartImage'
import { Accordion } from '../components/Controls'
import { useStore } from '../store/StoreContext'
import { ArrowRight, ArrowUpRight, Check, Instagram, Pinterest } from '../components/Icons'

const IMG = (id, w = 1600) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`

const MATERIALS = [
  {
    num: '01',
    name: 'Iroko',
    color: '#7a4f30',
    text: 'Iroko from Ondo State, air-dried for two years before it is cut. We finish with hardwax oil so the grain stays open and the surface can be repaired, not replaced.',
    facts: ['Traceable to Ondo State', 'Air-dried 24 months', 'Repairable oil finish'],
  },
  {
    num: '02',
    name: 'Adire',
    color: '#2f4058',
    text: 'Cloth patterned by hand in Osogbo using wax-resist adire eleko and dipped in natural indigo. It is washed, never chemically softened — and will keep getting better for decades.',
    facts: ['Hand-dyed in Osogbo', 'Natural indigo', 'Made to soften'],
  },
  {
    num: '03',
    name: 'Brass',
    color: '#a9793f',
    text: 'Cast and hand-spun in Benin City, our brass is left unlacquered and meant to patinate. Every fingerprint and season becomes part of the object. A little lemon and salt will bring it back to bright, if you prefer.',
    facts: ['Solid, not plated', 'Hand-spun in Benin City', 'Living patina'],
  },
]

const ARTICLES = [
  {
    title: 'A house in Ikoyi, left mostly empty',
    category: 'Spaces',
    read: '6 min read',
    excerpt:
      'Architect Tola Adeyemi on building a home around the light, not the furniture — and why the best rooms are a little unfinished.',
    image: IMG('1600585154340-be6161a56a0c', 1200),
  },
  {
    title: 'The art of the empty corner',
    category: 'Notes',
    read: '4 min read',
    excerpt:
      'A case for restraint: what happens to a room when you take one thing away, and then another.',
    image: IMG('1519710164239-da123dc03ef4', 1200),
  },
  {
    title: 'In the workshop: how Halo is spun',
    category: 'Makers',
    read: '5 min read',
    excerpt:
      'Twelve steps, one pair of hands. A morning with the metalsmiths of Benin City who shape our brass pendants.',
    image: IMG('1540932239986-30128078f3c5', 1200),
  },
]

export default function Studio() {
  const { showToast } = useStore()
  const [contact, setContact] = useState({ name: '', email: '', subject: 'General', message: '' })
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)

  const update = (field, value) => {
    setContact((prev) => ({ ...prev, [field]: value }))
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev }
        delete next[field]
        return next
      })
    }
  }

  const submit = (event) => {
    event.preventDefault()
    const next = {}
    if (!contact.name.trim()) next.name = 'Please tell us your name.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(contact.email.trim())) {
      next.email = 'Enter a valid email address.'
    }
    if (contact.message.trim().length < 10) next.message = 'A little more detail, please.'
    setErrors(next)
    if (Object.keys(next).length > 0) return
    setSent(true)
  }

  const readArticle = (title) =>
    showToast(`“${title}” — the full story is coming soon.`)

  return (
    <div className="studio-page">
      <section className="studio-hero">
        <SmartImage
          src={IMG('1600585154340-be6161a56a0c', 1900)}
          alt="A modern timber and glass house at dusk, framed by an old tree"
          className="studio-hero__img"
          priority
        />
        <div className="studio-hero__scrim" aria-hidden="true" />
        <div className="studio-hero__content container">
          <p className="eyebrow eyebrow--light">The studio — Lagos, Nigeria</p>
          <h1>
            A quieter way <br />
            of <em>making.</em>
          </h1>
          <div className="studio-hero__foot">
            <p>
              We design and make furniture in small numbers in Ikoyi, with people we know by
              name, from materials we can trace to the tree.
            </p>
            <span className="studio-hero__scroll">Est. 2014</span>
          </div>
        </div>
      </section>

      <section className="section studio-story" id="story">
        <div className="container studio-story__grid">
          <Reveal className="studio-story__copy">
            <p className="eyebrow">
              <span className="eyebrow__line" aria-hidden="true" />
              Our story
            </p>
            <h2 className="section-title section-title--lg">
              Fewer things. <br />
              <em>Better things.</em>
            </h2>
            <p className="studio-story__lede">
              ILÉ began in a small apartment in Yaba, with a table that was too big for the room
              and a conviction that most furniture is made to be replaced.
            </p>
            <p>
              Twelve years on, we still work the same way: one collection a year, made by nine
              workshops across Nigeria, sold directly from ours. No seasonal churn, no
              middlemen, no shortcuts hidden under veneer.
            </p>
            <p>
              We believe a home is not a showroom. It is a record of a life — and the objects in
              it should be allowed to show their age.
            </p>
            <p className="studio-story__signature">— Adaeze &amp; Tunde, founders</p>
          </Reveal>

          <Reveal className="studio-story__media" delay={120}>
            <SmartImage
              src={IMG('1524758631624-e2822e304c36', 1200)}
              alt="The Ilé studio at dusk: a modern house among old trees in Ikoyi"
              ratio="4 / 5"
            />
            <span className="studio-story__caption">
              The studio, 14 Glover Road, Ikoyi — where every prototype is lived with for a
              season before it is made.
            </span>
          </Reveal>
        </div>

        <div className="container">
          <Reveal className="studio-stats">
            {[
              ['12', 'years of making'],
              ['09', 'partner workshops'],
              ['100%', 'traceable iroko'],
              ['1,400', 'homes furnished'],
            ].map(([value, label]) => (
              <div key={label}>
                <strong>{value}</strong>
                <span>{label}</span>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="section section--sand materials" id="materials">
        <div className="container">
          <Reveal className="section-head">
            <div>
              <p className="eyebrow">
                <span className="eyebrow__line" aria-hidden="true" />
                Materials
              </p>
              <h2 className="section-title">
                Three materials, <em>honestly used.</em>
              </h2>
            </div>
            <p className="section-head__note">
              If we can’t trace it, we don’t use it. A short list, chosen for how it ages.
            </p>
          </Reveal>

          <div className="materials__grid">
            {MATERIALS.map((material, i) => (
              <Reveal key={material.name} className="material-card" delay={i * 90}>
                <div
                  className="material-card__swatch"
                  style={{ '--swatch': material.color }}
                  aria-hidden="true"
                >
                  <span className="material-card__num">{material.num}</span>
                </div>
                <h3>{material.name}</h3>
                <p>{material.text}</p>
                <ul>
                  {material.facts.map((fact) => (
                    <li key={fact}>
                      <Check size={13} /> {fact}
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section journal-section" id="journal">
        <div className="container">
          <Reveal className="section-head">
            <div>
              <p className="eyebrow">
                <span className="eyebrow__line" aria-hidden="true" />
                The journal
              </p>
              <h2 className="section-title">
                Notes on <em>living</em>
              </h2>
            </div>
            <p className="section-head__note">Occasional writing from the studio and beyond.</p>
          </Reveal>

          <div className="journal-list">
            {ARTICLES.map((article, i) => (
              <Reveal key={article.title} className="journal-row" delay={i * 80}>
                <a
                  href="#journal"
                  onClick={(event) => {
                    event.preventDefault()
                    readArticle(article.title)
                  }}
                  data-cursor="view"
                >
                  <div className="journal-row__media">
                    <SmartImage src={article.image} alt={article.title} ratio="3 / 2" />
                  </div>
                  <div className="journal-row__body">
                    <span className="journal-row__meta">
                      {article.category} <span aria-hidden="true">·</span> {article.read}
                    </span>
                    <h3>{article.title}</h3>
                    <p>{article.excerpt}</p>
                    <span className="journal-row__link">
                      Read the story <ArrowUpRight size={15} />
                    </span>
                  </div>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section care-section" id="care">
        <div className="container care-section__grid">
          <Reveal className="care-section__intro">
            <p className="eyebrow">
              <span className="eyebrow__line" aria-hidden="true" />
              Practical things
            </p>
            <h2 className="section-title">
              Care, delivery <br />& <em>returns.</em>
            </h2>
            <p>
              We keep this simple. If something isn’t right, or needs mending, write to us — a
              person will answer.
            </p>
            <a href="mailto:care@ile.example" className="link-arrow">
              care@ile.example <ArrowUpRight size={15} />
            </a>
          </Reveal>

          <Reveal delay={100}>
            <Accordion
              items={[
                {
                  title: 'Delivery',
                  content: (
                    <div className="detail-block">
                      <p>
                        Complimentary delivery on orders over ₦2,000,000. Below that, delivery is
                        ₦45,000 within Lagos and ₦85,000 nationwide.
                      </p>
                      <p>
                        Made-to-order pieces take 2–6 weeks. Large furniture is delivered by our
                        own team, placed in the room of your choice, with all packaging removed.
                      </p>
                    </div>
                  ),
                },
                {
                  title: 'Returns',
                  content: (
                    <div className="detail-block">
                      <p>
                        Thirty days, in original condition, collected from your door anywhere in
                        Nigeria. We refund to the original payment method within five working days.
                      </p>
                      <p>
                        Made-to-measure and personalised pieces are excluded. Write to us and
                        we’ll always try to find a way.
                      </p>
                    </div>
                  ),
                },
                {
                  title: 'Caring for your pieces',
                  content: (
                    <div className="detail-block">
                      <p>
                        Dust often, oil oak once a year, vacuum upholstery gently and keep
                        leather out of direct sun. Full care notes arrive with every piece.
                      </p>
                      <p>
                        We keep spare parts and offer restoration for as long as you own the
                        piece — including re-webbing, re-oiling and re-upholstery.
                      </p>
                    </div>
                  ),
                },
                {
                  title: 'Trade & interior designers',
                  content: (
                    <div className="detail-block">
                      <p>
                        We work with a small number of architects and designers on residential
                        and hospitality projects, with trade pricing and material samples.
                      </p>
                      <p>
                        Write to <a href="mailto:trade@ile.example">trade@ile.example</a>{' '}
                        with a little about your project.
                      </p>
                    </div>
                  ),
                },
              ]}
            />
          </Reveal>
        </div>
      </section>

      <section className="section contact-section" id="contact">
        <div className="container contact-section__grid">
          <Reveal className="contact-section__intro">
            <p className="eyebrow">
              <span className="eyebrow__line" aria-hidden="true" />
              Visit & contact
            </p>
            <h2 className="section-title">
              Come and <em>sit awhile.</em>
            </h2>
            <p>
              The showroom is open Thursday to Sunday, 11–18, by appointment. There is always
              Chapman, and usually a dog.
            </p>

            <dl className="contact-details">
              <div>
                <dt>Studio</dt>
                <dd>
                  14 Glover Road
                  <br />
                  Ikoyi, Lagos
                </dd>
              </div>
              <div>
                <dt>Write</dt>
                <dd>
                  <a href="mailto:studio@ile.example">studio@ile.example</a>
                  <br />
                  <a href="tel:+2349012345678">+234 901 234 5678</a>
                </dd>
              </div>
              <div>
                <dt>Hours</dt>
                <dd>
                  Thursday – Sunday
                  <br />
                  11:00 – 18:00
                </dd>
              </div>
            </dl>

            <div className="contact-section__socials">
              <a href="https://instagram.com" target="_blank" rel="noreferrer">
                <Instagram size={18} /> Instagram
              </a>
              <a href="https://pinterest.com" target="_blank" rel="noreferrer">
                <Pinterest size={18} /> Pinterest
              </a>
            </div>
          </Reveal>

          <Reveal className="contact-form" delay={100}>
            {sent ? (
              <div className="contact-form__success" role="status">
                <span className="contact-form__success-icon">
                  <Check size={22} />
                </span>
                <h3>
                  Thank you, <em>{contact.name.split(' ')[0]}.</em>
                </h3>
                <p>
                  Your note is with the studio. We answer every message ourselves, usually
                  within one working day.
                </p>
                <button
                  type="button"
                  className="btn btn--outline"
                  onClick={() => {
                    setSent(false)
                    setContact({ name: '', email: '', subject: 'General', message: '' })
                  }}
                >
                  <span>Write another note</span>
                </button>
              </div>
            ) : (
              <form onSubmit={submit} noValidate>
                <h3>Send a note</h3>
                <div className="form-grid">
                  <div className={`field ${errors.name ? 'has-error' : ''}`.trim()}>
                    <label htmlFor="contact-name">Name</label>
                    <input
                      id="contact-name"
                      value={contact.name}
                      onChange={(e) => update('name', e.target.value)}
                      aria-invalid={Boolean(errors.name)}
                    />
                    {errors.name && <span className="field__error">{errors.name}</span>}
                  </div>
                  <div className={`field ${errors.email ? 'has-error' : ''}`.trim()}>
                    <label htmlFor="contact-email">Email</label>
                    <input
                      id="contact-email"
                      type="email"
                      value={contact.email}
                      onChange={(e) => update('email', e.target.value)}
                      aria-invalid={Boolean(errors.email)}
                    />
                    {errors.email && <span className="field__error">{errors.email}</span>}
                  </div>
                  <div className="field field--wide">
                    <label htmlFor="contact-subject">What is it about?</label>
                    <div className="select-wrap select-wrap--field">
                      <select
                        id="contact-subject"
                        value={contact.subject}
                        onChange={(e) => update('subject', e.target.value)}
                      >
                        <option>General</option>
                        <option>Book a showroom visit</option>
                        <option>Product advice</option>
                        <option>Trade enquiry</option>
                        <option>Care & repairs</option>
                      </select>
                    </div>
                  </div>
                  <div className={`field field--wide ${errors.message ? 'has-error' : ''}`.trim()}>
                    <label htmlFor="contact-message">Message</label>
                    <textarea
                      id="contact-message"
                      rows={5}
                      value={contact.message}
                      onChange={(e) => update('message', e.target.value)}
                      aria-invalid={Boolean(errors.message)}
                    />
                    {errors.message && <span className="field__error">{errors.message}</span>}
                  </div>
                </div>
                <button type="submit" className="btn btn--dark btn--full">
                  <span>Send your note</span>
                  <ArrowRight size={16} />
                </button>
                <p className="contact-form__fine">
                  We only use your details to reply. No lists, no noise.
                </p>
              </form>
            )}
          </Reveal>
        </div>
      </section>

      <section className="studio-cta">
        <div className="container studio-cta__inner">
          <Reveal>
            <p className="eyebrow eyebrow--light">Ready when you are</p>
            <h2>
              Find the piece that <em>stays.</em>
            </h2>
            <Link to="/shop" className="btn btn--light">
              <span>Shop the collection</span>
              <ArrowRight size={16} />
            </Link>
          </Reveal>
        </div>
      </section>
    </div>
  )
}
