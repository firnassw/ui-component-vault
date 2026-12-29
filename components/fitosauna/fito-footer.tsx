import { useState } from "react";
import { ArrowRight, ArrowUp, AtSign, Check, Globe, Play } from "lucide-react";

export interface FitoFooterProps {
  brand?: string;
  signupHeadline?: string;
  year?: number;
}

const COLUMNS: { title: string; links: string[] }[] = [
  { title: "Company", links: ["About", "Guide", "FAQ", "Blog", "Contact"] },
  { title: "Products", links: ["Saunas", "Steam generators", "Essential oils", "Accessories"] },
  { title: "Contact", links: ["Get a consultation", "WhatsApp", "Email us", "Showroom visits"] },
];

export default function FitoFooter({ brand = "FITOSAUNA", signupHeadline = "Sign up for emails", year = 2026 }: FitoFooterProps) {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);
  const [error, setError] = useState(false);

  const submit = () => {
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError(true);
      return;
    }
    setError(false);
    setDone(true);
  };

  return (
    <footer className="w-full overflow-hidden bg-[#161310] text-[#FCF6EC]" style={{ fontFamily: "Archivo, Helvetica, Arial, sans-serif" }}>
      <div className="mx-auto max-w-[1440px] px-[20px] pt-[80px] md:px-[40px] md:pt-[112px]">
        <div className="grid gap-[56px] pb-[72px] lg:grid-cols-[460px_1fr]">
          <div>
            <h2 className="text-[clamp(30px,3.6vw,48px)] font-light leading-[1.1] tracking-[-0.02em]">{signupHeadline}</h2>
            <p className="mt-[16px] max-w-[400px] text-[15px] leading-[1.7] text-[#FCF6EC]/60">
              Ritual ideas, care tips and occasional offers for a calmer home. No noise — only steam.
            </p>
            {done ? (
              <p className="mt-[32px] flex items-center gap-[12px] border border-[#B98A63]/60 bg-[#27221A] px-[20px] py-[16px] text-[15px]">
                <span className="flex h-[28px] w-[28px] items-center justify-center rounded-full bg-[#B98A63] text-[#161310]"><Check size={15} strokeWidth={2.5} /></span>
                Thank you — please check your inbox to confirm.
              </p>
            ) : (
              <div className="mt-[32px]">
                <div className={`flex items-center border-b pb-[6px] transition ${error ? "border-[#D7AF96]" : "border-[#FCF6EC]/35 focus-within:border-[#FCF6EC]"}`}>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => { setEmail(e.target.value); setError(false); }}
                    onKeyDown={(e) => { if (e.key === "Enter") submit(); }}
                    placeholder="Your email address"
                    aria-label="Email address"
                    className="w-full bg-transparent py-[12px] text-[16px] text-[#FCF6EC] outline-none placeholder:text-[#736A61]"
                  />
                  <button type="button" onClick={submit} aria-label="Sign up" className="flex h-[46px] w-[46px] shrink-0 items-center justify-center rounded-full border border-[#FCF6EC]/40 transition hover:bg-[#FCF6EC] hover:text-[#161310]">
                    <ArrowRight size={18} strokeWidth={1.5} />
                  </button>
                </div>
                <p className={`mt-[10px] text-[13px] ${error ? "text-[#D7AF96]" : "text-[#736A61]"}`}>
                  {error ? "Please enter a valid email address." : "One email now and then. Unsubscribe anytime."}
                </p>
              </div>
            )}
            <div className="mt-[36px] flex gap-[12px]">
              {[
                { label: "Instagram", icon: AtSign },
                { label: "Facebook", icon: Globe },
                { label: "YouTube", icon: Play },
              ].map(({ label, icon: Icon }) => (
                <a key={label} href="#" aria-label={label} className="flex h-[44px] w-[44px] items-center justify-center rounded-full border border-[#FCF6EC]/25 transition hover:border-[#D7AF96] hover:text-[#D7AF96]">
                  <Icon size={18} strokeWidth={1.5} />
                </a>
              ))}
            </div>
          </div>

          <nav className="grid grid-cols-2 gap-[40px] sm:grid-cols-3" aria-label="Footer">
            {COLUMNS.map((col) => (
              <div key={col.title}>
                <h3 className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#736A61]" style={{ fontFamily: "'Archivo Narrow', Archivo, Helvetica, Arial, sans-serif" }}>{col.title}</h3>
                <ul className="mt-[22px] space-y-[14px]">
                  {col.links.map((link) => (
                    <li key={link}>
                      <a href="#" className="text-[15px] text-[#FCF6EC]/80 transition hover:text-[#D7AF96]">{link}</a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div className="border-t border-[#FCF6EC]/15 pt-[36px]">
          <p aria-hidden className="select-none text-center text-[clamp(52px,11.5vw,168px)] font-medium leading-[0.95] tracking-[0.14em] text-[#FCF6EC]" style={{ fontFamily: "'Archivo Narrow', Archivo, Helvetica, Arial, sans-serif" }}>
            {brand}
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-[16px] border-t border-[#FCF6EC]/15 py-[24px] text-[12px] uppercase tracking-[0.16em] text-[#736A61]">
          <p>© {year} {brand} · Handcrafted in Latvia</p>
          <div className="flex items-center gap-[24px]">
            <a href="#" className="transition hover:text-[#FCF6EC]">Privacy</a>
            <a href="#" className="transition hover:text-[#FCF6EC]">Terms</a>
            <button type="button" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className="flex items-center gap-[8px] text-[#FCF6EC]/80 transition hover:text-[#D7AF96]">
              Back to top <ArrowUp size={14} strokeWidth={1.5} />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
