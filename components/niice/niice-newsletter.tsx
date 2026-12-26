import { useState } from "react";
import { ArrowRight, Check } from "lucide-react";
interface NiiceNewsletterProps { heading?: string; placeholder?: string; }
export default function NiiceNewsletter({heading="Stay in motion, sign up for the newsletter",placeholder="Email address"}:NiiceNewsletterProps){
 const [done,setDone]=useState(false); const [email,setEmail]=useState("");
 return <section style={{fontFamily:"'Suisse Intl','Helvetica Neue',Arial,sans-serif"}} className="bg-[#FCF9F5] px-5 py-20 text-[#353027] sm:px-10">
  <div className="mx-auto grid max-w-[1440px] gap-10 md:grid-cols-12">
   <h2 className="max-w-[620px] text-[clamp(30px,4vw,52px)] font-medium leading-[1.08] tracking-[-0.03em] md:col-span-6">{heading}</h2>
   <form className="md:col-span-6" onSubmit={e=>{e.preventDefault(); if(email) setDone(true);}}>
    <label style={{fontFamily:"'Suisse Intl Mono',ui-monospace,monospace"}} className="text-[11px] uppercase tracking-[0.18em] text-[#6C665B]">[ Newsletter ]</label>
    <div className="mt-4 flex border-b-2 border-[#353027]">
     <input value={email} onChange={e=>setEmail(e.target.value)} type="email" placeholder={placeholder} className="w-full bg-transparent py-4 text-[20px] outline-none placeholder:text-[#989084]"/>
     <button className="flex items-center gap-2 whitespace-nowrap text-[16px] font-medium">{done?<><Check size={18} className="text-[#3E4433]"/> Subscribed</>:<>Subscribe <ArrowRight size={18}/></>}</button>
    </div>
    <p className="mt-4 text-[14px] leading-[1.5] text-[#6C665B]">I would like to receive the newsletter and agree to the privacy statement.</p>
   </form>
  </div>
 </section>;
}
