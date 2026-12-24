import { lazy, Suspense, useEffect, useRef, useState } from "react";
import {
  ArrowLeft, ArrowRight, Check, ChevronDown, ClipboardCopy, Maximize,
  Minimize, Monitor, Smartphone, Tablet, X,
} from "lucide-react";

import { getPrompt, getSource } from "./source";

const CodePanel = lazy(() => import("./CodePanel"));
export function Dropdown({ label, value, options, onChange }: {
  label: string;
  value: string;
  options: { value: string; text: string; count?: number }[];
  onChange: (value: string) => void;
}) {
  const ref = useRef<HTMLDetailsElement>(null);
  useEffect(() => {
    function dismiss(event: PointerEvent) {
      if (ref.current && !ref.current.contains(event.target as Node)) ref.current.open = false;
    }
    document.addEventListener("pointerdown", dismiss);
    return () => document.removeEventListener("pointerdown", dismiss);
  }, []);
  const close = () => {
    if (!ref.current) return;
    ref.current.open = false;
    ref.current.querySelector("summary")?.focus();
  };
  return (
    <details ref={ref} className="vault-menu"
      onBlur={event => {
        if (!event.currentTarget.contains(event.relatedTarget)) event.currentTarget.open = false;
      }}
      onKeyDown={event => {
        if (event.key === "Escape") close();
        if (!["ArrowDown", "ArrowUp"].includes(event.key)) return;
        event.preventDefault();
        const menu = event.currentTarget;
        menu.open = true;
        const buttons = Array.from(menu.querySelectorAll("button"));
        const i = buttons.indexOf(document.activeElement as HTMLButtonElement);
        buttons[i < 0 ? 0 : (i + (event.key === "ArrowDown" ? 1 : -1) + buttons.length) % buttons.length]?.focus();
      }}>
      <summary>
        <span className="sr-only">{label} </span>
        <span className="truncate">{options.find(o => o.value === value)?.text}</span>
        <ChevronDown size={16} className="shrink-0" />
      </summary>
      <div>
        {options.map(option => (
          <button key={option.value} aria-pressed={value === option.value}
            onClick={() => { onChange(option.value); close(); }}>
            {option.text}
            <span className="ml-auto font-mono text-xs">{option.count}</span>
            {value === option.value && <Check size={14} />}
          </button>
        ))}
      </div>
    </details>
  );
}

const devices = [
  { name: "Desktop", width: 1440, icon: Monitor },
  { name: "Tablet", width: 768, icon: Tablet },
  { name: "Mobile", width: 390, icon: Smartphone },
];

function DevicePreview({ id, name }: { id: string; name: string }) {
  const [device, setDevice] = useState(() => devices[window.innerWidth < 640 ? 2 : window.innerWidth < 1000 ? 1 : 0]);
  const [loaded, setLoaded] = useState(false);
  const [width, setWidth] = useState(0);
  const stage = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const observer = new ResizeObserver(([entry]) => setWidth(entry.contentRect.width));
    observer.observe(stage.current!);
    return () => observer.disconnect();
  }, []);
  const scale = Math.min(1, width / device.width);
  return (
    <div className="vault-stage vault-dots">
      <div className="flex items-center justify-center gap-1 py-2">
        {devices.map(item => (
          <button key={item.name} title={item.name} aria-label={item.name}
            aria-pressed={item === device} onClick={() => setDevice(item)}
            className="vault-tool">
            <item.icon size={17} /><span className="hidden sm:inline">{item.name}</span>
          </button>
        ))}
        <span className="ml-2 font-mono text-xs">{device.width}px</span>
      </div>
      <div className="relative min-h-0 flex-1 overflow-hidden" ref={stage}>
        {!loaded && <div role="status" className="vault-loading absolute inset-0">Memuat pratinjau…</div>}
        {scale > 0 && (
          <iframe
            title={"Pratinjau " + name}
            onLoad={() => setLoaded(true)}
            src={"?preview=" + encodeURIComponent(id)}
            className="absolute top-0 left-1/2 origin-top-left border-0 bg-white"
            style={{ width: device.width, height: (100 / scale) + "%", transform: "scale(" + scale + ") translateX(-50%)", opacity: loaded ? 1 : 0 }}
          />
        )}
      </div>
    </div>
  );
}

function PromptPanel({ id }: { id: string }) {
  const [prompt, setPrompt] = useState("");
  useEffect(() => {
    let active = true;
    getPrompt(id).then(text => { if (active) setPrompt(text); })
      .catch(() => { if (active) setPrompt("Prompt gagal dimuat. Coba buka kembali tab AI Prompt."); });
    return () => { active = false; };
  }, [id]);
  return prompt ? (
    <article className="mx-auto max-w-3xl px-6 py-8">
      <h3 className="mb-3 text-xl font-bold">Prompt AI</h3>
      <p className="whitespace-pre-wrap leading-7 [overflow-wrap:anywhere]">{prompt}</p>
    </article>
  ) : <div className="vault-loading">Memuat prompt…</div>;
}

