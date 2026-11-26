import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { getProduct, money } from '../data/products'
import ProductCard from '../components/ProductCard'
import Reveal from '../components/Reveal'
import SmartImage from '../components/SmartImage'
import Marquee from '../components/Marquee'
import { ArrowDown, ArrowRight, ArrowUpRight, Leaf, Shield, Star, Truck } from '../components/Icons'

const IMG = (id, w = 1600) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`

const NEW_ARRIVALS = ['adunni-loveseat', 'tunde-lounge-chair', 'halo-pendant-trio', 'ife-bed']
const BESTSELLERS = ['sola-sofa', 'iroko-dining-table', 'nkem-dining-chair', 'adire-cushions']

const QUOTES = [
  {
    quote:
      'A room is not a showroom. Everything we’ve bought has settled into the house as if it had always been here.',
    name: 'Adaeze Okonkwo',
    place: 'Lagos',
  },
  {
    quote:
      'The Sola sofa is the first piece of furniture I’ve owned that looks better with age. You can feel the hand in it.',
    name: 'Tunde Bakare',
    place: 'Abuja',
  },
  {
    quote:
      'Quiet, confident design — and a team who answer emails like actual humans. Rare, in this business.',
    name: 'Zainab Bello',
    place: 'Kano',
  },
]

const JOURNAL = [
  {
    title: 'A house in Ikoyi, left mostly empty',
    category: 'Spaces',
    read: '6 min read',
    image: IMG('1600585154340-be6161a56a0c', 1200),
  },
  {
    title: 'The art of the empty corner',
    category: 'Notes',
    read: '4 min read',
    image: IMG('1519710164239-da123dc03ef4', 1200),
  },
  {
    title: 'In the workshop: how Halo is spun',
    category: 'Makers',
    read: '5 min read',
    image: IMG('1540932239986-30128078f3c5', 1200),
  },
]

export default function Home() {
  const [quoteIndex, setQuoteIndex] = useState(0)

  const heroProduct = getProduct('halo-pendant-trio')
  const arrivals = useMemo(
    () => NEW_ARRIVALS.map(getProduct).filter(Boolean),
    []
  )
  const bestsellers = useMemo(
    () => BESTSELLERS.map(getProduct).filter(Boolean),
    []
  )

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const timer = window.setInterval(() => {
      setQuoteIndex((i) => (i + 1) % QUOTES.length)
    }, 7000)
    return () => window.clearInterval(timer)
  }, [])

  return (
    <div className="home">
      {/* ————————————————— Hero ————————————————— */}
      <section className="hero">
        <div className="hero__copy">
          <div className="hero__copy-inner">
            <p className="eyebrow hero__eyebrow">
              <span className="eyebrow__line" aria-hidden="true" />
              Collection N° 07 — Lagos, Nigeria
            </p>

            <h1 className="hero__title">
              <span className="line">
                <span>Objects of</span>
              </span>
              <span className="line">
                <span>
                  <em>quiet</em> intention.
                </span>
              </span>
            </h1>

            <p className="hero__lede">
              Furniture, lighting and objects for considered living. Made slowly in Lagos and
              across Nigeria — from iroko, adire and hand-spun brass — and made to be kept.
            </p>

            <div className="hero__actions">
              <Link to="/shop" className="btn btn--dark">
                <span>Shop the collection</span>
                <ArrowRight size={16} />
              </Link>
              <Link to="/studio" className="link-arrow" data-cursor="link">
                Our philosophy <ArrowUpRight size={15} />
              </Link>
            </div>

            <ul className="hero__assurances">
              <li>
                <Truck size={17} />
                <span>Complimentary delivery over ₦2,000,000</span>
              </li>
              <li>
                <Leaf size={17} />
                <span>Nigerian hardwood & hand-dyed cloth</span>
              </li>
              <li>
                <Shield size={17} />
                <span>10-year frame guarantee</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="hero__media">
          <SmartImage
            src={IMG('1600210492486-724fe5c67fb0', 1800)}
            alt="A sunlit living room with a leather sofa, iroko table and a sculptural lamp"
            priority
            className="hero__img"
          />
          <div className="hero__media-scrim" aria-hidden="true" />

          <span className="hero__vertical">The Lagos Edit — 2026</span>

          <Link to={`/product/${heroProduct.slug}`} className="hero__product" data-cursor="view">
            <SmartImage src={heroProduct.images[0]} alt="" ratio="1 / 1" />
            <span className="hero__product-copy">
              <span className="hero__product-label">In this room</span>
              <strong>{heroProduct.name}</strong>
              <em>{money(heroProduct.price)}</em>
            </span>
            <span className="hero__product-arrow">
              <ArrowUpRight size={16} />
            </span>
          </Link>

          <span className="hero__scroll">
            <span>Scroll to discover</span>
            <ArrowDown size={16} />
          </span>
        </div>
      </section>

      {/* ————————————————— Manifesto ————————————————— */}
      <section className="manifesto">
        <div className="container manifesto__inner">
          <Reveal className="manifesto__mark" aria-hidden="true">
            <span>✳</span>
          </Reveal>
          <Reveal delay={80}>
            <p className="manifesto__text">
              We make fewer things, <em>better</em> — pieces that ask for nothing but time, and
              give back a little quiet every day.
            </p>
          </Reveal>
          <Reveal delay={160} className="manifesto__meta">
            <p>Designed in Lagos</p>
            <p>Made across Nigeria</p>
            <p>Since 2014</p>
          </Reveal>
        </div>
      </section>

      {/* ————————————————— New arrivals ————————————————— */}
      <section className="section section--arrivals">
        <div className="container">
          <Reveal className="section-head">
            <div>
              <p className="eyebrow">
                <span className="eyebrow__line" aria-hidden="true" />
                Just landed
              </p>
              <h2 className="section-title">
                New <em>arrivals</em>
              </h2>
            </div>
            <Link to="/shop" className="link-arrow" data-cursor="link">
              View all pieces <ArrowUpRight size={15} />
            </Link>
          </Reveal>

          <div className="product-grid product-grid--four">
            {arrivals.map((product, i) => (
              <ProductCard key={product.id} product={product} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* ————————————————— Slow made ————————————————— */}
      <section className="section section--story">
        <div className="container story">
          <Reveal className="story__media">
            <SmartImage
              src={IMG('1616627561839-074385245ff6', 1200)}
              alt="A calm bedroom with an iroko bed and layered cotton"
              ratio="4 / 5"
            />
            <span className="story__badge">
              <span>Est.</span>
              <strong>2014</strong>
              <span>Lagos</span>
            </span>
          </Reveal>

          <div className="story__copy">
            <Reveal>
              <p className="eyebrow">
                <span className="eyebrow__line" aria-hidden="true" />
                The studio
              </p>
              <h2 className="section-title section-title--lg">
                Slow made. <br />
                <em>Made to last.</em>
              </h2>
            </Reveal>

            <Reveal delay={100}>
              <p className="story__lede">
                We work with a small circle of workshops — a family joinery in Ondo, the adire
                dyers of Osogbo, metalsmiths in Benin City. The relationships are old, and that
                is the point.
              </p>
            </Reveal>

            <div className="story__principles">
              {[
                ['01', 'Honest materials', 'Iroko, adire, raffia, brass. Nothing pretending to be something else.'],
                ['02', 'Small batches', 'We make to order, so nothing is made that isn’t wanted.'],
                ['03', 'Repaired, not replaced', 'Spare parts and restoration for as long as you own it.'],
              ].map(([num, title, text], i) => (
                <Reveal key={num} className="story__principle" delay={140 + i * 80}>
                  <span className="story__num">{num}</span>
                  <div>
                    <h3>{title}</h3>
                    <p>{text}</p>
                  </div>
                </Reveal>
              ))}
            </div>

            <Reveal delay={380}>
              <Link to="/studio" className="btn btn--outline">
                <span>Read our story</span>
                <ArrowRight size={16} />
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ————————————————— Living collection ————————————————— */}
      <section className="collection-banner">
        <SmartImage
          src={IMG('1618221195710-dd6b41faaea6', 1800)}
          alt="A warm living room with a low sofa, brass arc lamp and layered textiles"
          className="collection-banner__img"
        />
        <div className="collection-banner__scrim" aria-hidden="true" />
        <div className="collection-banner__content container">
          <Reveal>
            <p className="eyebrow eyebrow--light">The living collection</p>
            <h2>
              Rooms that hold <em>stillness.</em>
            </h2>
            <p>
              Deep seats, low light, adire cloth and materials that soften with use. Everything
              you need for the hours that matter, and nothing you don’t.
            </p>
            <Link to="/shop?category=Seating" className="btn btn--light">
              <span>Shop seating</span>
              <ArrowRight size={16} />
            </Link>
          </Reveal>
        </div>
        <span className="collection-banner__caption">Adunni Loveseat — in Emerald</span>
      </section>

      {/* ————————————————— Bestsellers ————————————————— */}
      <section className="section">
        <div className="container">
          <Reveal className="section-head">
            <div>
              <p className="eyebrow">
                <span className="eyebrow__line" aria-hidden="true" />
                Enduring favourites
              </p>
              <h2 className="section-title">
                Quietly <em>loved</em>
              </h2>
            </div>
            <p className="section-head__note">
              The pieces our community returns to, season after season.
            </p>
          </Reveal>

          <div className="product-grid product-grid--four">
            {bestsellers.map((product, i) => (
              <ProductCard key={product.id} product={product} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* ————————————————— Press ————————————————— */}
      <section className="press" aria-label="Press mentions">
        <div className="container press__head">
          <p className="eyebrow eyebrow--plain">As seen in</p>
        </div>
        <Marquee speed={46} className="press__marquee">
          {['Architectural Digest', 'ThisDay Style', 'Wallpaper*', 'Guardian Life', 'Dezeen', 'BellaNaija'].map(
            (name) => (
              <span className="press__item" key={name}>
                {name}
                <span className="press__star" aria-hidden="true">
                  ✳
                </span>
              </span>
            )
          )}
        </Marquee>
      </section>

      {/* ————————————————— Testimonials ————————————————— */}
      <section className="section section--sand testimonials">
        <div className="container testimonials__inner">
          <Reveal className="testimonials__side">
            <p className="eyebrow">
              <span className="eyebrow__line" aria-hidden="true" />
              Kind words
            </p>
            <div className="testimonials__stars" aria-label="Rated five out of five">
              {[0, 1, 2, 3, 4].map((i) => (
                <Star key={i} size={14} />
              ))}
            </div>
            <p className="testimonials__count">
              0{quoteIndex + 1} <span>/ 0{QUOTES.length}</span>
            </p>
            <div className="testimonials__dots" role="tablist" aria-label="Testimonials">
              {QUOTES.map((item, i) => (
                <button
                  key={item.name}
                  type="button"
                  role="tab"
                  aria-selected={i === quoteIndex}
                  aria-label={`Testimonial from ${item.name}`}
                  className={`testimonials__dot ${i === quoteIndex ? 'is-active' : ''}`.trim()}
                  onClick={() => setQuoteIndex(i)}
                />
              ))}
            </div>
          </Reveal>

          <Reveal className="testimonials__main" delay={100}>
            <blockquote key={quoteIndex} className="testimonials__quote">
              <span className="testimonials__mark" aria-hidden="true">
                “
              </span>
              <p>{QUOTES[quoteIndex].quote}</p>
              <footer>
                <span className="testimonials__avatar" aria-hidden="true">
                  {QUOTES[quoteIndex].name.charAt(0)}
                </span>
                <span>
                  <strong>{QUOTES[quoteIndex].name}</strong>
                  <em>{QUOTES[quoteIndex].place}</em>
                </span>
              </footer>
            </blockquote>
          </Reveal>
        </div>
      </section>

      {/* ————————————————— Journal ————————————————— */}
      <section className="section" id="journal">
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
            <Link to="/studio#journal" className="link-arrow" data-cursor="link">
              All stories <ArrowUpRight size={15} />
            </Link>
          </Reveal>

          <div className="journal-grid">
            {JOURNAL.map((story, i) => (
              <Reveal key={story.title} as="article" className="journal-card" delay={i * 90}>
                <Link to="/studio#journal" data-cursor="view">
                  <SmartImage src={story.image} alt={story.title} ratio="3 / 2" />
                  <div className="journal-card__meta">
                    <span>
                      {story.category} <span aria-hidden="true">·</span> {story.read}
                    </span>
                  </div>
                  <h3>{story.title}</h3>
                  <span className="journal-card__link">
                    Read the story <ArrowUpRight size={15} />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ————————————————— CTA ————————————————— */}
      <section className="home-cta">
        <div className="container home-cta__inner">
          <Reveal>
            <p className="eyebrow eyebrow--light">Visit the studio</p>
            <h2>
              See the pieces <em>in person.</em>
            </h2>
            <p>
              Our Ikoyi showroom is open Thursday to Sunday, by appointment. There is always
              Chapman, and usually a dog.
            </p>
            <div className="home-cta__actions">
              <Link to="/studio#contact" className="btn btn--light">
                <span>Book a visit</span>
                <ArrowRight size={16} />
              </Link>
              <Link to="/shop" className="link-arrow link-arrow--light" data-cursor="link">
                Browse online <ArrowUpRight size={15} />
              </Link>
            </div>
          </Reveal>
        </div>
        <span className="home-cta__mark" aria-hidden="true">
          I
        </span>
      </section>
    </div>
  )
}
