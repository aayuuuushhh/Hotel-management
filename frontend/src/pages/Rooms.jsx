import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { fetchRooms } from '../lib/api';
import { formatCurrency } from '../lib/formatters';
import './Rooms.css';

const CATEGORIES = ['All', 'Deluxe', 'Executive', 'Suite', 'Presidential'];
const SORTS = [
  { value: 'price_asc', label: 'Price: Low to High' },
  { value: 'price_desc', label: 'Price: High to Low' },
  { value: 'guests', label: 'Capacity' },
];

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] },
  }),
};

export default function Rooms() {
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [category, setCategory] = useState('All');
  const [sort, setSort] = useState('price_asc');

  useEffect(() => {
    document.title = 'Rooms & Suites | Himalayan Grand Hotel Kathmandu';
    const params = {};
    if (category !== 'All') params.category = category;
    params.sort = sort;
    setLoading(true);
    setError('');
    fetchRooms(params)
      .then(setRooms)
      .catch(() => setError('Room listings are unavailable. Start the backend and database, then refresh this page.'))
      .finally(() => setLoading(false));
  }, [category, sort]);

  return (
    <div className="rooms-page">
      {/* Page hero */}
      <div className="rooms-page__hero">
        <div className="rooms-page__hero-bg" aria-hidden="true">
          <img
            src="https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=1600&q=85"
            alt=""
            className="rooms-page__hero-img"
          />
          <div className="rooms-page__hero-overlay" />
        </div>
        <div className="container rooms-page__hero-content">
          <p className="label">Rooms &amp; Suites</p>
          <h1 className="rooms-page__title">Eight worlds, one address.</h1>
          <p className="rooms-page__sub">
            From our most intimate Deluxe rooms to the full-floor Presidential Residence.
          </p>
        </div>
      </div>

      {/* Filters */}
      <div className="rooms-filters">
        <div className="container rooms-filters__inner">
          {/* Category filter */}
          <div className="rooms-filters__cats" role="group" aria-label="Filter by category">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                className={['rooms-filters__cat', category === cat ? 'rooms-filters__cat--active' : ''].join(' ')}
                onClick={() => setCategory(cat)}
                aria-pressed={category === cat}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Sort */}
          <div className="rooms-filters__sort">
            <label htmlFor="room-sort" className="rooms-filters__sort-label">Sort by</label>
            <select
              id="room-sort"
              className="rooms-filters__sort-select form-select"
              value={sort}
              onChange={(e) => setSort(e.target.value)}
            >
              {SORTS.map((s) => (
                <option key={s.value} value={s.value}>{s.label}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Grid */}
      <section className="rooms-grid section section--dark">
        <div className="container">
          {loading ? (
            <div className="rooms-grid__loading">
              {[...Array(6)].map((_, i) => <div key={i} className="rooms-grid__skeleton" />)}
            </div>
          ) : error ? (
            <p className="rooms-grid__empty" role="status">{error}</p>
          ) : rooms.length === 0 ? (
            <p className="rooms-grid__empty">No rooms found for the selected filter.</p>
          ) : (
            <div className="rooms-grid__grid">
              {rooms.map((room, i) => (
                <motion.article
                  key={room._id}
                  className="room-list-card"
                  custom={i}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: '-40px' }}
                  variants={fadeUp}
                  aria-label={room.name}
                >
                  <Link to={`/rooms/${room.slug}`} className="room-list-card__inner" data-cursor="View">
                    {/* Image */}
                    <div className="room-list-card__img-wrap">
                      <img src={room.images[0]} alt={room.name} className="room-list-card__img" loading="lazy" />
                      <span className="room-list-card__badge label">{room.category}</span>
                    </div>

                    {/* Details */}
                    <div className="room-list-card__body">
                      <div className="room-list-card__meta">
                        <span>{room.sizeSqm} m&sup2;</span>
                        <span>&middot;</span>
                        <span>{room.bedType}</span>
                        <span>&middot;</span>
                        <span>Up to {room.maxGuests} guests</span>
                      </div>
                      <h2 className="room-list-card__name">{room.name}</h2>
                      <p className="room-list-card__view">{room.view} View</p>
                      <p className="room-list-card__desc">{room.shortDescription}</p>

                      {/* Amenities preview */}
                      <ul className="room-list-card__amenities">
                        {room.amenities.slice(0, 4).map((a) => (
                          <li key={a} className="room-list-card__amenity">
                            <span aria-hidden="true">&#10022;</span> {a}
                          </li>
                        ))}
                        {room.amenities.length > 4 && (
                          <li className="room-list-card__amenity room-list-card__amenity--more">
                            +{room.amenities.length - 4} more
                          </li>
                        )}
                      </ul>

                      <div className="room-list-card__footer">
                        <div>
                          <span className="room-list-card__price">
                            {formatCurrency(room.pricePerNight)}
                          </span>
                          <span className="room-list-card__per"> / night</span>
                        </div>
                        <span className="btn btn--ghost">Book Now &#8594;</span>
                      </div>
                    </div>
                  </Link>
                </motion.article>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
