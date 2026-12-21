import React, { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, useInView } from 'framer-motion';
import { fetchRooms } from '../lib/api';
import { formatCurrency } from '../lib/formatters';
import siteConfig from '../lib/siteConfig';
import './Home.css';

/* ============================================================
   Stagger animation helpers
   ============================================================ */
const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, delay: i * 0.12, ease: [0.16, 1, 0.3, 1] },
  }),
};

function AnimatedSection({ children, className }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={inView ? 'visible' : 'hidden'}
      variants={fadeUp}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* ============================================================
   Hero Section
   ============================================================ */
function HeroSection() {
  const navigate = useNavigate();
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [guests, setGuests] = useState(2);

  const handleAvailability = (e) => {
    e.preventDefault();
    navigate('/rooms');
  };

  return (
    <section className="hero" aria-label="Hotel hero">
      {/* Background image with Ken Burns */}
      <div className="hero__bg" aria-hidden="true">
        <img
          src={siteConfig.heroImage}
          alt=""
          className="hero__bg-img"
          loading="eager"
        />
        <div className="hero__vignette" />
      </div>

      {/* Headline */}
      <div className="hero__content container">
        <div className="hero__text">
          <motion.p
            className="label hero__label"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          >
            Kathmandu Valley &nbsp;&middot;&nbsp; Nepal
          </motion.p>

          <div className="hero__headline" aria-label={siteConfig.tagline}>
            {['Where the Himalayas', 'Meet Your Story'].map((line, i) => (
              <div key={i} className="hero__line-wrap">
                <motion.span
                  className="hero__line"
                  initial={{ y: '110%' }}
                  animate={{ y: 0 }}
                  transition={{
                    duration: 1,
                    delay: 0.5 + i * 0.15,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                >
                  {line}
                </motion.span>
              </div>
            ))}
          </div>

          <motion.p
            className="hero__sub"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1.1 }}
          >
            Discover Kathmandu’s living heritage, warm Nepali hospitality, and the Himalayas beyond.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.3 }}
          >
            <Link to="/rooms" className="btn btn--gold btn--lg hero__explore-btn" data-cursor="Explore">
              Explore Rooms
            </Link>
          </motion.div>
        </div>
      </div>

      {/* Floating booking bar */}
      <motion.div
        className="hero__booking-bar"
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 1.6, ease: [0.16, 1, 0.3, 1] }}
      >
        <form className="booking-bar" onSubmit={handleAvailability} aria-label="Quick availability check">
          <div className="booking-bar__field">
            <label className="booking-bar__label" htmlFor="hero-checkin">Check-In</label>
            <input
              id="hero-checkin"
              type="date"
              className="booking-bar__input"
              value={checkIn}
              onChange={(e) => setCheckIn(e.target.value)}
              min={new Date().toISOString().split('T')[0]}
            />
          </div>
          <div className="booking-bar__divider" aria-hidden="true" />
          <div className="booking-bar__field">
            <label className="booking-bar__label" htmlFor="hero-checkout">Check-Out</label>
            <input
              id="hero-checkout"
              type="date"
              className="booking-bar__input"
              value={checkOut}
              onChange={(e) => setCheckOut(e.target.value)}
              min={checkIn || new Date().toISOString().split('T')[0]}
            />
          </div>
          <div className="booking-bar__divider" aria-hidden="true" />
          <div className="booking-bar__field">
            <label className="booking-bar__label" htmlFor="hero-guests">Guests</label>
            <select
              id="hero-guests"
              className="booking-bar__input booking-bar__select"
              value={guests}
              onChange={(e) => setGuests(Number(e.target.value))}
            >
              {[1,2,3,4,5,6].map((n) => (
                <option key={n} value={n}>{n} Guest{n > 1 ? 's' : ''}</option>
              ))}
            </select>
          </div>
          <button type="submit" className="btn btn--gold booking-bar__btn" data-cursor="Check">
            Check Availability
          </button>
        </form>
      </motion.div>

      {/* Scroll cue */}
      <div className="hero__scroll-cue" aria-hidden="true">
        <span className="hero__scroll-line" />
        <span className="label">Scroll</span>
      </div>
    </section>
  );
}

/* ============================================================
   Philosophy Section
   ============================================================ */
function PhilosophySection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section className="philosophy section section--light" ref={ref}>
      <div className="container">
        <div className="philosophy__inner">
          <motion.div
            className="philosophy__image-wrap"
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          >
            <img
              src="https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=800&q=85"
              alt="Himalayan Grand Hotel Kathmandu beneath the Himalayan range"
              className="philosophy__image"
              loading="lazy"
            />
          </motion.div>

          <div className="philosophy__text">
            <motion.p
              className="label"
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              A Sense of Place
            </motion.p>
            <motion.h2
              className="philosophy__heading"
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.9, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            >
              A stay shaped by the spirit of Nepal.
            </motion.h2>
            <motion.p
              className="philosophy__body"
              initial={{ opacity: 0, y: 16 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.45 }}
            >
              Set in the heart of Kathmandu, Himalayan Grand Hotel brings together thoughtful contemporary comfort and the generous welcome Nepal is known for. The valley’s temples, courtyards, and centuries-old craft traditions are never far away.
            </motion.p>
            <motion.p
              className="philosophy__body"
              initial={{ opacity: 0, y: 16 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.55 }}
            >
              From a quiet morning over tea to an evening discovering local flavours, every detail is an invitation to slow down and experience the city at your own pace.
            </motion.p>
            <motion.div
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ duration: 0.6, delay: 0.7 }}
            >
              <Link to="/experiences" className="btn btn--dark" data-cursor="Discover">
                Our Experiences
              </Link>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   Numbers / Stats Section
   ============================================================ */
