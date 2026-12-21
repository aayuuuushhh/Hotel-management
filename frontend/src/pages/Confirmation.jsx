import React,{useEffect,useState} from 'react';
import {Link,useParams} from 'react-router-dom';
import {fetchBooking} from '../lib/api';
import {formatCurrency} from '../lib/formatters';
import './SitePages.css';

export default function Confirmation(){
 const{reference}=useParams();const[booking,setBooking]=useState(null);const[error,setError]=useState('');
 useEffect(()=>{document.title='Reservation Confirmed | Himalayan Grand Hotel Kathmandu';fetchBooking(reference).then(setBooking).catch(()=>setError('We could not retrieve this reservation.'))},[reference]);
 if(error)return <main className="notfound"><div><p className="label">Confirmation</p><h1>404</h1><p>{error}</p><Link className="btn btn--ghost" to="/rooms" style={{marginTop:'2rem'}}>Explore rooms</Link></div></main>;
 if(!booking)return <div style={{minHeight:'100vh'}} />;
 const date=v=>new Date(v).toLocaleDateString('en-US',{month:'long',day:'numeric',year:'numeric'});
 return <main className="confirmation"><div><div className="confirmation__seal" aria-label="Confirmed">✓</div><p className="label">Reservation confirmed</p><h1>Welcome, {booking.guestName?.split(' ')[0]}.</h1><p style={{color:'var(--sand)'}}>A confirmation has been sent to {booking.email}</p><p style={{marginTop:'1rem',color:'var(--champagne)',letterSpacing:'0.18em'}}>REFERENCE · {booking.reference}</p>
 <div className="confirmation__details">
  <div className="confirmation__detail"><span>Room</span>{booking.room?.name}</div><div className="confirmation__detail"><span>Guests</span>{booking.guests.adults} adults, {booking.guests.children} children</div>
  <div className="confirmation__detail"><span>Check-in</span>{date(booking.checkInDate)} · {booking.checkInTime}</div><div className="confirmation__detail"><span>Check-out</span>{date(booking.checkOutDate)} · {booking.checkOutTime}</div>
  <div className="confirmation__detail"><span>Nights</span>{booking.nights}</div><div className="confirmation__detail"><span>Total</span>{formatCurrency(booking.totalPrice)}</div>
 </div><Link className="btn btn--ghost" to="/">Return to the hotel</Link></div></main>
}
