import React,{useEffect}from'react';import'./SitePages.css';
const items=[
 {title:'The Spa',copy:'Facials, Himalayan botanicals and restorative treatments inspired by the mountain air.',img:'https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=1200&q=85'},
 {title:'Grand Dining',copy:'Seasonal Nepali ingredients, thoughtful technique and a cellar curated for the exceptional.',img:'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1200&q=85'},
 {title:'The Rooftop',copy:'A pool above the city, afternoon aperitifs and evenings beneath the first stars.',img:'https://images.unsplash.com/photo-1575429198097-0414ec08e8cd?w=1200&q=85'},
 {title:'Private Concierge',copy:'Bespoke journeys, rare tables and the quiet details that make a stay entirely your own.',img:'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1200&q=85'}];
export default function Experiences(){useEffect(()=>{document.title='Experiences | Himalayan Grand Hotel Kathmandu'},[]);return<>
 <header className="inner-hero" style={{'--hero-image':'url(https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=1600&q=85)'}}><div className="container"><p className="label">Beyond the room</p><h1>Experiences, exquisitely considered.</h1></div></header>
 <main className="experience-grid">{items.map(x=><article className="experience-card" key={x.title}><img src={x.img} alt={x.title} loading="lazy"/><div className="experience-card__copy"><p className="label">{x.title}</p><h2>{x.copy}</h2></div></article>)}</main></>}
