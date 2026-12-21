import React from'react';
import{Link}from'react-router-dom';
import'./SitePages.css';
export default function NotFound(){return<main className="notfound"><div><p className="label">Himalayan Grand Hotel Kathmandu</p><h1>404</h1><p style={{margin:'1.5rem 0'}}>This address could not be found.</p><Link className="btn btn--ghost" to="/">Return home</Link></div></main>}
