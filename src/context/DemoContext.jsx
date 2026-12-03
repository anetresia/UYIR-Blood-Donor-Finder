import { createContext, useEffect, useState } from 'react'
import { accounts } from '../data/demo.js'
import { loadDemo, resetDemo, saveDemo } from '../services/demoService.js'
export const DemoContext = createContext(null)
export default function DemoProvider({children}) {
  const [state, setState] = useState(loadDemo)
  const [role, setRole] = useState(null)
  const [message, setMessage] = useState(null)
  function toast(text) { setMessage({text}) }
  useEffect(() => { saveDemo(state) }, [state])
  useEffect(() => {
    if (!message) return
    const timer = setTimeout(() => setMessage(null), 4300)
    return () => clearTimeout(timer)
  }, [message])
  function update(fn, text) {
    setState(fn)
    if (text) toast(text)
  }
  function notify(state, role, text) {
    return {...state, notifications: [{id:crypto.randomUUID(), role, text, read:false}, ...state.notifications]}
  }
  function respond(id, status, consent = false) {
    update(s => notify({...s, responses:{...s.responses, [id]:{status,consent}}}, status === 'Pending' ? 'donor' : 'requester', 'A demo blood request response was updated.'), 'Demo response saved.')
  }
  return <DemoContext.Provider value={{state,update,notify,respond,toast,role,
    account:role ? {...accounts[role], name:state.names[role] || accounts[role].name} : null,
    login:setRole, logout:()=>{setRole(null);toast('Signed out of the demo.')},
    reset:()=>{setState(resetDemo());setRole(null);toast('Demo data reset.')}
  }}>{children}<div className="toast-area" aria-live="polite">{message && <div className="app-toast" key={message.text}>{message.text}<button aria-label="Dismiss notification" onClick={()=>setMessage(null)}>×</button></div>}</div></DemoContext.Provider>
}
