import React,{useEffect,useMemo,useState} from 'react';
import {useNavigate,useParams} from 'react-router-dom';
import {addMonths,eachDayOfInterval,endOfMonth,endOfWeek,format,isBefore,isSameDay,startOfMonth,startOfToday,startOfWeek,subMonths} from 'date-fns';
import {createBooking,fetchAvailability,fetchRoom} from '../lib/api';
import {formatCurrency} from '../lib/formatters';
import './SitePages.css';

function Calendar({month,selectedStart,selectedEnd,hover,onSelect,blocked}){
 const start=startOfWeek(startOfMonth(month),{weekStartsOn:1}); const end=endOfWeek(endOfMonth(month),{weekStartsOn:1});
 const days=eachDayOfInterval({start,end});
 const blockedDay=d=>blocked.some(r=>{const a=new Date(r.checkInDate);const b=new Date(r.checkOutDate);return d>=a&&d<b});
 const inRange=d=>selectedStart&&((selectedEnd&&d>selectedStart&&d<selectedEnd)||(hover&&d>selectedStart&&d<=hover&&!selectedEnd));
 return <div className="calendar" role="grid" aria-label={format(month,'MMMM yyyy')}>
  <div className="calendar__title">{format(month,'MMMM yyyy')}</div>
  <div className="calendar__week">{['M','T','W','T','F','S','S'].map((d,i)=><span key={i}>{d}</span>)}</div>
  <div className="calendar__days">{days.map(d=>{const outside=d.getMonth()!=month.getMonth();const disabled=isBefore(d,startOfToday())||blockedDay(d)||outside;const selected=(selectedStart&&isSameDay(d,selectedStart))||(selectedEnd&&isSameDay(d,selectedEnd));
   return <button type="button" key={d.toISOString()} disabled={disabled} aria-label={format(d,'MMMM d yyyy')} className={`calendar__day ${inRange(d)?'calendar__day--in-range':''} ${selected?'calendar__day--selected':''}`} onClick={()=>onSelect(d)} onMouseEnter={()=>onSelect(d,true)}>{d.getDate()}</button>
  })}</div>
 </div>
}

