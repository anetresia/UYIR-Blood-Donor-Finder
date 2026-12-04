import { useRef, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { HeartPulse, Menu, X } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { useDemo } from '../hooks/useDemo.js'
import { Modal } from '../components/common/UI.jsx'
import logo from '../assets/logos/uyir-logo.png'
const links = [['/','Home'], ['/donors','Find Donors'], ['/requests','Blood Requests'], ['/about','About'], ['/contact','Contact']]
export function Brand() {return <Link className="brand" to="/" aria-label="UYIR home"><img src={logo} width="40" height="40" alt=""/>UYIR<span>.</span></Link>}
export default function SiteLayout() {
  const [open,setOpen] = useState(false)
  const [resetOpen,setResetOpen] = useState(false)
  const {role,reset} = useDemo()
  const location = useLocation()
  const mainRef = useRef(null)
  const nav = links.map(([path,label])=><NavLink key={path} end={path==='/'} to={path} onClick={()=>setOpen(false)}>{label}</NavLink>)
  const actions = <><Link className="login-link" to={role ? '/dashboard' : '/login'} onClick={()=>setOpen(false)}>{role ? 'Dashboard' : 'Login'}</Link><Link className="button primary" to="/register?role=donor" onClick={()=>setOpen(false)}>Become a Donor</Link></>
  return <>
    <a className="skip" href="#main" onClick={event=>{event.preventDefault();mainRef.current.focus()}}>Skip to content</a>
    <header className="site-header"><div className="wrap navbar-inner"><Brand/><nav aria-label="Main navigation" className="desktop-nav">{nav}</nav><div className="desktop-actions">{actions}</div>
      <button className="icon-button menu-toggle" aria-expanded={open} aria-controls="mobile-menu" aria-label={open?'Close menu':'Open menu'} onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button></div>
      <AnimatePresence>{open && <motion.nav id="mobile-menu" className="mobile-menu wrap" aria-label="Mobile navigation" initial={{height:0,opacity:0}} animate={{height:'auto',opacity:1}} exit={{height:0,opacity:0}}>{nav}{actions}</motion.nav>}</AnimatePresence>
    </header>
    <main id="main" ref={mainRef} tabIndex={-1} key={location.pathname}><Outlet/></main>
    <footer><div className="wrap footer-grid"><div><Brand/><p>Every Drop Matters. Every Life Counts.</p></div><nav aria-label="Footer navigation">{links.slice(1).map(([path,label])=><Link key={path} to={path}>{label}</Link>)}</nav><div><b><HeartPulse size={18}/> Frontend portfolio demo</b><p>Use fictional information only. In a medical emergency, contact your hospital or official emergency services directly.</p><button className="text-button" onClick={()=>setResetOpen(true)}>Reset demo data</button></div></div><div className="wrap footer-bottom">© UYIR · Sri Lanka</div></footer>
    {resetOpen && <Modal title="Reset demo data?" close={()=>setResetOpen(false)}><p>This restores the sample requests, contact preferences and notifications and signs you out.</p><button className="button primary" onClick={()=>{reset();setResetOpen(false)}}>Reset demo data</button></Modal>}
  </>
}
