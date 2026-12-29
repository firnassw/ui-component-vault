import { useState } from "react";
import { Droplets, Thermometer, Wind } from "lucide-react";

export interface FitoTherapyProps {
  eyebrow?: string;
  headline?: string;
  defaultTemp?: number;
}

export default function FitoTherapy({ eyebrow = "Safe therapy", headline = "Safe therapy with immediate action", defaultTemp = 45 }: FitoTherapyProps) {
  const [temp, setTemp] = useState(defaultTemp);
  const humidity = Math.min(99, Math.round(72 + (temp - 35) * 1.35));
  const fill = ((temp - 35) / 20) * 100;

  return (
    <section className="w-full bg-[#FCF6EC] text-[#27221A]" style={{ fontFamily: "Archivo, Helvetica, Arial, sans-serif" }}>
      <div className="mx-auto max-w-[1440px] px-[20px] py-[80px] md:px-[40px] md:py-[128px]">
        <p className="text-[11px] uppercase tracking-[0.24em] text-[#736A61]" style={{ fontFamily: "'Archivo Narrow', Archivo, Helvetica, Arial, sans-serif" }}>{eyebrow}</p>
        <h2 className="mt-[20px] max-w-[860px] text-[clamp(34px,4.6vw,64px)] font-light leading-[1.05] tracking-[-0.02em]">{headline}</h2>

        <div className="mt-[64px] grid gap-[48px] lg:grid-cols-2">
          <article className="border border-[#27221A]/15 p-[32px] md:p-[44px]">
            <div className="flex items-start justify-between">
              <span className="text-[13px] tracking-[0.16em] text-[#B98A63]">01</span>
              <Thermometer size={26} strokeWidth={1.25} className="text-[#736A61]" />
            </div>
            <h3 className="mt-[28px] text-[30px] font-light leading-[1.15]">Adjustable heat</h3>
            <p className="mt-[14px] max-w-[460px] text-[15px] leading-[1.7] text-[#736A61]">
              Set the temperature to your comfort. Around 45°C with up to 99% humidity gives deep warmth without the harshness of a dry, overheated sauna.
            </p>

            <div className="mt-[40px] flex items-end gap-[28px]">
              <p className="text-[72px] font-light leading-none tracking-[-0.03em] md:text-[88px]">{temp}°<span className="text-[36px] text-[#736A61]">C</span></p>
              <p className="flex items-center gap-[8px] pb-[10px] text-[15px] text-[#736A61]">
                <Droplets size={18} strokeWidth={1.5} className="text-[#B98A63]" /> {humidity}% humidity
              </p>
            </div>

            <div className="relative mt-[28px]">
              <div className="h-[3px] w-full bg-[#27221A]/15">
                <div className="h-full bg-[#B98A63] transition-all duration-200" style={{ width: `${fill}%` }} />
              </div>
              <input
                type="range"
                min={35}
                max={55}
                step={1}
                value={temp}
                onChange={(e) => setTemp(Number(e.target.value))}
                aria-label="Sauna temperature in degrees Celsius"
                className="absolute inset-x-0 -top-[9px] h-[20px] w-full cursor-pointer appearance-none bg-transparent [&::-moz-range-thumb]:h-[20px] [&::-moz-range-thumb]:w-[20px] [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-[2px] [&::-moz-range-thumb]:border-[#FCF6EC] [&::-moz-range-thumb]:bg-[#27221A] [&::-webkit-slider-thumb]:h-[20px] [&::-webkit-slider-thumb]:w-[20px] [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border-[2px] [&::-webkit-slider-thumb]:border-[#FCF6EC] [&::-webkit-slider-thumb]:bg-[#27221A] [&::-webkit-slider-thumb]:shadow-[0_2px_8px_rgba(39,34,26,0.35)]"
              />
            </div>
            <div className="mt-[14px] flex justify-between text-[11px] uppercase tracking-[0.16em] text-[#736A61]">
              <span>35°C · Gentle</span>
              <span>45°C · Recommended</span>
              <span>55°C · Intense</span>
            </div>
          </article>

          <article className="relative overflow-hidden bg-[#27221A] p-[32px] text-[#FCF6EC] md:p-[44px]">
            <div aria-hidden className="absolute -right-[90px] -top-[90px] h-[300px] w-[300px] rounded-full bg-[#B98A63]/25 blur-[70px]" />
            <div aria-hidden className="absolute bottom-[-120px] left-[20%] h-[260px] w-[380px] rounded-[100%] bg-[#FCF6EC]/10 blur-[64px]" />
            <div className="relative flex items-start justify-between">
              <span className="text-[13px] tracking-[0.16em] text-[#D7AF96]">02</span>
              <Wind size={26} strokeWidth={1.25} className="text-[#D7AF96]" />
            </div>
            <h3 className="relative mt-[28px] text-[30px] font-light leading-[1.15]">Breathe easy, head out</h3>
            <p className="relative mt-[14px] max-w-[460px] text-[15px] leading-[1.7] text-[#FCF6EC]/70">
              The head-out design keeps your face in fresh air while the body enjoys the steam. Easier breathing, no overheating, and a session you can truly relax into — read, listen, unwind.
            </p>
            <ul className="relative mt-[36px] grid gap-[0px] sm:grid-cols-3">
              {[
                { v: "Fresh air", l: "Head stays cool" },
                { v: "No dizziness", l: "Gentler on circulation" },
                { v: "Longer sessions", l: "Comfort that lasts" },
              ].map((item, i) => (
                <li key={item.v} className={`border-t border-[#FCF6EC]/20 py-[20px] sm:pr-[20px] ${i > 0 ? "sm:border-l sm:pl-[20px]" : ""}`}>
                  <p className="text-[17px] font-medium">{item.v}</p>
                  <p className="mt-[6px] text-[13px] leading-[1.5] text-[#FCF6EC]/60">{item.l}</p>
                </li>
              ))}
            </ul>
            <p className="relative mt-[28px] text-[11px] uppercase tracking-[0.2em] text-[#736A61]">Designed for everyday use</p>
          </article>
        </div>
      </div>
    </section>
  );
}