export default function Booking(){
 const{slug}=useParams();const navigate=useNavigate();
 const[room,setRoom]=useState(null);const[step,setStep]=useState(1);const[month,setMonth]=useState(startOfMonth(new Date()));const[start,setStart]=useState(null);const[end,setEnd]=useState(null);const[hover,setHover]=useState(null);const[blocked,setBlocked]=useState([]);
 const[adults,setAdults]=useState(2);const[children,setChildren]=useState(0);const[details,setDetails]=useState({guestName:'',email:'',phone:'',specialRequests:''});const[errors,setErrors]=useState({});const[submitError,setSubmitError]=useState('');const[loading,setLoading]=useState(false);
 useEffect(()=>{fetchRoom(slug).then(r=>{setRoom(r);document.title=`Reserve ${r.name} | Himalayan Grand Hotel Kathmandu`;fetchAvailability(r._id).then(d=>setBlocked(d.bookedRanges||[])).catch(()=>{})}).catch(()=>navigate('/rooms'))},[slug,navigate]);
 const nights=start&&end?Math.round((end-start)/86400000):0;const total=nights*(room?.pricePerNight||0);
 const selectDay=(d,preview=false)=>{if(preview){if(start&&!end)setHover(d);return}setHover(null);if(!start||end){setStart(d);setEnd(null)}else if(d<=start){setStart(d)}else{setEnd(d)}};
 const canNext=()=>start&&end&&nights>=1&&nights<=30&&adults+children<=room?.maxGuests;
 const next=()=>{if(!canNext()){setErrors({dates:'Choose valid dates within the room capacity.'});return}setErrors({});setStep(2)};
 const submit=async(e)=>{e.preventDefault();setSubmitError('');
  if(details.guestName.trim().length<2||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(details.email)||!details.phone.trim()){setErrors({details:'Complete your name, email, and phone number.'});return}
  setLoading(true);
  try{const payload={roomId:room._id,guestName:details.guestName,email:details.email,phone:details.phone,checkInDate:format(start,'yyyy-MM-dd'),checkOutDate:format(end,'yyyy-MM-dd'),guests:{adults,children},specialRequests:details.specialRequests};
   const r=await createBooking(payload);navigate(`/confirmation/${r.data.reference}`);
  }catch(err){const status=err.response?.status;if(status===409)setSubmitError('That room was just booked for these dates. Please choose another date or room.');else setSubmitError(err.response?.data?.message||'We could not complete the reservation.')}
  finally{setLoading(false)}
 };
 if(!room)return <div style={{minHeight:'100vh'}} />;
 return <main className="booking-page"><div className="booking-shell">
  <section>
   <div className="booking-progress">
    {[['Dates & Guests',1],['Your Details',2],['Review & Confirm',3]].map(([label,n],i)=><React.Fragment key={n}><div className={`booking-progress__step ${step>=n?'booking-progress__step--active':''}`}><span className="booking-progress__number">{n}</span><span>{label}</span></div>{i<2&&<div className="booking-progress__line"/>}</React.Fragment>)}
   </div>
   {step===1&&<div className="booking-step">
    <p className="label">Reserve {room.name}</p><h1>Select your stay</h1>
    <div className="calendar-toolbar"><button className="btn btn--ghost" onClick={()=>setMonth(subMonths(month,1))}>← Previous</button><button className="btn btn--ghost" onClick={()=>setMonth(addMonths(month,1))}>Next →</button></div>
    <div className="calendars"><Calendar month={month} selectedStart={start} selectedEnd={end} hover={hover} onSelect={selectDay} blocked={blocked}/><Calendar month={addMonths(month,1)} selectedStart={start} selectedEnd={end} hover={hover} onSelect={selectDay} blocked={blocked}/></div>
    <div className="guest-steppers">
     {[['Adults',adults,setAdults],['Children',children,setChildren]].map(([label,value,setter])=><div className="guest-stepper" key={label}><div><span className="label">{label}</span><br/><small>{label==='Adults'?'Ages 13 and above':'Ages 0–12'}</small></div><div className="guest-stepper__control"><button onClick={()=>setter(Math.max(label==='Adults'?1:0,value-1))}>−</button><strong>{value}</strong><button onClick={()=>setter(value+1)}>+</button></div></div>)}
    </div>
    {errors.dates&&<p className="form-error">{errors.dates}</p>}
    <div className="booking-actions"><span></span><button className="btn btn--gold" onClick={next}>Your details →</button></div>
   </div>}
   {step===2&&<form className="booking-step" onSubmit={e=>{e.preventDefault();setStep(3)}}><p className="label">Guest information</p><h1>Tell us about you</h1>
    <div className="booking-form">
     <div className="form-group"><label className="form-label" htmlFor="guestName">Full name</label><input className="form-input" id="guestName" value={details.guestName} onChange={e=>setDetails({...details,guestName:e.target.value})} required/></div>
     <div className="form-group"><label className="form-label" htmlFor="email">Email</label><input className="form-input" id="email" type="email" value={details.email} onChange={e=>setDetails({...details,email:e.target.value})} required/></div>
     <div className="form-group"><label className="form-label" htmlFor="phone">Phone</label><input className="form-input" id="phone" value={details.phone} onChange={e=>setDetails({...details,phone:e.target.value})} required/></div>
     <div className="form-group"><label className="form-label" htmlFor="requests">Special requests</label><textarea className="form-textarea" id="requests" rows="4" value={details.specialRequests} onChange={e=>setDetails({...details,specialRequests:e.target.value})}/></div>
    </div>
    {errors.details&&<p className="form-error">{errors.details}</p>}
    <div className="booking-actions"><button type="button" className="btn btn--ghost" onClick={()=>setStep(1)}>← Back</button><button className="btn btn--gold" type="submit">Review →</button></div>
   </form>}
   {step===3&&<div className="booking-step"><p className="label">Final details</p><h1>Review and confirm</h1>
    <div className="booking-summary" style={{position:'static',marginTop:'2rem'}}><div className="booking-summary__row"><span>Guest</span><strong>{details.guestName}</strong></div><div className="booking-summary__row"><span>Email</span><strong>{details.email}</strong></div><div className="booking-summary__row"><span>Phone</span><strong>{details.phone}</strong></div><div className="booking-summary__row"><span>Guests</span><strong>{adults} adult{adults!==1?'s':''}{children?`, ${children} child${children!==1?'ren':''}`:''}</strong></div></div>
    {submitError&&<p className="form-error" role="alert" style={{marginTop:'1rem'}}>{submitError}</p>}
    <div className="booking-actions"><button className="btn btn--ghost" onClick={()=>setStep(2)}>← Back</button><button className="btn btn--gold" onClick={submit} disabled={loading}>{loading?'Confirming…':'Confirm reservation'}</button></div>
   </div>}
  </section>
  <aside className="booking-summary"><img src={room.images[0]} alt={room.name}/><h3>{room.name}</h3><p className="label">{room.category}</p><div className="booking-summary__row"><span>Check-in</span><strong>{start?format(start,'MMM d, yyyy'):'Select date'}</strong></div><div className="booking-summary__row"><span>Check-out</span><strong>{end?format(end,'MMM d, yyyy'):'Select date'}</strong></div><div className="booking-summary__row"><span>Nights</span><strong>{nights||'—'}</strong></div><div className="booking-summary__row booking-summary__total"><span>Total</span><strong>{formatCurrency(total)}</strong></div></aside>
 </div></main>
}
