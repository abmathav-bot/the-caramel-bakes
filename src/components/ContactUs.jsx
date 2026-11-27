import { MapPinIcon, PhoneIcon } from './Icons'
import './ContactUs.css'

const MAP_URL = 'https://maps.app.goo.gl/7GDbtdM5a5ZVqFkcA'
const MAP_EMBED_URL =
  'https://www.google.com/maps?q=Cotton+Market,+158A,+Madurai+-+Tenkasi+Main+Rd,+Rajapalayam,+Tamil+Nadu+626117&output=embed'

function ContactUs() {
  return (
    <section className="contact" id="contact" aria-labelledby="contact-heading">
      <div className="contact__container">
        <div className="contact__info">
          <p className="contact__eyebrow">
            <span className="contact__rule" aria-hidden="true" />
            VISIT OR CALL US
            <span className="contact__rule" aria-hidden="true" />
          </p>

          <h2 className="contact__title" id="contact-heading">
            Contact <span>The Caramel Bakes</span>
          </h2>

          <p className="contact__subtitle">
            Drop by our bakery in Rajapalayam or give us a call to place your custom cake order.
          </p>

          <div className="contact__details">
            <div className="contact__item">
              <span className="contact__icon" aria-hidden="true">
                <MapPinIcon size={19} />
              </span>
              <div>
                <h3 className="contact__label">Address</h3>
                <p className="contact__value">
                  Cotton Market, 158A, Madurai - Tenkasi Main Rd,
                  <br />
                  Rajapalayam, Tamil Nadu 626117
                </p>
              </div>
            </div>

            <div className="contact__item">
              <span className="contact__icon" aria-hidden="true">
                <PhoneIcon size={19} />
              </span>
              <div>
                <h3 className="contact__label">Phone</h3>
                <a className="contact__link" href="tel:08270777999">
                  082707 77999
                </a>
              </div>
            </div>
          </div>

          <div className="contact__actions">
            <a
              className="btn btn--primary"
              href={MAP_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              <MapPinIcon size={18} /> Open in Google Maps →
            </a>
            <a className="btn btn--outline" href="tel:08270777999">
              <PhoneIcon size={18} /> Call Now
            </a>
          </div>
        </div>

        <div className="contact__map-wrap">
          <iframe
            className="contact__map"
            title="The Caramel Bakes Location Map"
            src={MAP_EMBED_URL}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>
      </div>
    </section>
  )
}

export default ContactUs
