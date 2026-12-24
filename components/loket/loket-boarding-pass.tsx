// Loket Boarding Pass: one booking, one coloured sheet per passenger. The bars are a real Code 39
// barcode drawn from the booking code, and the calendar button saves a real .ics file. Sample trip.
import { useRef, useState } from "react";

export type LoketTrip = { from: string; to: string; vessel: string; pier: number; departs: Date; arrives: Date };
export type LoketTicket = { passenger: string; seat: string; code: string };
export type LoketBoardingPassProps = { trip?: LoketTrip; tickets?: LoketTicket[] };

// Load Sofia Sans and Sofia Sans Extra Condensed from Google Fonts. Until they arrive, Arial narrowed to
// the same width stands in, so nothing overflows.
const TEXT = "'Sofia Sans', 'Segoe UI', Arial, sans-serif";
const FIGURES = "'Sofia Sans Extra Condensed', 'Loket Narrow', sans-serif";
const FALLBACK = "@font-face{font-family:'Loket Narrow';src:local('Arial Bold'),local('Arial'),local('Roboto'),local('Liberation Sans');font-weight:100 900;size-adjust:66%}";
const FOCUS = "focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#1B2A7A]";
const SHEETS = ["bg-[#FFE27A]", "bg-[#F9C3D0]", "bg-white"];

const TICKETS: LoketTicket[] = [
  { passenger: "Adult 1", seat: "6C", code: "LKT7Q41" },
  { passenger: "Adult 2", seat: "6D", code: "LKT7Q42" },
  { passenger: "Child 1", seat: "6E", code: "LKT7Q43" },
];

function sampleTrip(): LoketTrip {
  const day = new Date();
  const at = (hour: number, minute: number) => new Date(day.getFullYear(), day.getMonth(), day.getDate() + 1, hour, minute);
  return { from: "Muara Lindu", to: "Pasir Ombak", vessel: "KM Rajawali", pier: 2, departs: at(14, 5), arrives: at(16, 10) };
}

const clock = (date: Date) => date.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" });

// Code 39: nine elements per character, bars and spaces in turn. A set bit is a wide element.
const CHARACTERS = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ-*";
const ELEMENTS = [
  0x034, 0x121, 0x061, 0x160, 0x031, 0x130, 0x070, 0x025, 0x124, 0x064, 0x109, 0x049, 0x148, 0x019, 0x118, 0x058, 0x00d, 0x10c, 0x04c,
  0x01c, 0x103, 0x043, 0x142, 0x013, 0x112, 0x052, 0x007, 0x106, 0x046, 0x016, 0x181, 0x0c1, 0x1c0, 0x091, 0x190, 0x0d0, 0x085, 0x094,
];

function Barcode({ code, className }: { code: string; className: string }) {
  let x = 10; // Quiet zone, so scanners find the first bar.
  let bars = "";
  for (const character of `*${code.toUpperCase()}*`) {
    const elements = ELEMENTS[CHARACTERS.indexOf(character)];
    for (let bit = 8; bit >= 0; bit--) {
      const width = (elements >> bit) & 1 ? 3 : 1;
      if (bit % 2 === 0) bars += `M${x} 0h${width}v1h-${width}z`;
      x += width;
    }
    x += 1;
  }
  return (
    <svg viewBox={`0 0 ${x + 9} 1`} preserveAspectRatio="none" role="img" aria-label={`Barcode for ${code}`} className={className}>
      <path d={bars} fill="#1B2A7A" />
    </svg>
  );
}

function saveToCalendar({ from, to, vessel, pier, departs, arrives }: LoketTrip, code: string) {
  const utc = (date: Date) => date.toISOString().replace(/[-:]|\.\d{3}/g, "");
  const lines = [
    "BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Loket//Boarding pass//EN", "BEGIN:VEVENT",
    `UID:${code}@loket`, `DTSTAMP:${utc(new Date())}`, `DTSTART:${utc(departs)}`, `DTEND:${utc(arrives)}`,
    `SUMMARY:Boat to ${to} (${vessel})`, `LOCATION:${from} pier ${pier}`, `DESCRIPTION:Booking ${code}`,
    "END:VEVENT", "END:VCALENDAR",
  ];
  const link = document.createElement("a");
  link.href = URL.createObjectURL(new Blob([lines.join("\r\n")], { type: "text/calendar" }));
  link.download = `${code}.ics`;
  link.click();
  URL.revokeObjectURL(link.href);
}

