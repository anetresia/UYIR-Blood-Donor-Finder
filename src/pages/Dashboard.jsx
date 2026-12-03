import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Bell, ClipboardList, History, LayoutGrid, LogOut, Settings } from 'lucide-react'
import { Field, Modal, PageHeader } from '../components/common/UI.jsx'
import DonorDashboard from '../dashboards/donor/DonorDashboard.jsx'
import RequesterDashboard from '../dashboards/requester/RequesterDashboard.jsx'
import { useDemo } from '../hooks/useDemo.js'
export default function Dashboard() {
  const [tab,setTab] = useState('Overview')
  const [dialog,setDialog] = useState(null)
  const {state,role,account,update,logout} = useDemo()
  const navigate = useNavigate()
  const notifications = state.notifications.filter(n=>n.role===role)
  const tabs = [[LayoutGrid,'Overview'],[ClipboardList,'Requests'],...(role==='donor'?[[History,'History']]:[]),[Bell,'Notifications'],[Settings,'Settings']]
  const confirm=(title,text,action)=>setDialog({title,text,action})
  return <div className="wrap section workspace"><aside className="dashboard-sidebar" aria-label="Dashboard navigation"><div className="eyebrow">{role} workspace</div>{tabs.map(([Icon,label])=><button key={label} aria-current={tab===label?'page':undefined} onClick={()=>setTab(label)}><Icon size={18}/>{label}{label==='Notifications'&&notifications.some(n=>!n.read)&&<span className="unread" aria-label="Unread notifications"/>}</button>)}<button onClick={()=>{logout();navigate('/')}}><LogOut size={18}/> Log out</button></aside>
    <div className="dashboard-content"><PageHeader label={tab} title={tab==='Overview'?'Welcome, '+account.name.split(' ')[0]+'.':tab}>You’re viewing the {role} dashboard for the UYIR demo.</PageHeader>
      {tab==='Notifications'?<section className="surface"><h2>Notification center</h2>{notifications.map(n=><div className="dashboard-row" key={n.id}><span>{n.text}{n.read?' · Read':''}</span>{!n.read&&<button className="button outline" onClick={()=>update(s=>({...s,notifications:s.notifications.map(item=>item.id===n.id?{...item,read:true}:item)}),'Notification marked as read.')}>Mark as read</button>}</div>)}</section>
      :tab==='Settings'?<form className="surface stack" onSubmit={event=>{event.preventDefault();const name=new FormData(event.currentTarget).get('name').trim();update(s=>({...s,names:{...s.names,[role]:name}}),'Fictional profile updated.')}}><h2>Demo profile settings</h2><p>Use a fictional display name. The account email is {account.email}.</p><Field label="Fictional display name" name="name" defaultValue={account.name} required maxLength={55} pattern=".*\S.*"/><div><button className="button primary">Save demo profile</button></div></form>
      :role==='donor'?<DonorDashboard tab={tab} confirm={confirm}/>:<RequesterDashboard tab={tab} confirm={confirm}/>}
    </div>
    {dialog&&<Modal title={dialog.title} close={()=>setDialog(null)}><p>{dialog.text}</p><button className="button primary" onClick={()=>{dialog.action();setDialog(null)}}>Confirm</button></Modal>}
  </div>
}
