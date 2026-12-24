// Loket Payment: a virtual account slip with a live deadline, steps per channel, and an inked stamp
// once the money arrives. Banks, numbers and the default check are samples: pass your own accounts and onCheck.
import { useEffect, useId, useRef, useState } from "react";

export type LoketAccount = { bank: string; number: string };
export type LoketPaymentProps = {
  amount?: number;
  payee?: string;
  accounts?: LoketAccount[];
  minutes?: number;
  onCheck?: () => Promise<boolean>;
  onRenew?: () => void;
};

// Load Sofia Sans and Sofia Sans Extra Condensed from Google Fonts. Until they arrive, Arial narrowed to
// the same width stands in, so nothing overflows.
const TEXT = "'Sofia Sans', 'Segoe UI', Arial, sans-serif";
const FIGURES = "'Sofia Sans Extra Condensed', 'Loket Narrow', sans-serif";
const FALLBACK = "@font-face{font-family:'Loket Narrow';src:local('Arial Bold'),local('Arial'),local('Roboto'),local('Liberation Sans');font-weight:100 900;size-adjust:66%}";
const FOCUS = "focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#1B2A7A]";

const ACCOUNTS: LoketAccount[] = [
  { bank: "Bank Samudra", number: "8800123456789012" },
  { bank: "Bank Nusa", number: "7100123456789012" },
  { bank: "Bank Layar", number: "3900123456789012" },
];

const STEPS: Record<string, (bank: string, payee: string) => string[]> = {
  "Mobile app": (bank, payee) => [
    `Open the ${bank} app and choose Virtual account.`,
    `Paste the number. The name should read ${payee}.`,
    "The amount fills itself in. Confirm with your PIN.",
  ],
  ATM: (bank, payee) => [
    `Put your card in any ${bank} ATM.`,
    "Choose Other transactions, Transfer, then Virtual account.",
    "Type the number and press Correct.",
    `Check the name ${payee} and the amount, then pay.`,
    "Keep the slip until your ticket arrives.",
  ],
  "Bank counter": (bank) => [`Show this number to the teller at ${bank}.`, "Pay the exact amount in cash."],
};

const rupiah = (amount: number) => "Rp " + amount.toLocaleString("id-ID");
const clock = (time: number) => new Date(time).toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" });
const wait = (ms: number) => new Promise((done) => setTimeout(done, ms));