export function Inspector({ entry, position, total, move, close, copy, notice }: {
  entry: { id: string; name: string; category: string; description: string; added: string; path: string; font: string; palette: string[]; layout?: string };
  position: number;
  total: number;
  move: (index: number) => void;
  close: () => void;
  copy: (content: string | Promise<string>, label: string) => void;
  notice: string | null;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [tab, setTab] = useState("Preview");
  const screen = useRef<HTMLDivElement>(null);
  const [focusMode, setFocusMode] = useState(false);
  const [full, setFull] = useState(false);
  useEffect(() => {
    const el = dialog.current!;
    el.showModal();
    const sync = () => setFull(document.fullscreenElement === screen.current);
    document.addEventListener("fullscreenchange", sync);
    return () => {
      document.removeEventListener("fullscreenchange", sync);
      el.close();
    };
  }, []);
  return (
    <dialog ref={dialog} aria-label={"Detail " + entry.name} onCancel={event => {
      if (focusMode) { event.preventDefault(); setFocusMode(false); } else close();
    }}
      className="vault-dialog bg-paper text-ink">
      <div ref={screen} className="vault-screen bg-paper" data-focus={focusMode}>
      <header className="sticky top-0 z-10 border-b border-hairline bg-paper">
        <div className="flex items-center gap-2 px-3 py-3 sm:px-6">
          <button className="vault-tool" aria-label="Tutup detail" onClick={close}><X size={19} /></button>
          <h2 className="min-w-0 flex-1 truncate text-lg font-bold tracking-tight" title={entry.name}>{entry.name}</h2>
          <span className="hidden font-mono text-xs sm:inline">{position + 1} / {total}</span>
          <button className="vault-tool" aria-label="Sebelumnya" disabled={!position} onClick={() => { move(position - 1); screen.current?.scrollTo(0, 0); }}><ArrowLeft size={18}/></button>
          <button className="vault-tool" aria-label="Berikutnya" disabled={position + 1 === total} onClick={() => { move(position + 1); screen.current?.scrollTo(0, 0); }}><ArrowRight size={18}/></button>
          <button className="vault-tool" aria-label={full || focusMode ? "Keluar layar penuh" : "Layar penuh"}
              onClick={async () => {
                if (focusMode) return setFocusMode(false);
                if (full) return document.exitFullscreen();
                screen.current?.scrollTo(0, 0);
                try {
                  await screen.current!.requestFullscreen();
                } catch {
                  // Embedded browsers can deny fullscreen. Expand inside the viewport.
                  setFocusMode(true);
                }
              }}>
              {full || focusMode ? <Minimize size={17}/> : <Maximize size={17}/>}
            </button>
        </div>
        <div className="flex flex-wrap items-center gap-1 px-3 pb-3 sm:px-6" role="group" aria-label="Konten komponen">
          {["Preview", "Code", "AI Prompt"].map(item => (
            <button key={item} className="vault-tool" aria-pressed={item === tab}
              onClick={() => { setTab(item); screen.current?.scrollTo(0, 0); }}>{item}</button>
          ))}
          <button className="vault-tool ml-auto bg-lime text-[#111110]" title={tab === "AI Prompt" ? "Salin prompt" : "Salin kode"}
            onClick={() => tab === "AI Prompt" ? copy(getPrompt(entry.id), "Prompt AI") : copy(getSource(entry.path), "Kode")}>
            <ClipboardCopy size={16}/><span className="hidden sm:inline">{tab === "AI Prompt" ? "Salin prompt" : "Salin kode"}</span>
          </button>
        </div>
      </header>
      {notice && <p role="status" className="vault-notice">{notice}</p>}
      <div key={entry.id}>
        {tab === "Preview" ? <DevicePreview id={entry.id} name={entry.name}/> :
          tab === "Code" ? (
            <Suspense fallback={<div className="vault-loading">Memuat kode…</div>}>
              <CodePanel path={entry.path}/>
            </Suspense>
          ) : (
            <PromptPanel id={entry.id}/>
          )}
        <section className="mx-auto grid max-w-5xl gap-6 px-5 py-8 text-sm leading-relaxed md:grid-cols-2">
          <div>
            <p className="mb-2 font-mono text-xs">{entry.category} · {entry.added}</p>
            <p>{entry.description}</p>
            <p className="mt-2 text-ink/70">{entry.layout}</p>
          </div>
          <div className="min-w-0">
            <p>Font · {entry.font}</p>
            <div className="my-3 flex flex-wrap gap-2">
              {entry.palette.map(hex => <button key={hex} className="flex items-center gap-1 font-mono text-xs" title={"Salin " + hex} onClick={() => copy(hex, hex)}>
                <span className="size-6 rounded-full border border-black/10" style={{background: hex}}/>{hex}
              </button>)}
            </div>
            <p>Salin kode ke file berikut lalu impor di halamanmu.</p>
            <button className="mt-2 flex items-center gap-2 text-left font-mono text-xs break-all" onClick={() => copy(entry.path, "Path")}>
              <ClipboardCopy size={15} className="shrink-0"/>{entry.path}
            </button>
          </div>
        </section>
      </div>
      </div>
    </dialog>
  );
}
