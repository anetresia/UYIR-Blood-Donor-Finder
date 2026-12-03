import { useNavigate } from 'react-router-dom'
import { districts, groups } from '../data/demo.js'
import { today } from '../utils/date.js'
import { Field, Select, PageHeader } from '../components/common/UI.jsx'
import { useDemo } from '../hooks/useDemo.js'
export default function CreateRequest() {
  const {update,notify} = useDemo()
  const navigate = useNavigate()
  function submit(event) {
    event.preventDefault()
    const form = Object.fromEntries(new FormData(event.currentTarget))
    const record = {...form,hospital:form.hospital.trim(),description:form.description.trim(),units:Number(form.units),id:crypto.randomUUID(),status:'Active',owned:true}
    update(s=>notify({...s, requests:[record,...s.requests]},'donor','A new demo request was posted for '+record.group+'.'),'Demo blood request created.')
    navigate('/requests')
  }
  return <section className="wrap section narrow"><PageHeader label="Blood requests" title="Create a blood request.">Enter fictional information only. This request appears in the local demo directory.</PageHeader>
    <form className="surface form-grid" onSubmit={submit}>
      <Select label="Blood group" name="group" options={groups} all="Choose a group" required/><Select label="District" name="district" options={districts} all="Choose a district" required/>
      <Field label="Fictional hospital name" name="hospital" required minLength={3} maxLength={80} pattern=".*\S.*"/><Field label="Units required" name="units" type="number" min="1" max="50" required/>
      <Field label="Required date" name="date" type="date" min={today()} required/><Select label="Demo urgency" name="urgency" options={['Standard','Priority','High']} required/>
      <label className="field full"><span>Additional description</span><textarea name="description" className="form-control" rows="4" maxLength={600} placeholder="Use fictional details only"/></label>
      <div className="full"><button className="button primary">Create demo request</button></div>
    </form>
  </section>
}
