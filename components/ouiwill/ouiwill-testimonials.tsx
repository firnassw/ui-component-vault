import { useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
interface OuiWillTestimonialsProps { heading?: string; }
const QUOTES=[
 {q:"Their hallmark: authentic storytelling, inspired creativity and guaranteed return.",n:"Chief Strategy Officer",c:"Automotive Client"},
 {q:"A rare talent: translating complex technical concepts into stories audiences deeply connect with.",n:"Global Head of Brand",c:"Motors Client"},
 {q:"I consider myself incredibly fortunate to have connected with such talented creative partners.",n:"Former Head of Brand",c:"Audio Client"},
 {q:"Typically conversion dips after a rebrand. For us it was the exact opposite — every number increased.",n:"Executive Creative Director",c:"Ring Client"},
];
export default function OuiWillTestimonials({heading="What partners say"}:OuiWillTestimonialsProps){
 const [i,setI]=useState(0); const q=QUOTES[i];
 return <section style={{fontFamily:"'Neue Montreal','Helvetica Neue',Arial,sans-serif"}} className="bg-[#ECECEC] px-5 py-20 text-[#060606] sm:px-10 sm:py-28">
  <div className="mx-auto max-w-[1440px]">
   <div className="flex items-center justify-between">
    <p style={{fontFamily:"'PP Neue Montreal Mono',ui-monospace,monospace"}} className="text-[11px] uppercase tracking-[0.2em] text-[#878787]">{heading}</p>
    <p style={{fontFamily:"'PP Neue Montreal Mono',ui-monospace,monospace"}} className="text-[12px] text-[#878787]">0{i+1} / 04</p>
   </div>
   <blockquote style={{fontFamily:"'Riccione Serial',Georgia,serif"}} className="mx-auto mt-16 max-w-[980px] text-center text-[clamp(30px,4.6vw,62px)] font-light leading-[1.14] tracking-[-0.02em]">“{q.q}”</blockquote>
   <p className="mt-10 text-center text-[15px]"><span className="font-medium">{q.n}</span><span className="text-[#878787]"> — {q.c}</span></p>
   <div className="mt-14 flex items-center justify-center gap-3">
    <button aria-label="Previous" onClick={()=>setI((i+QUOTES.length-1)%QUOTES.length)} className="grid h-12 w-12 place-items-center rounded-full border border-[#060606]"><ArrowLeft size={18}/></button>
    {QUOTES.map((x,j)=><button key={x.c} aria-label={x.c} onClick={()=>setI(j)} className={`h-2 rounded-full ${j===i?"w-10 bg-[#060606]":"w-2 bg-[#D9D9D9]"}`}/>)}
    <button aria-label="Next" onClick={()=>setI((i+1)%QUOTES.length)} className="grid h-12 w-12 place-items-center rounded-full border border-[#060606]"><ArrowRight size={18}/></button>
   </div>
  </div>
 </section>;
}
