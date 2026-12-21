import React,{useEffect,useState} from 'react';
import {Link,useParams} from 'react-router-dom';
import {fetchRoom} from '../lib/api';
import {formatCurrency} from '../lib/formatters';
import './SitePages.css';

export default function RoomDetail(){
 const{slug}=useParams(); const[room,setRoom]=useState(null); const[error,setError]=useState('');
 useEffect(()=>{document.title='Room & Suite | Himalayan Grand Hotel Kathmandu';fetchRoom(slug).then(r=>{setRoom(r);document.title=`${r.name} | Himalayan Grand Hotel Kathmandu`}).catch(e=>setError(e.response?.data?.message||'Room unavailable'))},[slug]);
 if(error)return <section className="notfound"><div><p className="label">Room unavailable</p><h1>404</h1><Link className="btn btn--ghost" to="/rooms">View all rooms</Link></div></section>;
 if(!room)return <div style={{minHeight:'100vh'}} />;
 return <article className="room-detail">
  <div className="room-detail__gallery">
   <button onClick={()=>window.open(room.images[0],'_blank')} aria-label="Open first room image"><img src={room.images[0]} alt={`${room.name} main view`}/></button>
   <div className="room-detail__gallery-side">{room.images.slice(1,3).map((img,i)=><button key={img} onClick={()=>window.open(img,'_blank')} aria-label={`Open room image ${i+2}`}><img src={img} alt={`${room.name} view ${i+2}`} /></button>)}</div>
  </div>
  <div className="container room-detail__main">
   <div>
    <p className="label">{room.category}</p><h1 className="room-detail__title">{room.name}</h1>
    <div className="room-detail__specs">
     <div className="room-detail__spec"><small>Size</small>{room.sizeSqm} m²</div>
     <div className="room-detail__spec"><small>Guests</small>Up to {room.maxGuests}</div>
     <div className="room-detail__spec"><small>Bed</small>{room.bedType}</div>
     <div className="room-detail__spec"><small>View</small>{room.view}</div>
    </div>
    <p className="room-detail__description">{room.description}</p>
    <h2 className="font-display weight-300" style={{marginTop:'3rem',fontSize:'2.5rem'}}>Included amenities</h2>
    <ul className="amenities-grid">{room.amenities.map(a=><li key={a}>{a}</li>)}</ul>
   </div>
   <aside className="booking-panel">
    <div className="booking-panel__price">{formatCurrency(room.pricePerNight)} <span>/ night</span></div>
    <hr className="divider" style={{margin:'1.5rem 0'}}/>
    <Link className="btn btn--gold" style={{width:'100%'}} to={`/booking/${room.slug}`} data-cursor="Book">Reserve this room</Link>
    <p style={{color:'var(--muted)',fontSize:'0.75rem',marginTop:'1rem',textAlign:'center'}}>Free cancellation until 48 hours before arrival</p>
   </aside>
  </div>
 </article>
}