function StatCounter({ value, suffix, label }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const duration = 1600;
    const step = (timestamp) => {
      if (!start) start = timestamp;
      const progress = Math.min((timestamp - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * value));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [inView, value]);

  return (
    <div className="stat" ref={ref}>
      <div className="stat__number">
        {count}<span className="stat__suffix">{suffix}</span>
      </div>
      <div className="stat__label label">{label}</div>
    </div>
  );
}

function NumbersSection() {
  return (
    <section className="numbers section section--mid">
      <div className="container">
        <div className="numbers__grid">
          <StatCounter value={7} suffix="" label="UNESCO Heritage Zones in the Valley" />
          <div className="numbers__divider" aria-hidden="true" />
          <StatCounter value={8}   suffix=""  label="Distinct Suites" />
          <div className="numbers__divider" aria-hidden="true" />
          <StatCounter value={3}  suffix=""  label="Signature Experiences" />
          <div className="numbers__divider" aria-hidden="true" />
          <StatCounter value={1}   suffix="" label="Valley to Discover" />
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   Signature Rooms Section
   ============================================================ */
function RoomsSection({ rooms, error }) {
  return (
    <section className="sig-rooms section section--dark">
      <div className="container">
        <AnimatedSection className="sig-rooms__header">
          <p className="label">Rooms &amp; Suites</p>
          <h2 className="sig-rooms__heading">Every room, a world.</h2>
          <p className="sig-rooms__sub">
            Eight distinctive stays, from tranquil Deluxe rooms to the full-floor Presidential Residence. Each includes considered comforts, with rates shown per night.
          </p>
        </AnimatedSection>

        {error ? (
          <p className="sig-rooms__error" role="status">{error}</p>
        ) : null}

        <div className="sig-rooms__grid">
          {rooms.map((room, i) => (
            <motion.div
              key={room._id}
              className="room-card"
              custom={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-60px' }}
              variants={fadeUp}
            >
              <Link to={`/rooms/${room.slug}`} data-cursor="View" className="room-card__link">
                <div className="room-card__img-wrap">
                  <img
                    src={room.images[0]}
                    alt={room.name}
                    className="room-card__img"
                    loading="lazy"
                  />
                  <div className="room-card__overlay" />
                  <span className="room-card__category label">{room.category}</span>
                </div>
                <div className="room-card__body">
                  <h3 className="room-card__name">{room.name}</h3>
                  <p className="room-card__desc">{room.shortDescription}</p>
                  <ul className="room-card__facilities" aria-label={`Facilities in ${room.name}`}>
                    {room.amenities.slice(0, 3).map((amenity) => (
                      <li key={amenity}>{amenity}</li>
                    ))}
                  </ul>
                  <div className="room-card__footer">
                    <span className="room-card__price">
                      {formatCurrency(room.pricePerNight)}
                      <span className="room-card__per"> / night</span>
                    </span>
                    <span className="room-card__arrow" aria-label="View room details">&#8594;</span>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        <AnimatedSection className="sig-rooms__cta">
          <Link to="/rooms" className="btn btn--ghost btn--lg" data-cursor="View All">
            View All Rooms
          </Link>
        </AnimatedSection>
      </div>
    </section>
  );
}

/* ============================================================
   Marquee Ribbon
   ============================================================ */
function MarqueeRibbon() {
  const items = [
    'Nepali hospitality',
    'Kathmandu Valley',
    'Himalayan mornings',
    'Local flavours',
    'Living heritage',
    'Artisan traditions',
    'A slower kind of luxury',
  ];

  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee__track">
        {[...items, ...items].map((item, i) => (
          <span key={i} className="marquee__item">
            {item} <span className="marquee__dot">&#9670;</span>
          </span>
        ))}
      </div>
    </div>
  );
}

/* ============================================================
   Experiences Teaser
   ============================================================ */
function ExperiencesSection() {
  const experiences = [
    {
      title: 'The Lumiere Spa',
      desc: 'A calming retreat inspired by Himalayan botanicals, restorative rituals, and the quiet of the mountains.',
      img: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=800&q=85',
    },
    {
      title: 'Racine Restaurant',
      desc: 'Seasonal ingredients and thoughtful technique, with flavours drawn from Nepal’s rich culinary traditions.',
      img: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=85',
    },
    {
      title: 'Rooftop Infinity Pool',
      desc: 'Unwind above the city as the Kathmandu Valley opens toward the Himalayan horizon.',
      img: 'https://images.unsplash.com/photo-1540541338287-41700207dee6?w=800&q=85',
    },
  ];

  return (
    <section className="exp-teaser section section--light">
      <div className="container">
        <AnimatedSection className="exp-teaser__header">
          <p className="label">Experiences</p>
          <h2 className="exp-teaser__heading">Beyond the room.</h2>
        </AnimatedSection>

        <div className="exp-teaser__grid">
          {experiences.map((exp, i) => (
            <motion.div
              key={i}
              className="exp-card"
              custom={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-60px' }}
              variants={fadeUp}
            >
              <div className="exp-card__img-wrap" data-cursor="Explore">
                <img src={exp.img} alt={exp.title} className="exp-card__img" loading="lazy" />
              </div>
              <div className="exp-card__body">
                <h3 className="exp-card__title">{exp.title}</h3>
                <p className="exp-card__desc">{exp.desc}</p>
                <Link to="/experiences" className="exp-card__link">
                  Discover <span aria-hidden="true">&#8594;</span>
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   Quotes Section
   ============================================================ */
function QuotesSection() {
  const quotes = [
    {
      text: 'The old city rewards the unhurried: carved windows, hidden courtyards, and the scent of incense at dusk.',
      author: 'Kathmandu · Living heritage',
    },
    {
      text: 'Look beyond the rooftops and the valley opens toward a horizon of Himalayan peaks.',
      author: 'The valley · Mountain air',
    },
    {
      text: 'At the table, Nepal’s seasons bring together bright spices, mountain herbs, and recipes made for sharing.',
      author: 'Nepali cuisine · Local seasons',
    },
  ];

  return (
    <section className="quotes section section--mid">
      <div className="container">
        <AnimatedSection className="quotes__header">
          <p className="label">Notes from Nepal</p>
          <h2 className="gallery__heading">A place to feel, not just see.</h2>
        </AnimatedSection>
        <div className="quotes__grid">
          {quotes.map((q, i) => (
            <AnimatedSection key={i} className="quote-card">
              <span className="quote-card__mark" aria-hidden="true">&#10022;</span>
              <blockquote className="quote-card__text">&ldquo;{q.text}&rdquo;</blockquote>
              <cite className="quote-card__author">{q.author}</cite>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   Gallery Section
   ============================================================ */
function GallerySection() {
  const images = [
    { src: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=85', alt: 'Hotel pool' },
    { src: 'https://images.unsplash.com/photo-1584132967334-10e028bd69f7?w=800&q=85', alt: 'Suite bathroom' },
    { src: 'https://images.unsplash.com/photo-1529290130-4ca3753253ae?w=800&q=85', alt: 'Himalayan suite' },
    { src: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=85', alt: 'Fine dining' },
    { src: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=800&q=85', alt: 'Spa treatment' },
  ];

  return (
    <section className="gallery section section--dark">
      <div className="container">
        <AnimatedSection className="gallery__header">
          <p className="label">Gallery</p>
          <h2 className="gallery__heading">Every detail considered.</h2>
        </AnimatedSection>
        <div className="gallery__grid">
          {images.map((img, i) => (
            <motion.div
              key={i}
              className={`gallery__item gallery__item--${i + 1}`}
              custom={i * 0.1}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-40px' }}
              variants={fadeUp}
              data-cursor="View"
            >
              <img src={img.src} alt={img.alt} className="gallery__img" loading="lazy" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   Booking CTA Section
   ============================================================ */
function BookingCTA() {
  return (
    <section className="booking-cta section">
      <div
        className="booking-cta__bg"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1549294413-26f195200c16?w=1600&q=85')`,
        }}
        aria-hidden="true"
      />
      <div className="booking-cta__overlay" aria-hidden="true" />
      <div className="container booking-cta__inner">
        <AnimatedSection>
          <p className="label" style={{ color: 'var(--champagne)' }}>Your Kathmandu stay</p>
          <h2 className="booking-cta__heading">An experience awaits.</h2>
          <p className="booking-cta__sub">
            Begin with a date. The rest, we shall arrange.
          </p>
          <Link to="/rooms" className="btn btn--gold btn--lg" data-cursor="Reserve">
            Reserve a Room
          </Link>
        </AnimatedSection>
      </div>
    </section>
  );
}

/* ============================================================
   Home Page
   ============================================================ */
export default function Home() {
  const [rooms, setRooms] = useState([]);
  const [roomsError, setRoomsError] = useState('');

  useEffect(() => {
    fetchRooms()
      .then(setRooms)
      .catch(() => setRoomsError('Room listings are unavailable. Start the backend and database, then refresh this page.'));
    document.title = `${siteConfig.hotelName} | ${siteConfig.tagline}`;
  }, []);

  return (
    <>
      <HeroSection />
      <PhilosophySection />
      <NumbersSection />
      <MarqueeRibbon />
      <RoomsSection rooms={rooms} error={roomsError} />
      <ExperiencesSection />
      <QuotesSection />
      <GallerySection />
      <BookingCTA />
    </>
  );
}
