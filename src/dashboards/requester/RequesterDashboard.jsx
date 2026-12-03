import { Link } from 'react-router-dom'
import { Blood } from '../../components/common/UI.jsx'
import Overview from '../../components/dashboard/Overview.jsx'
import { useDemo } from '../../hooks/useDemo.js'
export default function RequesterDashboard({tab,confirm}) {
  const {state,update,notify} = useDemo()
  const requests = state.requests.filter(r=>r.owned)
  const metrics = [
    {name:'Active',count:requests.filter(r=>r.status==='Active').length},
    {name:'Pending',count:requests.filter(r=>state.responses[r.id]?.status==='Pending').length},
    {name:'Accepted',count:requests.filter(r=>state.responses[r.id]?.status==='Accepted').length},
    {name:'Closed',count:requests.filter(r=>r.status==='Closed').length}
  ]
  function change(id,action) {
    confirm(action+' this demo request?','This updates the request status shown in the demo directory.',()=>{
      update(s=>notify({...s,requests:s.requests.map(r=>r.id===id?{...r,status:action==='Close'?'Closed':'Cancelled'}:r)},'donor','A demo blood request was '+(action==='Close'?'closed.':'cancelled.')),'Demo request updated.')
    })
  }
  if (tab==='Overview') return <><div><Link className="button primary" to="/requests/new">Create blood request</Link></div><Overview metrics={metrics}/></>
  return <section className="surface"><div className="spread"><h2>Your demo requests</h2><Link className="button primary" to="/requests/new">Create blood request</Link></div><p>Contact sharing is a simulation. Fictional details appear after donor consent.</p>
    {requests.map(r=>{const response=state.responses[r.id];return <div className="dashboard-row" key={r.id}><div><Blood group={r.group}/> <strong>{r.hospital}</strong><p>{r.status} · {response?.status || 'No'} donor response</p>{response?.status==='Accepted'&&response.consent&&<p>Fictional contact: donor@example.test</p>}</div>
    {r.status==='Active'&&<div className="button-row"><button className="button outline" onClick={()=>change(r.id,'Cancel')}>Cancel request</button><button className="button primary" onClick={()=>change(r.id,'Close')}>Close request</button></div>}</div>})}
    {state.contacts.d0==='Approved'&&<p>Approved fictional directory contact: donor@example.test</p>}
  </section>
}
