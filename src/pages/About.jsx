import { Link } from 'react-router-dom'
import { Photo, PageHeader } from '../components/common/UI.jsx'
import Reveal from '../components/home/Reveal.jsx'
import about from '../assets/images/awareness/about-uyir.png'
import process from '../assets/images/awareness/donation-process.png'
import donation from '../assets/images/hero/hero-blood-donation.png'
export default function About() {
  return <div className="wrap section"><PageHeader label="About UYIR" title="A community built to give.">UYIR explores how local donor discovery and request coordination could work across Sri Lanka.</PageHeader>
    <Reveal className="story-grid"><Photo src={about} alt="Illustrative community organizer and nurse planning a donation drive"/><div className="story-copy"><h2>Our mission and vision.</h2><p>The UYIR concept puts local communities first. Its mission is to make donor discovery easier to navigate. Its vision is a district-based directory where people can explore needs and coordinate an informed response.</p></div></Reveal>
    <Reveal className="story-grid alternate"><div className="story-copy"><h2>How it works.</h2><p>Search fictional donors by group and district, post a demo request, or use a role-based dashboard to accept or decline requests. Donors control availability and can choose whether to share fictional contact details with the requester.</p><Link className="button primary" to="/donors">Browse demo donors</Link></div><Photo src={process} alt="Illustrative nurse talking to a seated donor"/></Reveal>
    <Reveal className="story-grid"><Photo src={donation} alt="Illustrative blood donation clinic in Sri Lanka"/><div className="story-copy"><h2>Privacy and project limits.</h2><p>Use fictional details only. Non-sensitive demo changes stay on this browser. Authentication and contact sharing are simulated. UYIR does not assess donation eligibility or blood compatibility. For urgent medical needs, contact your hospital or official emergency services.</p></div></Reveal>
  </div>
}
