'use client';
import Link from 'next/link';
import {Menu, X, Sparkles} from 'lucide-react';
import {useState} from 'react';
export default function Header(){const [open,setOpen]=useState(false);return <header className="site-header"><div className="nav-shell"><Link href="/" className="logo" onClick={()=>setOpen(false)}><span className="logo-mark"><Sparkles size={15}/></span>Aadhi <em>Luminous</em></Link><nav className={open?'nav-links open':'nav-links'}><Link href="/" onClick={()=>setOpen(false)}>Home</Link><Link href="/shop" onClick={()=>setOpen(false)}>Shop</Link><Link href="/about" onClick={()=>setOpen(false)}>About</Link><a className="nav-order" href="https://wa.me/94717757345?text=Hi%20Aadhi%20Luminous%20Gifts!%20I'd%20like%20to%20place%20an%20order." target="_blank">Order on WhatsApp</a></nav><button className="menu-btn" onClick={()=>setOpen(!open)} aria-label="Toggle menu">{open?<X/>:<Menu/>}</button></div></header>}
