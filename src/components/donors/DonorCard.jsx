import { MapPin } from 'lucide-react'
import { Blood } from '../common/UI.jsx'
export default function DonorCard({record,details,contact}) {
  return <article className="record-card"><div className="spread"><Blood group={record.group}/><span className={'status '+(record.available?'available':'')}>{record.available?'Available':'Unavailable'}</span></div>
    <h3>{record.name}</h3><p><MapPin size={16}/> {record.city}, {record.district}</p>
    <div className="button-row"><button className="button outline" onClick={()=>details(record)}>View profile</button><button className="button primary" onClick={()=>contact(record)}>Request contact</button></div>
  </article>
}
