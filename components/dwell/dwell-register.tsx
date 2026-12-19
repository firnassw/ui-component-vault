// Register — rebuild bersih (clean room) dari section Dwell; teks placeholder, tanpa aset asli.
// Form minat dengan tab living/trades/enquiry; submit menampilkan panel terima kasih.

import { useState } from "react";
import { ArrowRight, Check } from "lucide-react";

export type DwellRegisterProps = { heading?: string; tabs?: string[]; submitLabel?: string; successHeading?: string };

const SERIF = "Georgia, 'Times New Roman', serif";
const inputClass =
  "w-full rounded-full border border-[#373710]/25 bg-transparent px-5 py-3.5 text-[16px] text-[#373710] placeholder:text-[#5D5D49] focus:border-[#373710] focus:outline-none";

export default function DwellRegister({
  heading = "register your interest",
  tabs = ["living", "trades", "enquiry"],
  submitLabel = "Submit",
  successHeading = "Thanks for making the first move",
}: DwellRegisterProps) {
  const [tab, setTab] = useState(0);
  const [sent, setSent] = useState(false);
  return (
    <section className="bg-[#D1E5F4] px-5 py-24 text-[#373710] md:px-12 md:py-36">
      <div className="mx-auto grid max-w-[1200px] gap-14 md:grid-cols-[1fr_1.1fr]">
        <div>
          <h2 style={{ fontFamily: SERIF }} className="text-5xl lowercase leading-[1.02] tracking-tight md:text-7xl">
            {heading}
          </h2>
          <p className="mt-8 font-mono text-[11px] uppercase tracking-[0.18em] text-[#5D5D49]">I'm interested in</p>
          <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Interest">
            {tabs.map((label, i) => (
              <button
                key={label}
                type="button"
                aria-pressed={i === tab}
                onClick={() => setTab(i)}
                style={{ fontFamily: SERIF }}
                className={`rounded-full px-7 py-2.5 text-2xl lowercase tracking-tight transition ${
                  i === tab ? "bg-[#373710] text-[#F5F4ED]" : "border border-[#373710]/30 hover:border-[#373710]"
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
        {sent ? (
          <div className="flex flex-col items-start justify-center rounded-[24px] bg-[#373710] p-10 text-[#F5F4ED]">
            <span className="grid h-12 w-12 place-items-center rounded-full bg-[#AAD1EE] text-[#161605]">
              <Check className="h-6 w-6" />
            </span>
            <h3 style={{ fontFamily: SERIF }} className="mt-8 text-4xl leading-tight tracking-tight">
              {successHeading}
            </h3>
            <p className="mt-4 text-[17px] text-[#DAD9D2]">We've got your details and we'll be in touch soon.</p>
          </div>
        ) : (
          <form
            className="space-y-4"
            onSubmit={(event) => {
              event.preventDefault();
              setSent(true);
            }}
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <input required aria-label="First name" placeholder="First name" className={inputClass} />
              <input required aria-label="Last name" placeholder="Last name" className={inputClass} />
            </div>
            <input aria-label="Phone number" placeholder="Phone number (optional)" className={inputClass} />
            <input required type="email" aria-label="Email address" placeholder="Email address" className={inputClass} />
            <div className="grid gap-4 sm:grid-cols-2">
              <select aria-label="State" className={inputClass} defaultValue="">
                <option value="" disabled>
                  State
                </option>
                {["New South Wales", "Queensland", "South Australia", "Tasmania", "Victoria", "Western Australia"].map((state) => (
                  <option key={state}>{state}</option>
                ))}
              </select>
              <input aria-label="Postcode" placeholder="Postcode" className={inputClass} />
            </div>
            <label className="flex items-center gap-3 pt-2 text-[15px] text-[#5D5D49]">
              <input type="checkbox" className="h-4 w-4 accent-[#373710]" />
              Keep me up to date with news from Dwell
            </label>
            <button
              type="submit"
              className="group inline-flex items-center gap-3 rounded-full bg-[#373710] px-9 py-4 font-mono text-[11px] uppercase tracking-[0.18em] text-[#F5F4ED] transition hover:bg-[#161605]"
            >
              {submitLabel}
              <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
