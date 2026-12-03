import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, useInView, useReducedMotion } from 'framer-motion'
import { Activity, ArrowUpRight, Droplet, HandHeart, HeartPulse, MapPin, Search, ShieldCheck, Users } from 'lucide-react'
import { donors, districts, groups } from '../data/demo.js'
import { formatDate } from '../utils/date.js'
import { useDemo } from '../hooks/useDemo.js'
import { Blood, Photo } from '../components/common/UI.jsx'
import QuickSearch from '../components/home/QuickSearch.jsx'
import Reveal from '../components/home/Reveal.jsx'
import drop from '../assets/images/hero/hero-blood-drop.png'
import awareness from '../assets/images/awareness/blood-donation-awareness.png'
import community from '../assets/images/donors/donor-community.png'
import help from '../assets/images/awareness/help-save-lives.png'
const faq = [
  ['Is UYIR a real blood donation service?','UYIR is a portfolio demonstration. All donor profiles, hospitals, requests and statistics shown are fictional.'],
  ['How do I find a donor?','Choose a blood group and optionally select a district or availability. Open a fictional donor profile from the results.'],
  ['What happens when I request contact?','The demo records a pending request. The donor dashboard can simulate approval or rejection, and no real information is shared.'],
  ['Can I use UYIR during an emergency?','Contact your hospital or official emergency services directly in a medical emergency.']
]
function Counter({value}) {
  const ref = useRef(null)
  const visible = useInView(ref,{once:true})
  const reduced = useReducedMotion()
  const [count,setCount] = useState(0)
  useEffect(()=>{
    if (!visible || reduced) return
    let frame
    const start = performance.now()
    function step(now) {
      const progress = Math.min((now-start)/680,1)
      setCount(Math.round(value*(1-(1-progress)**3)))
      if (progress<1) frame=requestAnimationFrame(step)
    }
    frame=requestAnimationFrame(step)
    return ()=>cancelAnimationFrame(frame)
  },[value,visible,reduced])
  return <strong ref={ref} aria-label={String(value)}>{reduced?value:count}</strong>
}
export default function Home() {
  const [selected,choose] = useState('')
  const {state} = useDemo()
  const active = state.requests.filter(r=>r.status==='Active')
  const reduced = useReducedMotion()
  function move(event) {
    if (reduced || event.pointerType==='touch') return
    const box = event.currentTarget.getBoundingClientRect()
    event.currentTarget.style.setProperty('--px', (event.clientX-box.left-box.width/2)/22+'px')
    event.currentTarget.style.setProperty('--py', (event.clientY-box.top-box.height/2)/22+'px')
  }
  return <>
    <section className="hero"><div className="wrap hero-grid">
      <motion.div className="hero-copy" initial={reduced?false:{opacity:0,y:18}} animate={{opacity:1,y:0}} transition={{duration:.65}}>
        <div className="eyebrow hero-label"><span/> SRI LANKA’S BLOOD DONOR FINDER</div>
        <h1>A single drop.<br/><em>A second<br className="hero-break"/> chance.</em></h1>
        <p>Find blood donors across Sri Lanka and see how a community can respond when someone needs help.</p>
        <div className="button-row"><Link className="button primary" to="/donors"><Search size={18}/> Find a Donor</Link><Link className="button outline" to="/register?role=donor">Become a Donor</Link></div>
        <div className="hero-note"><ShieldCheck size={17}/> Interactive demo with fictional data</div>
      </motion.div>
      <div className="hero-art" onPointerMove={move} onPointerLeave={e=>{e.currentTarget.style.removeProperty('--px');e.currentTarget.style.removeProperty('--py')}}>
        <div className="orbit orbit-one"/><div className="orbit orbit-two"/><div className="orbit orbit-three"/>
        <svg className="pulse" viewBox="0 0 570 125" aria-hidden="true"><path d="M0 73H155L168 62L179 84L202 29L221 108L238 72H292L306 58L326 87L344 15L364 115L388 73H570"/></svg>
        <div className="drop-motion"><img className="hero-drop" src={drop} alt="Glossy ruby blood drop floating over a pulse line" fetchPriority="high" width="530" height="530"/></div>
        <span className="floating floating-one"><Droplet size={16}/> O+</span><span className="floating floating-two"><Droplet size={16}/> A−</span><span className="floating floating-three"><Droplet size={16}/> AB+</span>
      </div>
    </div></section>
    <section className="finder"><div className="wrap finder-inner"><div className="finder-heading"><div className="eyebrow">FIND A MATCH</div><h2>What blood group<br/>do you need?</h2></div>
      <div className="groups" aria-label="Select a blood group">{groups.map(group=><motion.button whileTap={{scale:.95}} key={group} aria-pressed={selected===group} className={'group-button '+(selected===group?'selected':'')} onClick={()=>choose(selected===group?'':group)}><Droplet size={18}/>{group}</motion.button>)}</div>
      <QuickSearch selected={selected} choose={choose}/>
    </div></section>
    <section className="wrap section"><div className="section-title"><span className="eyebrow">DEMO STATISTICS</span><h2>A community ready to give.</h2></div>
      <Reveal className="stats">{[[Users,donors.length,'Registered donors'],[HandHeart,donors.slice(1).filter(d=>d.available).length+Number(state.available),'Available donors'],[Activity,active.length,'Active blood requests'],[MapPin,districts.length,'Districts in the directory']].map(([Icon,value,label])=><div className="stat" key={label}><Icon size={24}/><Counter value={value}/><span>{label}</span></div>)}</Reveal>
    </section>
    <section className="soft section"><div className="wrap"><div className="section-title"><span className="eyebrow">HOW IT WORKS</span><h2>From search to response.</h2></div><Reveal className="cards-grid">
      {[[Search,'Find a donor','Start with a blood group, then refine by district or availability.'],[Users,'Explore profiles','Open fictional profiles and request contact through the demo.'],[HeartPulse,'Respond to a need','Use the dashboards to see how a fictional request gets answered.']].map(([Icon,title,copy])=><article className="record-card process" key={title}><Icon size={27}/><h3>{title}</h3><p>{copy}</p></article>)}
    </Reveal></div></section>
    <section className="wrap section"><div className="section-title spread align-end"><div><span className="eyebrow">BLOOD REQUESTS</span><h2>Recent demo requests.</h2></div><Link className="button outline" to="/requests">View all requests</Link></div>
      <Reveal className="cards-grid">{active.slice(0,3).map(r=><article className="record-card" key={r.id}><div className="spread"><Blood group={r.group}/><span className="status">{r.urgency}</span></div><h3>{r.hospital}</h3><p>{r.district} · {formatDate(r.date)}</p><Link className="text-link" to={'/requests?q='+encodeURIComponent(r.hospital)}>View request <ArrowUpRight size={16}/></Link></article>)}</Reveal>
    </section>
    <section className="wrap section photo-section"><Reveal className="story-grid"><Photo src={awareness} alt="Illustrative donor talking with a nurse in a clinic"/><div className="story-copy"><span className="eyebrow">BLOOD DONATION AWARENESS</span><h2>Donation starts with a conversation.</h2><p>Talk to an official donation service about the process and ask them any questions you have before visiting.</p><Link className="button outline" to="/about">Learn about UYIR</Link></div></Reveal>
      <Reveal className="story-grid alternate"><div className="story-copy"><span className="eyebrow">OUR COMMUNITY</span><h2>Built around local connections.</h2><p>Explore how a district-based directory could help Sri Lankan communities organize around a shared need.</p></div><Photo src={community} alt="Illustrative Sri Lankan community volunteers together"/></Reveal></section>
    <section className="wrap section faq"><div className="section-title"><span className="eyebrow">COMMON QUESTIONS</span><h2>Frequently asked questions.</h2></div><div>{faq.map(([q,a])=><details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div></section>
    <section className="wrap section"><div className="closing"><div><span className="eyebrow">JOIN THE DEMO</span><h2>Every drop matters.<br/>Every life counts.</h2><Link className="button light" to="/register?role=donor">Become a Donor</Link></div><Photo src={help} alt="Illustrative volunteers walking together"/></div></section>
  </>
}
