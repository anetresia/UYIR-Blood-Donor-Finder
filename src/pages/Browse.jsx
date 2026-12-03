import { useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { Search } from 'lucide-react'
import { motion } from 'framer-motion'
import { Blood, Empty, Field, Modal, PageHeader, Pagination, Select } from '../components/common/UI.jsx'
import DonorCard from '../components/donors/DonorCard.jsx'
import RequestCard from '../components/requests/RequestCard.jsx'
import { districts, donors, groups } from '../data/demo.js'
import { formatDate } from '../utils/date.js'
import { filterRecords } from '../services/demoService.js'
import { useDemo } from '../hooks/useDemo.js'
import emptyDonors from '../assets/images/illustrations/empty-donors.png'
import emptyRequests from '../assets/images/illustrations/empty-requests.png'
export default function Browse({type}) {
  const isDonor = type==='donors'
  const [params,setParams] = useSearchParams()
  const [dialog,setDialog] = useState(null)
  const {state,update,notify,respond,role} = useDemo()
  const records = isDonor ? donors.map(d=>d.id==='d0'?{...d,available:state.available,name:state.names.donor || d.name}:d) : state.requests
  const filters = Object.fromEntries(params)
  const results = filterRecords(records,filters,isDonor?['name','district','city','group']:['hospital','district','group'])
  const page = Math.min(Math.max(1,parseInt(filters.page,10)||1),Math.ceil(results.length/6)||1)
  const cities = [...new Set(donors.filter(d=>!filters.district || d.district===filters.district).map(d=>d.city))].sort()
  function change(key,value) {
    const next = new URLSearchParams(params)
    if (value) next.set(key,value)
    else next.delete(key)
    if (key!=='page') next.delete('page')
    if (key==='district') next.delete('city')
    setParams(next,{replace:true})
  }
  function select(key,label,options,all) { return <Select label={label} options={options} all={all} value={filters[key]||''} onChange={e=>change(key,e.target.value)}/> }
  function open(record,action) {setDialog({record,action})}
  function confirm() {
    const {record} = dialog
    if (isDonor) {
      update(s=>notify({...s,contacts:{...s.contacts,[record.id]:'Pending'}},'donor','A fictional contact request was recorded for '+record.name+'.'),'Demo contact request sent.')
    } else respond(record.id,'Pending')
    setDialog(null)
  }
  const record = dialog?.record
  return <div className="wrap section browse"><div className="spread align-end"><PageHeader label={isDonor?'Donor directory':'Community requests'} title={isDonor?'Find blood donors.':'Explore blood requests.'}>{isDonor?'Search fictional donors by blood group and location.':'Browse fictional hospital requests across Sri Lanka.'}</PageHeader>{!isDonor&&<Link className="button primary" to="/requests/new">Create blood request</Link>}</div>
    <div className="filter-panel"><div className="search-field"><Search size={19}/><Field label="Search" type="search" placeholder={isDonor?'Name, city or district':'Hospital or district'} value={filters.q||''} onChange={e=>change('q',e.target.value)}/></div>
    {select('group','Blood group',groups,'All blood groups')}{select('district','District',districts,'All districts')}
    {isDonor ? <>{select('city','City',cities,'All cities')}{select('availability','Availability',[['available','Available'],['unavailable','Unavailable']],'Any availability')}</> : <>{select('urgency','Urgency',['High','Priority','Standard'],'Any urgency')}{select('status','Status',['Active','Closed','Cancelled'],'All statuses')}</>}
    <button className="text-button" onClick={()=>setParams({})}>Clear filters</button></div>
    <p className="result-count" aria-live="polite">{results.length} {isDonor?'donor':'request'}{results.length===1?'':'s'} found</p>
    {results.length ? <motion.div className="cards-grid" key={params.toString()} initial={{opacity:0}} animate={{opacity:1}}>{results.slice((page-1)*6,page*6).map(r=>isDonor?<DonorCard key={r.id} record={r} details={r=>open(r,'details')} contact={r=>open(r,'contact')}/>:<RequestCard key={r.id} record={r} details={r=>open(r,'details')} respond={r=>open(r,'respond')}/>)}</motion.div> : <Empty image={isDonor?emptyDonors:emptyRequests} title={isDonor?'No donors found':'No requests found'}>Try a different search or clear the filters.</Empty>}
    <Pagination page={page} total={results.length} change={value=>change('page',value)}/>
    {dialog && <Modal close={()=>setDialog(null)} title={dialog.action==='details'?(isDonor?record.name:record.hospital):isDonor?'Request demo contact':'Respond to this request'}>
      <p><Blood group={record.group}/> {isDonor?record.city+', ':''}{record.district}</p>
      {dialog.action==='details' && (isDonor?<p>{record.available?'Available':'Unavailable'} · Fictional donor profile</p>:<><p>{record.units} unit(s) · {formatDate(record.date)} · {record.urgency} · {record.status}</p><p>{record.description}</p></>)}
      {dialog.action!=='details' && <p>This simulation uses fictional records and shares no real contact information.</p>}
      {isDonor && (state.contacts[record.id] ? <p>Contact request status: {state.contacts[record.id]}.</p> : dialog.action==='details'?<button className="button primary" onClick={()=>open(record,'contact')}>Request contact</button>:<button className="button primary" onClick={confirm}>Send demo request</button>)}
      {!isDonor && record.status==='Active' && (dialog.action==='details'?<button className="button primary" onClick={()=>open(record,'respond')}>Respond</button>:state.responses[record.id]?<p>Response status: {state.responses[record.id].status}.</p>:role==='requester'?<p>Sign in with the donor role to respond.</p>:<button className="button primary" onClick={confirm}>Add pending demo response</button>)}
    </Modal>}
  </div>
}
