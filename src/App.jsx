import { lazy, Suspense, useEffect } from 'react'
import { Link, Route, Routes, useLocation } from 'react-router-dom'
import SiteLayout from './layouts/SiteLayout.jsx'
import Home from './pages/Home.jsx'
import DashboardRoute from './routes/DashboardRoute.jsx'
import { PageHeader } from './components/common/UI.jsx'
const Browse = lazy(()=>import('./pages/Browse.jsx'))
const CreateRequest = lazy(()=>import('./pages/CreateRequest.jsx'))
const Auth = lazy(()=>import('./pages/Auth.jsx'))
const About = lazy(()=>import('./pages/About.jsx'))
const Contact = lazy(()=>import('./pages/Contact.jsx'))
function ScrollToPage() {
  const {pathname} = useLocation()
  useEffect(()=>{window.scrollTo(0,0)},[pathname])
  return null
}
export default function App() {
  return <><ScrollToPage/><Suspense fallback={<div className="route-loader" role="status">Loading UYIR…</div>}><Routes><Route element={<SiteLayout/>}>
    <Route index element={<Home/>}/>
    <Route path="donors" element={<Browse key="donors" type="donors"/>}/>
    <Route path="requests" element={<Browse key="requests" type="requests"/>}/>
    <Route path="requests/new" element={<CreateRequest/>}/>
    <Route path="about" element={<About/>}/><Route path="contact" element={<Contact/>}/>
    <Route path="login" element={<Auth key="login"/>}/><Route path="register" element={<Auth key="register" register/>}/>
    <Route path="dashboard" element={<DashboardRoute/>}/>
    <Route path="*" element={<div className="wrap section"><PageHeader label="404" title="This page took a detour.">The UYIR page you’re looking for could not be found.</PageHeader><Link className="button primary" to="/">Back to home</Link></div>}/>
  </Route></Routes></Suspense></>
}
