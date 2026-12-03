import { useState } from 'react'
import { motion } from 'framer-motion'
import { CircleCheck } from 'lucide-react'
import { Field, PageHeader } from '../components/common/UI.jsx'
import { useDemo } from '../hooks/useDemo.js'
export default function Contact() {
  const [sent,setSent] = useState(false)
  const {toast} = useDemo()
  return <section className="wrap section narrow"><PageHeader label="Contact" title="Get in touch.">Try the simulated contact form with fictional information. Your message stays in this session and is never sent.</PageHeader>
    {sent?<motion.div className="surface stack" initial={{opacity:0,y:10}} animate={{opacity:1,y:0}} role="status"><CircleCheck/><h2>Demo message submitted.</h2><button className="button outline" onClick={()=>setSent(false)}>Write another message</button></motion.div>:
    <form className="surface form-grid" onSubmit={event=>{event.preventDefault();setSent(true);toast('Contact form simulation complete.')}}>
      <Field label="Fictional name" name="name" required maxLength={70} pattern=".*\S.*"/><Field label="Fictional email" name="email" type="email" placeholder="name@example.test" pattern=".+\.[tT][eE][sS][tT]" required/>
      <div className="full"><Field label="Subject" name="subject" required maxLength={100} pattern=".*\S.*"/></div>
      <label className="field full"><span>Message</span><textarea name="message" className="form-control" rows="5" required maxLength={600} onChange={e=>e.target.setCustomValidity(e.target.value.trim()?'':'Enter a message.')}/></label>
      <div className="full"><button className="button primary">Submit demo message</button></div>
    </form>}
  </section>
}
