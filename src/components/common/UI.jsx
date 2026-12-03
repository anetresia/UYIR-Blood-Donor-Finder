import { useEffect, useId, useRef } from 'react'
import { Droplet, ChevronLeft, ChevronRight, X } from 'lucide-react'
export function Blood({group}) { return <span className="blood"><Droplet size={16} aria-hidden="true"/>{group}</span> }
export function Select({label, options, all, ...props}) {
  const labelId = useId()
  return <label className="field"><span id={labelId}>{label}</span><select className="form-select" aria-labelledby={labelId} {...props}>{all && <option value="">{all}</option>}{options.map(option => {
    const [value,text] = Array.isArray(option) ? option : [option,option]
    return <option key={value} value={value}>{text}</option>
  })}</select></label>
}
export function Field({label, ...props}) {
  return <label className="field"><span>{label}</span><input className="form-control" {...props}/></label>
}
export function PageHeader({label,title,children}) {
  return <header className="page-heading"><span className="eyebrow">{label}</span><h1>{title}</h1><p>{children}</p></header>
}
export function Modal({title, close, children}) {
  const ref = useRef(null)
  useEffect(() => {
    const dialog = ref.current
    dialog.showModal()
    return () => dialog.close()
  }, [])
  return <dialog ref={ref} className="dialog" aria-labelledby="modal-title" onCancel={event=>{event.preventDefault();close()}} onClick={event=>{if(event.target===ref.current) close()}}>
    <div className="dialog-inner"><div className="dialog-head"><h2 id="modal-title">{title}</h2><button className="icon-button" autoFocus aria-label="Close dialog" onClick={close}><X size={21}/></button></div>{children}</div>
  </dialog>
}
export function Pagination({page,total,change,size=6}) {
  const pages = Math.ceil(total/size)
  return pages > 1 && <nav className="pagination-bar" aria-label="Results pages">
    <button className="icon-button" aria-label="Previous page" disabled={page===1} onClick={()=>change(page-1)}><ChevronLeft/></button>
    <span>Page {page} of {pages}</span>
    <button className="icon-button" aria-label="Next page" disabled={page===pages} onClick={()=>change(page+1)}><ChevronRight/></button>
  </nav>
}
export function Empty({image,title,children}) {
  return <div className="empty"><img src={image} alt="" width="160" height="120" loading="lazy"/><h2>{title}</h2><p>{children}</p></div>
}
export function Photo({src,alt,...props}) { return <img src={src} alt={alt} loading="lazy" decoding="async" {...props}/> }
