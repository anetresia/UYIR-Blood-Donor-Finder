import { Blood } from '../../components/common/UI.jsx'
import Overview from '../../components/dashboard/Overview.jsx'
import { useDemo } from '../../hooks/useDemo.js'
import { formatDate, today } from '../../utils/date.js'
export default function DonorDashboard({tab,confirm}) {
  const {state,update,notify,respond} = useDemo()
  const incoming = state.requests.filter(r=>r.status==='Active' || state.responses[r.id])
  const categories = ['Pending','Accepted','Declined']
  const metrics = categories.map(name=>({name,count:incoming.filter(r=>state.responses[r.id]?.status===name).length}))
  if (tab==='History') return <section className="surface"><h2>Sample donation history</h2><p>Community collection day · Colombo · {formatDate(today(-85))}</p><p>Fictional history entry.</p></section>
  if (tab==='Overview') return <>
    <div className="availability-panel surface"><div><h2>Your donor profile</h2><Blood group="A+"/></div><label className="switch-control"><input type="checkbox" role="switch" checked={state.available} onChange={e=>{const available=e.target.checked;update(s=>({...s,available}),'Availability updated.')}}/> Available for demo requests</label></div>
    <Overview metrics={metrics}/>
  </>
  return <><section className="surface"><h2>Incoming blood requests</h2><p>Accept or decline a fictional request. Contact sharing requires your consent.</p>
    {incoming.map(r=>{const response=state.responses[r.id]; return <div className="dashboard-row" key={r.id}><div><strong>{r.hospital}</strong><p>{r.group} · {r.district} · {response?.status||'New'}{r.status!=='Active'?' · '+r.status:''}</p></div>
    {r.status==='Active' && <div className="button-row">{response?.status==='Accepted'?<button className="button outline" onClick={()=>response.consent?respond(r.id,'Accepted',false):confirm('Share fictional contact?','The requester dashboard will show a fictional example address.',()=>respond(r.id,'Accepted',true))}>{response.consent?'Revoke contact sharing':'Share fictional contact'}</button>:response?.status!=='Declined'&&<><button className="button primary" onClick={()=>respond(r.id,'Accepted')}>Accept</button><button className="button outline" onClick={()=>confirm('Decline demo request?','This saves a declined response.',()=>respond(r.id,'Declined'))}>Decline</button></>}</div>}</div>})}
    </section><section className="surface"><h2>Contact requests</h2>{state.contacts.d0 ? <div className="dashboard-row"><p>Fictional directory contact request · {state.contacts.d0}</p>{state.contacts.d0==='Pending'&&<div className="button-row">{['Approve','Decline'].map(action=><button key={action} className="button outline" onClick={()=>confirm(action+' contact request?','This changes the fictional contact request status.',()=>update(s=>notify({...s,contacts:{...s.contacts,d0:action==='Approve'?'Approved':'Declined'}},'requester','Fictional donor contact status updated.'),'Demo contact status updated.'))}>{action}</button>)}</div>}</div>:<p>No contact requests for your demo profile yet.</p>}</section></>
}
