import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
export interface AndreasWritingProps { title?: string; body?: string; }
const POSTS=[
 ["Sensibility is the craft","An agent can set the type and build the screen. Knowing why a list feels stuck is the craft."],
 ["What is a harness, for designers?","The program around a model gives it tools, runs them, and hands back what happened."],
 ["Product designer or design engineer?","Deciding in the code, where real data gets a vote before anyone draws a card."],
 ["You can't ask for what you don't know","Ask for a menu and you get everyone's menu. Craft vocabulary gets you yours."],
 ["Taste is a muscle","Telling which version is good is trained by looking, remaking, and posting."]];
export default function AndreasWriting({ title="Writing", body="Taste notes on design engineering and working with agents." }: AndreasWritingProps) {
  const [active,setActive]=useState(0);
  return (
    <section className="w-full bg-[#F8F8F8] px-[16px] py-[72px] text-[#000000] md:px-[40px] md:py-[96px]" style={{fontFamily:"'Geist Variable','Inter Variable',Inter,system-ui,sans-serif"}}>
      <div className="mx-auto max-w-[1280px]">
        <div className="flex items-end justify-between gap-[16px]"><h2 className="text-[clamp(36px,5vw,64px)] font-medium tracking-[-0.03em]">{title}</h2><p className="max-w-[300px] pb-[10px] text-right text-[13px] text-[#646464]">{body}</p></div>
        <div className="mt-[40px] overflow-hidden rounded-[24px] bg-[#FFFFFF]">
          {POSTS.map(([head,text],i)=>(
            <a key={head} href="#writing" onMouseEnter={()=>setActive(i)} className={"grid gap-[8px] px-[22px] py-[22px] transition md:grid-cols-[1fr_1.2fr_32px] md:items-center md:gap-[24px] md:px-[32px] "+(i>0?"border-t border-[#EFEFEF] ":"")+(active===i?"bg-[#FFFFFF]":"bg-[#FFFFFF] opacity-70 hover:opacity-100")}>
              <span className="text-[18px] font-medium tracking-[-0.02em] md:text-[20px]">{head}</span>
              <span className="text-[14px] leading-[1.55] text-[#646464]">{text}</span>
              <span className={"hidden h-[32px] w-[32px] items-center justify-center rounded-full md:flex "+(active===i?"bg-[#000000] text-[#FFFFFF]":"bg-[#EFEFEF] text-[#424242]")}><ArrowUpRight size={15}/></span>
            </a>))}
        </div>
      </div>
    </section>
  );
}
