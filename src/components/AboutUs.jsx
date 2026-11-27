import { AwardIcon, CupcakeIcon, PaletteIcon, PartyIcon } from './Icons'
import './AboutUs.css'

const HIGHLIGHTS = [
  {
    Icon: CupcakeIcon,
    title: 'Baked Fresh Daily',
    desc: 'Every sponge, ganache, and caramel drizzle is prepared fresh in-house.',
  },
  {
    Icon: PaletteIcon,
    title: 'Custom Designs',
    desc: 'Personalized themes, flavours, and finishes tailored to your celebration.',
  },
  {
    Icon: AwardIcon,
    title: 'Premium Ingredients',
    desc: 'Real dairy cream, rich chocolate, and handpicked seasonal toppings.',
  },
  {
    Icon: PartyIcon,
    title: 'Made for Every Occasion',
    desc: 'From signature 1 kg classics to custom wedding and event tiers.',
  },
]

function AboutUs() {
  return (
    <section className="about" id="about" aria-labelledby="about-heading">
      <div className="about__container">
        <div className="about__story">
          <p className="about__eyebrow">
            <span className="about__rule" aria-hidden="true" />
            OUR STORY
            <span className="about__rule" aria-hidden="true" />
          </p>

          <h2 className="about__title" id="about-heading">
            Crafted with Warmth,
            <br />
            <span>Baked for Your Moments</span>
          </h2>

          <p className="about__lead">
            At <strong>The Caramel Bakes</strong>, every cake begins with real butter, rich cocoa,
            fresh seasonal fruit, and a lot of patience. What started as a passion for turning
            simple ingredients into unforgettable centerpieces has grown into a bakery known for
            handcrafted flavours and bespoke designs.
          </p>

          <p className="about__body">
            Whether it’s a milestone birthday, an intimate anniversary, a grand wedding, or a
            spontaneous sweet craving, we bake everything fresh to order—never rushed, never
            frozen. From classic Chocolate Truffle and velvety Butterscotch to custom multi-tier
            creations, every celebration deserves a cake that tastes as extraordinary as it looks.
          </p>

          <blockquote className="about__tagline">
            Handcrafted custom cakes &amp; signature bakes, freshly made for birthdays,
            anniversaries, and every sweet moment in between.
          </blockquote>
        </div>

        <div className="about__highlights">
          {HIGHLIGHTS.map(({ Icon, title, desc }) => (
            <article className="about__card" key={title}>
              <span className="about__card-icon" aria-hidden="true">
                <Icon size={20} />
              </span>
              <h3 className="about__card-title">{title}</h3>
              <p className="about__card-desc">{desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default AboutUs
