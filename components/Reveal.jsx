'use client';
import {useEffect,useRef} from 'react';
export default function Reveal({children,className=''}){const ref=useRef(null);useEffect(()=>{const io=new IntersectionObserver(([e])=>{if(e.isIntersecting){e.target.classList.add('is-visible');io.disconnect()}},{threshold:.12});if(ref.current)io.observe(ref.current);return()=>io.disconnect()},[]);return <div ref={ref} className={`reveal ${className}`}>{children}</div>}