export default function LoketPayment({ amount = 245000, payee = "Loket Ferry", accounts = ACCOUNTS, minutes = 30, onCheck, onRenew }: LoketPaymentProps) {
  const [deadline, setDeadline] = useState(() => Date.now() + minutes * 60_000);
  const [now, setNow] = useState(() => Date.now());
  const [account, setAccount] = useState(accounts[0]);
  const [channel, setChannel] = useState("Mobile app");
  const [phase, setPhase] = useState<"waiting" | "checking" | "paid">("waiting");
  const [note, setNote] = useState("");
  const attempts = useRef(0);
  const ink = useId();

  const paid = phase === "paid";
  const left = Math.max(0, Math.ceil((deadline - now) / 1000));
  const expired = !paid && left === 0;
  const hurry = left < 300;

  useEffect(() => {
    if (paid || expired) return;
    const timer = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(timer);
  }, [paid, expired]);

  const copy = async (text: string, what: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setNote(`${what} copied.`);
    } catch {
      setNote("Copying is blocked here. Press and hold the number to select it.");
    }
  };

  // Without onCheck the sample finds the payment on the second try, so both answers can be seen.
  const sampleCheck = async () => {
    await wait(900);
    return ++attempts.current > 1;
  };

  const check = async () => {
    setPhase("checking");
    setNote("");
    const arrived = await (onCheck ?? sampleCheck)().catch(() => null);
    setNow(Date.now());
    setPhase(arrived ? "paid" : "waiting");
    setNote(arrived === null ? "We could not reach the bank. Check again in a moment." : arrived ? "" : "Nothing has arrived yet. Check again after your bank confirms the transfer.");
  };

  const renew = () => {
    setDeadline(Date.now() + minutes * 60_000);
    setNow(Date.now());
    setNote("");
    onRenew?.();
  };

  const small = `min-h-11 shrink-0 cursor-pointer rounded-md border-2 border-[#1B2A7A] px-4 text-base font-bold hover:bg-[#1B2A7A] hover:text-white active:translate-y-px ${FOCUS}`;

  return (
    <section className="@container text-[#1B2A7A]" style={{ fontFamily: TEXT }}>
      <style href="loket-narrow" precedence="low">{FALLBACK}</style>
      <div className="mx-auto grid max-w-[1000px] grid-cols-1 border-2 border-[#1B2A7A] bg-white @3xl:grid-cols-[minmax(0,6fr)_minmax(0,5fr)]">
        <div className="flex flex-col p-5 @3xl:p-7">
          <h2 className="text-xl leading-tight font-bold">Pay {payee}</h2>
          <div className="mt-2 flex flex-wrap items-center justify-between gap-3">
            <p style={{ fontFamily: FIGURES }} className={`text-[clamp(56px,19cqw,96px)] leading-[0.9] font-extrabold tracking-tight @3xl:text-[clamp(60px,8.500cqw,85px)] ${expired ? "line-through decoration-4" : ""}`}>
              {rupiah(amount)}
            </p>
            {!paid && !expired && (
              <button type="button" className={small} onClick={() => copy(String(amount), "Amount")}>Copy amount</button>
            )}
          </div>

          {paid && (
            <>
              <svg width="0" height="0" className="absolute" aria-hidden="true">
                <filter id={ink}>
                  <feTurbulence type="fractalNoise" baseFrequency="0.55" numOctaves="3" seed="11" />
                  <feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -11 6.900" result="gaps" />
                  <feComposite in="SourceGraphic" in2="gaps" operator="in" />
                </filter>
              </svg>
              <p
                style={{ fontFamily: FIGURES, filter: `url(#${ink})` }}
                className="mt-8 -rotate-6 self-center border-[7px] border-[#C4261D] px-6 pt-2 pb-3 text-center text-[#C4261D] opacity-100 transition duration-200 ease-in motion-reduce:transition-none starting:scale-150 starting:opacity-0"
              >
                <span className="block text-[120px] leading-[0.8] font-black">PAID</span>
                <span className="mt-3 block text-4xl leading-none font-bold tabular-nums">{clock(now)}</span>
              </p>
            </>
          )}

          {expired ? (
            <div role="alert" className="mt-6 bg-[#F9C3D0] p-4">
              <p className="text-lg font-bold">This number expired at {clock(deadline)}.</p>
              <p className="mt-1 text-[17px] leading-snug">Do not send money to it. A new number keeps the same amount and seats.</p>
              <button type="button" onClick={renew} className={`mt-4 min-h-12 w-full cursor-pointer rounded-md bg-[#1B2A7A] px-4 text-[17px] font-bold text-white hover:bg-[#101A52] ${FOCUS}`}>
                Get a new number
              </button>
            </div>
          ) : paid ? (
            <p role="status" className="mt-8 text-[17px] leading-snug @3xl:mt-auto">
              <strong className="block text-lg">Your payment arrived.</strong>
              {account.bank}, virtual account ending {account.number.slice(-4)}.
            </p>
          ) : (
            <>
              <div className="mt-5 bg-[#FFE27A] p-4">
                <p className="text-[15px]">{account.bank} virtual account</p>
                <div className="mt-1 flex flex-wrap items-center justify-between gap-3">
                  <p style={{ fontFamily: FIGURES }} className="text-[clamp(20px,8cqw,44px)] @3xl:text-[clamp(30px,3.600cqw,36px)] leading-none font-bold whitespace-nowrap tabular-nums select-all">
                    {account.number.match(/.{1,4}/g)!.join(" ")}
                  </p>
                  <button type="button" className={small} onClick={() => copy(account.number, "Number")}>Copy number</button>
                </div>
              </div>
              <div className="mt-5">
                <p className="flex items-baseline justify-between text-[17px]">
                  Pay before {clock(deadline)}
                  <span role="timer" style={{ fontFamily: FIGURES }} className={`text-3xl leading-none font-bold tabular-nums ${hurry ? "text-[#C4261D]" : ""}`}>
                    {Math.floor(left / 60)}:{String(left % 60).padStart(2, "0")}
                  </span>
                </p>
                <div aria-hidden="true" className="mt-2 h-2 bg-[#DDE3F5]">
                  <div className={`h-full ${hurry ? "bg-[#C4261D]" : "bg-[#1B2A7A]"}`} style={{ width: `${(left / (minutes * 60)) * 100}%` }} />
                </div>
              </div>
              <button
                type="button"
                onClick={check}
                disabled={phase === "checking"}
                className={`mt-6 min-h-12 w-full cursor-pointer rounded-md bg-[#1B2A7A] px-4 text-[17px] font-bold text-white hover:bg-[#101A52] active:translate-y-px disabled:cursor-wait disabled:bg-[#444F8E] ${FOCUS}`}
              >
                {phase === "checking" ? "Asking the bank…" : "I have paid, check now"}
              </button>
              <p role="status" className="mt-2 min-h-6 text-[17px] leading-snug">{note}</p>
            </>
          )}
        </div>

        <div className={`border-t-2 border-[#1B2A7A] p-5 @3xl:border-t-0 @3xl:border-l-2 @3xl:p-7 ${paid || expired ? "hidden @3xl:block" : ""}`}>
          <fieldset disabled={paid || expired}>
            <legend className="text-lg font-bold">Your bank</legend>
            <div className="mt-2 border-t-2 border-[#1B2A7A]">
              {accounts.map((option) => (
                <label key={option.bank} className="flex min-h-12 cursor-pointer items-center gap-3 border-b border-[#1B2A7A] text-[17px] font-semibold hover:bg-[#DDE3F5]/60 has-checked:bg-[#FFE27A] has-focus-visible:outline-3 has-focus-visible:outline-[#1B2A7A] has-disabled:cursor-not-allowed">
                  <input
                    type="radio"
                    name={ink}
                    checked={option.bank === account.bank}
                    onChange={() => {
                      setAccount(option);
                      setNote("");
                    }}
                    className="ml-3 size-5 cursor-[inherit] appearance-none rounded-full border-[3px] border-[#1B2A7A] bg-white outline-none checked:border-[6px]"
                  />
                  {option.bank}
                </label>
              ))}
            </div>
          </fieldset>

          <div role="group" aria-label="Where you will pay" className="mt-6 flex flex-wrap gap-x-5">
            {Object.keys(STEPS).map((name) => (
              <button
                key={name}
                type="button"
                aria-pressed={name === channel}
                onClick={() => setChannel(name)}
                className={`min-h-11 cursor-pointer text-[17px] decoration-[3px] underline-offset-8 hover:underline ${FOCUS} ${name === channel ? "font-bold underline" : "text-[#444F8E]"}`}
              >
                {name}
              </button>
            ))}
          </div>
          <ol className="mt-2 list-decimal space-y-1.5 pl-5 text-[17px] leading-snug marker:font-bold @3xl:min-h-[168px]">
            {STEPS[channel](account.bank, payee).map((step) => (
              <li key={step} className="pl-1">{step}</li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
