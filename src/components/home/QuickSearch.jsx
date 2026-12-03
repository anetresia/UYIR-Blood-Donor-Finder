import { useNavigate } from 'react-router-dom'
import { Search } from 'lucide-react'
import { districts, groups } from '../../data/demo.js'
import { Select } from '../common/UI.jsx'
export default function QuickSearch({selected,choose}) {
  const navigate = useNavigate()
  function search(event) {
    event.preventDefault()
    const params = new URLSearchParams()
    for (const [key,value] of new FormData(event.currentTarget)) if (value) params.set(key,value)
    navigate('/donors?'+params)
  }
  return <form className="quick-form" onSubmit={search}>
    <Select label="Blood group" name="group" options={groups} all="Any blood group" value={selected} onChange={e=>choose(e.target.value)}/>
    <Select label="District" name="district" options={districts} all="All districts"/>
    <Select label="Availability" name="availability" options={[[ 'available','Available' ],[ 'unavailable','Unavailable' ]]} all="Any availability"/>
    <button className="button primary"><Search size={17}/> Find donors</button>
  </form>
}
