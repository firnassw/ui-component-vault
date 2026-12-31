import { Heart, PhoneCall } from "lucide-react";
export interface ColdFooterProps { title?: string; body?: string; phone?: string; }
export default function ColdFooter({ title = "A call for help", body = "Seen someone outside in the cold who may need help? Call the cold-night phone.", phone = "01 480 45 53" }: ColdFooterProps) {
  return (
    <footer className="w-full bg-[#471700] text-[#F5F0E3]" style={{ fontFamily: "'TeX Gyre Heros Cn', 'Helvetica Neue', Arial, sans-serif" }}>
      <div className="mx-auto max-w-[1240px] px-[16px] pb-[36px] pt-[72px] md:px-[40px]">
        <h2 className="text-[clamp(52px,10vw,150px)] font-bold uppercase leading-[0.94]">{title}</h2>
        <div className="mt-[36px] flex flex-wrap items-center justify-between gap-[22px] border-t border-[#F5F0E3]/20 pt-[30px]">
          <p className="max-w-[460px] text-[18px] leading-[1.55] text-[#F5F0E3]/85" style={{ fontFamily: "'EMS Felix', Georgia, serif" }}>{body}</p>
          <div className="flex flex-wrap gap-[10px]">
            <a href="tel:+4314804553" className="flex items-center gap-[10px] rounded-full bg-[#E5484D] px-[24px] py-[15px] text-[13px] font-bold uppercase tracking-[0.14em] text-[#FFFFFF] transition hover:bg-[#B8433A]"><PhoneCall size={16} /> {phone}</a>
            <a href="#" className="flex items-center gap-[10px] rounded-full border border-[#F5F0E3]/40 px-[24px] py-[15px] text-[13px] font-bold uppercase tracking-[0.14em] transition hover:bg-[#F5F0E3] hover:text-[#471700]"><Heart size={16} /> Donate / Spenden</a>
          </div>
        </div>
        <div className="mt-[44px] flex flex-wrap items-center justify-between gap-[12px] text-[12px] uppercase tracking-[0.18em] text-[#F5F0E3]/60">
          <span>Privacy · Imprint</span><span>EN — Vienna: {phone}</span><span>DE — Kältetelefon Wien</span>
        </div>
      </div>
    </footer>
  );
}
