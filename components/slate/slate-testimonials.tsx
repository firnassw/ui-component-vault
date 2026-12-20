// Testimonials — rebuild bersih (clean room) dari section testimoni Slate; teks placeholder, tanpa aset asli.
// Judul besar lalu grid enam kartu kutipan dengan bintang dan identitas generik.

import { Quote, Star } from "lucide-react";

export type SlateTestimonial = {
  quote: string;
  name: string;
  role: string;
  company: string;
  color: string;
};

export type SlateTestimonialsProps = {
  title?: string;
  testimonials?: SlateTestimonial[];
};

const FONT = "'Outfit', system-ui, sans-serif";

const DEFAULT_TESTIMONIALS: SlateTestimonial[] = [
  { quote: "We went from three days per matchday graphic to same-hour. The brand just takes care of itself now.", name: "Maya Chen", role: "Head of Social", company: "Arena FC", color: "#14C8FF" },
  { quote: "Every clip looks like it came from the same team — because the templates won't let it look any other way.", name: "Jordan Blake", role: "Content Lead", company: "Streamly", color: "#E1FF04" },
  { quote: "Our podcast used to die after publishing. Now one episode feeds a week of vertical clips automatically.", name: "Priya Nair", role: "Producer", company: "Pulse FM", color: "#E4C3FF" },
  { quote: "Approvals used to live in screenshots and DMs. Now they happen where the work is made.", name: "Tom Alvarez", role: "Marketing Manager", company: "Northwind", color: "#FF91FB" },
  { quote: "New hires publish on-brand posts in their first week. That never happened before.", name: "Sofia Marino", role: "Brand Director", company: "Maison", color: "#F8ED34" },
  { quote: "Real-time content finally means real time. We post the moment before anyone else has opened an editor.", name: "Alex Kim", role: "Social Strategist", company: "Velocity", color: "#00B72B" },
];

export default function SlateTestimonials({
  title = "Marketing teams at 400+ brands make Slate part of the daily workflow.",
  testimonials = DEFAULT_TESTIMONIALS,
}: SlateTestimonialsProps) {
  return (
    <section style={{ fontFamily: FONT }} className="bg-[#F5F5F4] text-[#0D2E30]">
      <div className="mx-auto max-w-[1280px] px-5 py-16 md:px-8 md:py-24">
        <h2 className="max-w-[860px] text-[36px] font-extrabold leading-[1.05] tracking-tight sm:text-[52px]">{title}</h2>

        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((t) => (
            <li key={t.name} className="flex flex-col rounded-[28px] bg-white p-7 ring-1 ring-[#0D2E30]/5 transition hover:-translate-y-1 hover:shadow-[0_20px_44px_rgba(13,46,48,0.12)]">
              <div className="flex items-center justify-between">
                <span className="flex gap-0.5" aria-label="5 out of 5 stars">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-[#00B72B] text-[#00B72B]" />
                  ))}
                </span>
                <Quote className="h-5 w-5 text-[#0D2E30]/20" />
              </div>
              <blockquote className="mt-5 flex-1 text-[17px] leading-relaxed">“{t.quote}”</blockquote>
              <footer className="mt-6 flex items-center gap-3 border-t border-[#0D2E30]/10 pt-5">
                <span
                  aria-hidden
                  className="grid h-11 w-11 shrink-0 place-items-center rounded-full text-[15px] font-extrabold text-[#0D2E30]"
                  style={{ backgroundColor: t.color }}
                >
                  {t.name.split(" ").map((part) => part[0]).join("")}
                </span>
                <span>
                  <span className="block font-bold leading-tight">{t.name}</span>
                  <span className="block text-[13px] text-[#0D2E30]/60">
                    {t.role} · {t.company}
                  </span>
                </span>
              </footer>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
