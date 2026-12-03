import { useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { Eye, EyeOff } from 'lucide-react'
import { Field, PageHeader, Select } from '../components/common/UI.jsx'
import { accounts, demoPassword } from '../data/demo.js'
import { useDemo } from '../hooks/useDemo.js'
import loginArt from '../assets/images/illustrations/login-illustration.png'
import registerArt from '../assets/images/illustrations/registration-illustration.png'
export default function Auth({register=false}) {
  const [params] = useSearchParams()
  const [role,setRole] = useState(params.get('role')==='requester'?'requester':'donor')
  const [visible,show] = useState(false)
  const [error,setError] = useState('')
  const {login,toast} = useDemo()
  const navigate = useNavigate()
  function enter() {
    login(role)
    toast(register?'Demo account created.':'Signed in to the demo.')
    navigate('/dashboard')
  }
  function submit(event) {
    event.preventDefault()
    const {email,password} = Object.fromEntries(new FormData(event.currentTarget))
    if (!email.toLowerCase().endsWith('.test')) {setError('Use a fictional email address ending in .test.');return}
    if (!register && (email.toLowerCase()!==accounts[role].email || password!==demoPassword)) {setError('Use the listed demo credentials or choose demo login.');return}
    enter()
  }
  return <section className="wrap section"><div className="auth-layout"><div className="auth-art"><img src={register?registerArt:loginArt} alt="" width="650" height="650"/><div><strong>Every drop matters.</strong><span>Every life counts.</span></div></div><div className="auth-form">
    <PageHeader label="UYIR workspace" title={register?'Join the demo.':'Welcome back.'}>{register?'Try a fictional donor or requester account.':'Choose a role to explore its dashboard.'}</PageHeader>
    <form onSubmit={submit} className="stack">
      <Select label="Account role" options={[[ 'donor','Donor' ],[ 'requester','Requester' ]]} value={role} onChange={e=>{setRole(e.target.value);setError('')}}/>
      <Field label="Fictional email" type="email" name="email" placeholder={accounts[role].email} autoComplete="off" required/>
      <div className="password-field"><Field label="Demo password" type={visible?'text':'password'} name="password" minLength={8} autoComplete="new-password" required/><button type="button" className="icon-button" aria-label={visible?'Hide password':'Show password'} onClick={()=>show(!visible)}>{visible?<EyeOff size={18}/>:<Eye size={18}/>}</button></div>
      {error&&<p role="alert" className="error">{error}</p>}
      <button className="button primary">{register?'Create demo account':'Log in'}</button>
      {!register&&<><button className="button outline" type="button" onClick={enter}>Demo login</button><p className="small">Demo credentials: {accounts[role].email} / {demoPassword}</p></>}
    </form>
    <p className="auth-alternate">{register?'Already exploring?':'New to UYIR?'} <Link to={(register?'/login':'/register')+'?role='+role}>{register?'Log in':'Register'}</Link></p>
  </div></div></section>
}
