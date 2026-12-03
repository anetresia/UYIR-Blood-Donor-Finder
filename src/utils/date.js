const timeZone = 'Asia/Colombo'
const dateInputFormat = new Intl.DateTimeFormat('en-CA', { timeZone, year:'numeric', month:'2-digit', day:'2-digit' })
const displayFormat = new Intl.DateTimeFormat('en-LK', { timeZone, dateStyle:'medium' })
export const today = (offset = 0) => dateInputFormat.format(new Date(Date.now() + offset * 86400000))
export const formatDate = value => displayFormat.format(new Date(value + 'T12:00:00+05:30'))
