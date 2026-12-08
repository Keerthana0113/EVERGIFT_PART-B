import React from 'react';
import {useEffect,useState} from 'react';
import {Link,useNavigate,useParams} from 'react-router-dom';
import {Search,Heart,ArrowRight,Gift} from 'lucide-react';
import api from '../api';
import Countdown from '../components/Countdown';

export default function Guest(){
 const {slug}=useParams();
 const [brideName,setBrideName]=useState('');
 const [groomName,setGroomName]=useState('');
 const [couple,setCouple]=useState(null);
 const [error,setError]=useState('');
 const [busy,setBusy]=useState(false);
 const nav=useNavigate();
 const search=async e=>{
  e.preventDefault();setError('');setCouple(null);setBusy(true);
  try{
   const {data}=await api.get('/gifts/search',{params:{brideName,groomName}});
   setCouple(data);
   nav(`/guest/${data.slug}`);
  }catch(e){setError(e.response?.data?.message||'We could not find this wedding. Please enter the correct bride and groom names.');}
  finally{setBusy(false);}
 };
 if(slug)return <Registry slug={slug}/>;
 return <section className="guest-search">
  <div className="auth-flower">✿</div><div className="eyebrow">A CELEBRATION OF LOVE</div>
  <h1>Find their <em>forever.</em></h1>
  <p>Enter both names exactly as they were registered to discover the couple's wedding gift registry.</p>
  <form className="search-form couple-search-form" onSubmit={search}>
   <label className="field"><span>Bride's name</span><input required value={brideName} onChange={e=>setBrideName(e.target.value)} placeholder="Enter bride's full name"/></label>
   <label className="field"><span>Groom's name</span><input required value={groomName} onChange={e=>setGroomName(e.target.value)} placeholder="Enter groom's full name"/></label>
   <button disabled={busy} className="btn btn-primary"><Search size={16}/>{busy?'Finding wedding...':'Find registry'}</button>
  </form>
  {error&&<p className="form-error guest-search-error" role="alert">{error}</p>}
  <div className="guest-footnote"><Gift size={15}/> Every little contribution is a big gesture of love.</div>
 </section>;
}

function Registry({slug}){
 const [data,setData]=useState(null),[error,setError]=useState('');
 useEffect(()=>{let active=true;api.get('/gifts/registry/'+slug).then(r=>{if(active)setData(r.data)}).catch(e=>{if(active)setError(e.response?.data?.message||'Registry not found.')});return()=>{active=false}},[slug]);
 if(error)return <div className="page-wrap"><h2>{error}</h2><Link to="/guest">Search again</Link></div>;
 if(!data)return <div className="loading">Opening their registry...</div>;
 const {couple,gifts}=data;
 return <div className="registry-page"><section className="registry-hero"><div className="eyebrow">WITH LOVE, FROM THE COUPLE</div><div className="registry-flower">✿</div><h1>{couple.brideName} <em>&</em> {couple.groomName}</h1><p>We are so happy to celebrate this special chapter with you. Your presence is the greatest gift. If you wish, here are a few things we would love to make part of our new home.</p>{couple.venue&&<span className="venue-line">{couple.venue}</span>}<Countdown date={couple.weddingDate}/><Link className="registry-search-again" to="/guest">Looking for another couple? Search again</Link></section><section className="registry-gifts"><div className="section-heading"><div className="eyebrow">A FEW THINGS WE LOVE</div><h2>Our gift <em>wishlist.</em></h2><p>Choose a gift to give in full, or contribute any amount towards it.</p></div>{gifts.length?<div className="gift-grid">{gifts.map(g=><article className="gift-card" key={g._id}><div className="gift-image"><img src={g.image||'https://images.unsplash.com/photo-1513201099705-a9746e1e201f?w=700'} onError={e=>e.currentTarget.src='https://images.unsplash.com/photo-1513201099705-a9746e1e201f?w=700'}/>{g.status!=='open'&&<span className="gift-status">{g.status==='reserved'?'Gift reserved':'Fully funded'}</span>}</div><div className="gift-card-body"><small>{g.category}</small><h3>{g.name}</h3><p>{g.description||'A thoughtful addition to our new beginning.'}</p><div className="gift-price">₹{g.price.toLocaleString('en-IN')}</div><div className="progress"><i style={{width:`${Math.min(100,g.contributed/g.price*100)}%`}}/></div><div className="progress-label"><span>₹{g.contributed.toLocaleString('en-IN')} gifted</span><span>{Math.round(g.contributed/g.price*100)}%</span></div>{g.status==='open'?<Link className="btn btn-primary gift-action" to={`/gift/${g._id}`} state={{gift:g,couple}}>Gift this <ArrowRight size={15}/></Link>:<div className="gift-closed">Thank you for the love <Heart size={14}/></div>}</div></article>)}</div>:<div className="empty-state"><span>✿</span><b>The wishlist is taking shape</b><p>Please check back soon for their gift ideas.</p></div>}</section><p className="registry-thanks">Thank you for being part of our story. <Heart size={14}/></p></div>;
}