export default function LoketBoardingPass({ trip: given, tickets = TICKETS }: LoketBoardingPassProps) {
  const [sample] = useState(sampleTrip);
  const [open, setOpen] = useState(0);
  const [note, setNote] = useState("");
  const scanner = useRef<HTMLDialogElement>(null);
  const trip = given ?? sample;
  const ticket = tickets[open];
  const sheet = SHEETS[open % SHEETS.length];
  const minutes = Math.round((+trip.arrives - +trip.departs) / 60_000);
  const crossing = `${Math.floor(minutes / 60)} h ${minutes % 60} min`;
  const action = `min-h-11 cursor-pointer text-[17px] font-bold underline decoration-2 underline-offset-4 hover:decoration-4 ${FOCUS}`;

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(ticket.code);
      setNote(`${ticket.code} copied.`);
    } catch {
      setNote(`Copying is blocked here. The code is ${ticket.code}.`);
    }
  };

  return (
    <section className="@container bg-[#DDE3F5] text-[#1B2A7A]" style={{ fontFamily: TEXT }}>
      <style href="loket-narrow" precedence="low">{FALLBACK}</style>
      <div className="mx-auto max-w-[1080px] p-4 @3xl:p-8">
        <div role="group" aria-label="Passengers" className="flex gap-1">
          {tickets.map(({ passenger, code }, i) => (
            <button
              key={code}
              type="button"
              aria-pressed={i === open}
              onClick={() => {
                setOpen(i);
                setNote("");
              }}
              className={`min-w-0 cursor-pointer truncate border-2 border-b-0 border-[#1B2A7A] px-2 text-base font-bold focus-visible:z-10 @xs:px-3 @md:px-5 ${FOCUS} ${SHEETS[i % SHEETS.length]} ${
                i === open ? "relative -mb-0.5 h-[54px] pb-0.5" : "mt-2 h-11 hover:mt-1 hover:h-12"
              }`}
            >
              {passenger}
            </button>
          ))}
        </div>

        <article className={`grid grid-cols-1 border-2 border-[#1B2A7A] @3xl:grid-cols-[minmax(0,1fr)_300px] ${sheet}`}>
          <div className="flex flex-col justify-between gap-8 p-4 @md:p-6">
            <h2 className="sr-only">Boarding pass, {ticket.passenger}</h2>
            <div className="grid grid-cols-[auto_minmax(28px,1fr)_auto] items-center gap-x-1.5 @md:gap-x-5">
              <time dateTime={trip.departs.toISOString()} style={{ fontFamily: FIGURES }} className="text-[clamp(40px,15cqw,120px)] leading-[0.8] font-extrabold tracking-tight tabular-nums @3xl:text-[clamp(88px,11.5cqw,124px)]">
                {clock(trip.departs)}
              </time>
              <span aria-hidden="true" className="flex items-center">
                <span className="size-3 shrink-0 rounded-full border-[3px] border-[#1B2A7A] @md:size-4" />
                <span className="h-[3px] flex-1 bg-[#1B2A7A]" />
                <span className="size-3 shrink-0 rounded-full bg-[#1B2A7A] @md:size-4" />
              </span>
              <time dateTime={trip.arrives.toISOString()} style={{ fontFamily: FIGURES }} className="text-[clamp(40px,15cqw,120px)] leading-[0.8] font-extrabold tracking-tight tabular-nums @3xl:text-[clamp(88px,11.5cqw,124px)]">
                {clock(trip.arrives)}
              </time>
              <p className="mt-3 text-lg leading-tight font-bold @md:text-2xl">{trip.from}</p>
              <p className="mt-3 text-center text-[17px] whitespace-nowrap"><span className="hidden @md:inline">{crossing}</span></p>
              <p className="mt-3 text-right text-lg leading-tight font-bold @md:text-2xl">{trip.to}</p>
              <p className="col-span-3 mt-1 text-[15px] @md:hidden">{crossing} on the water</p>
            </div>
            <dl className="grid grid-cols-2 border-t-2 border-l-2 border-[#1B2A7A] @xl:grid-cols-4">
              {[
                ["Date", trip.departs.toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short" }).replace(",", "")],
                ["Vessel", trip.vessel],
                ["Pier", trip.pier],
                ["Gate closes", clock(new Date(+trip.departs - 10 * 60_000))],
              ].map(([name, value]) => (
                <div key={name} className="border-r-2 border-b-2 border-[#1B2A7A] px-2.5 pt-1 pb-2">
                  <dt className="text-sm">{name}</dt>
                  <dd className="text-xl leading-tight font-bold tabular-nums">{value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="flex flex-col border-t-2 border-dashed border-[#1B2A7A] p-4 @md:p-6 @3xl:border-t-0 @3xl:border-l-2">
            <div className="flex items-end justify-between gap-4 @3xl:block">
              <p className="text-lg leading-tight font-bold">{ticket.passenger}<span className="block text-[15px] font-normal">Seat</span></p>
              <p style={{ fontFamily: FIGURES }} className="text-8xl leading-[0.8] font-extrabold @3xl:mt-3 @3xl:text-[136px]">{ticket.seat}</p>
            </div>
            <div className="mt-6 bg-white py-3 @3xl:mt-10">
              <Barcode code={ticket.code} className="h-20 w-full" />
              <p className="mt-2 text-center text-lg leading-none font-bold tracking-wider">{ticket.code}</p>
            </div>
          </div>
        </article>

        <div className="mt-3 flex flex-wrap gap-x-7">
          <button type="button" className={action} onClick={() => scanner.current?.showModal()}>Enlarge barcode</button>
          <button type="button" className={action} onClick={() => { saveToCalendar(trip, ticket.code); setNote("Calendar file saved."); }}>Add to calendar</button>
          <button type="button" className={action} onClick={copy}>Copy code</button>
          <p role="status" className="flex min-h-11 items-center text-[17px]">{note}</p>
        </div>
      </div>

      <dialog
        ref={scanner}
        aria-label={`Barcode, ${ticket.passenger}`}
        style={{ fontFamily: TEXT }}
        className="m-auto w-[min(94vw,760px)] max-w-none bg-white p-5 text-center text-[#1B2A7A] backdrop:bg-[#1B2A7A]/90"
      >
        <p className="text-xl font-bold">{ticket.passenger}, seat {ticket.seat}</p>
        <Barcode code={ticket.code} className="mt-4 h-[min(40vh,280px)] w-full" />
        <p className="mt-3 text-2xl font-bold tracking-wider">{ticket.code}</p>
        <button type="button" onClick={() => scanner.current?.close()} className={`mt-4 min-h-12 w-full cursor-pointer rounded-md bg-[#1B2A7A] text-[17px] font-bold text-white hover:bg-[#101A52] ${FOCUS}`}>
          Close
        </button>
      </dialog>
    </section>
  );
}
