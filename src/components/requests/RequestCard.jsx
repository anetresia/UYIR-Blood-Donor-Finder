import { CalendarDays, MapPin } from 'lucide-react'
import { Blood } from '../common/UI.jsx'
import { formatDate } from '../../utils/date.js'
export default function RequestCard({record, details, respond}) {
  return <article className="record-card"><div className="spread"><Blood group={record.group}/><span className={'status '+(record.urgency==='High' && record.status==='Active'?'urgent':'')}>{record.status==='Active'?record.urgency:record.status}</span></div>
    <h3>{record.hospital}</h3><p><MapPin size={16}/> {record.district}</p><p><CalendarDays size={16}/> {formatDate(record.date)} · {record.units} {record.units===1?'unit':'units'}</p><p>Status: {record.status}</p>
    <div className="button-row"><button className="button outline" onClick={()=>details(record)}>View details</button>{record.status==='Active' && <button className="button primary" onClick={()=>respond(record)}>Respond</button>}</div>
  </article>
}
