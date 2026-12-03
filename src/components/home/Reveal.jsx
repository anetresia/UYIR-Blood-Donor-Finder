import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
export default function Reveal({children,className=''}) {
  const ref = useRef(null)
  useEffect(()=>{
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    gsap.registerPlugin(ScrollTrigger)
    const context = gsap.context(()=>{
      gsap.fromTo(ref.current.children,{opacity:0.35,y:24},{opacity:1,y:0,duration:.7,stagger:.07,clearProps:'transform,opacity',scrollTrigger:{trigger:ref.current,start:'top 94%',once:true}})
    },ref)
    return ()=>context.revert()
  },[])
  return <div className={className} ref={ref}>{children}</div>
}
