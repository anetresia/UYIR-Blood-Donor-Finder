import {initialState} from '../data/demo.js'
const key = 'uyir-demo-v1'
export const loadDemo = () => {
  try { return JSON.parse(localStorage.getItem(key)) ?? initialState() }
  catch { return initialState() }
}
export function saveDemo(state) {
  try { localStorage.setItem(key, JSON.stringify(state)) } catch { /* The demo can continue in memory. */ }
}
export const resetDemo = initialState
export function filterRecords(records, filters, searchable) {
  const query = (filters.q || '').trim().toLowerCase()
  return records.filter(record => searchable.some(field => String(record[field]).toLowerCase().includes(query))
    && ['group','district','city','urgency','status'].every(field => !filters[field] || record[field] === filters[field])
    && (!filters.availability || record.available === (filters.availability === 'available')))
}
