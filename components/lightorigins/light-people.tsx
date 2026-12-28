import { useState } from "react";
import { ArrowUpRight } from "lucide-react";

interface LightPeopleProps { title?: string; body?: string; }

const PEOPLE = [
  { initials: "RF", role: "Founder — Research", note: "Frontier model research, now pointed at the physical world.", bg: "#DED4E6" },
  { initials: "SY", role: "Founder — Systems", note: "Robotics platforms that survive contact with real homes.", bg: "#B8A5B8" },
  { initials: "AK", role: "Head of Data", note: "Human behaviour data, collected with consent and care.", bg: "#E6DFE4" },
  { initials: "JM", role: "Head of Design", note: "Forms people trust enough to live beside.", bg: "#DED4E6" },
];

export default function LightPeople({
  title = "The People Building for People.",
  body = "Researchers, engineers and designers from frontier AI labs and robotics teams — one shared conviction: intelligence belongs in the world, with people, not apart from them.",
}: LightPeopleProps) {
  const [active, setActive] = useState(0);
  return (
    <section style={{ fontFamily: "'Geist','Helvetica Neue',Arial,sans-serif" }} className="bg-[#E6DFE4] px-4 py-20 text-[#101214] md:px-6 md:py-28">
      <div className="mx-auto max-w-[1440px]">
        <p style={{ fontFamily: "'Geist Mono',ui-monospace,monospace" }} className="text-[11px] uppercase tracking-[0.16em] text-[#596375]">
          <span className="mr-2 inline-block h-2 w-2 rounded-full bg-[#F13426]" />05 / People
        </p>
        <div className="mt-8 grid gap-8 lg:grid-cols-12">
          <h2 className="max-w-[760px] text-[clamp(40px,6.5vw,96px)] font-medium leading-[0.98] tracking-[-0.03em] lg:col-span-8">{title}</h2>
          <p className="max-w-[440px] self-end text-[18px] leading-[1.45] text-[#596375] lg:col-span-4">{body}</p>
        </div>
        <div className="mt-12 grid gap-px overflow-hidden rounded-3xl border border-[#C9C3C8] bg-[#C9C3C8] sm:grid-cols-2 lg:grid-cols-4">
          {PEOPLE.map((person, i) => (
            <button
              key={person.role}
              onMouseEnter={() => setActive(i)}
              onClick={() => setActive(i)}
              className="bg-[#E3E2E0] p-6 text-left transition hover:bg-[#DED4E6]"
            >
              <span
                className="relative grid h-20 w-20 place-items-center rounded-full text-[22px] font-medium tracking-[-0.02em]"
                style={{ background: person.bg }}
              >
                {person.initials}
                {active === i && <span className="absolute -right-1 -top-1 h-4 w-4 rounded-full border-2 border-[#E3E2E0] bg-[#F13426]" />}
              </span>
              <span className="mt-16 block text-[20px] font-medium tracking-[-0.02em]">{person.role}</span>
              <span className="mt-2 block text-[15px] leading-[1.45] text-[#596375]">{person.note}</span>
              <span style={{ fontFamily: "'Geist Mono',ui-monospace,monospace" }} className="mt-6 flex items-center gap-1 text-[11px] uppercase tracking-[0.14em] text-[#596375]">
                Profile <ArrowUpRight size={13} className={active === i ? "text-[#F13426]" : ""} />
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
