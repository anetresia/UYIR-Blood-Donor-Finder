import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { useReducedMotion } from 'framer-motion'
export default function Overview({metrics}) {
  const reduced = useReducedMotion()
  return <><div className="metrics">{metrics.map(({name,count})=><div className="surface" key={name}><span>{name}</span><strong>{count}</strong></div>)}</div>
    <div className="surface dashboard-chart"><h2>Demo activity</h2><ResponsiveContainer width="100%" height={230} minWidth={0}><BarChart data={metrics} margin={{left:-20,right:5}}><CartesianGrid vertical={false} stroke="#efe1e4"/><XAxis dataKey="name" tick={{fontSize:11}} interval={0}/><YAxis allowDecimals={false} tick={{fontSize:12}}/><Tooltip/><Bar dataKey="count" name="Count" fill="#8e1238" radius={[7,7,0,0]} isAnimationActive={!reduced}/></BarChart></ResponsiveContainer></div>
  </>
}
