import { usePageScroll } from "./usePageScroll";
import { useState, type ReactNode } from "react";
import { ArrowUp, ArrowUpRight, Moon, Sun } from "lucide-react";
import "./home.css";

export default function SiteShell({ children }: { children: ReactNode }) {
  const [dark, setDark] = useState(() => localStorage.getItem("vault-theme") === "dark");
  const path = location.pathname.replace(/\/$/, "");
  const library = path === "/library";
  const styles = path === "/styles" || path === "/extract";
  usePageScroll(!library && !styles);
  return (
    <div id="top" className="vault home min-h-screen bg-paper text-ink" data-theme={dark ? "dark" : "light"}>
      <header className="site-header sticky top-0 z-40 border-b border-hairline bg-paper">
        <div className="home-wrap flex h-16 items-center justify-between gap-3">
          <a href="/" aria-label="Vault — Beranda" className="flex items-center gap-2 text-lg font-black tracking-tight">
            <img src="/favicon.svg" alt="" width="29" height="29"/>VAULT<sup className="text-[10px]">®</sup>
          </a>
          <nav className="flex items-center gap-4 text-sm font-semibold sm:gap-7" aria-label="Navigasi utama">
            <a href="/library" aria-current={library ? "page" : undefined}><span className="nav-extra">UI </span>Component</a>
            <a href="/styles" aria-current={styles ? "page" : undefined}>Style<span className="nav-extra"> Library</span></a>
            <a href="/ui-ux" aria-current={path === "/ui-ux" ? "page" : undefined}>UI/UX</a>
            <a href="/panduan-ai" aria-current={path === "/panduan-ai" ? "page" : undefined}>Panduan<span className="nav-extra"> AI</span></a>
            <a className="hidden items-center gap-1 md:flex" href="https://github.com/firnassw/ui-component-vault" target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={15}/></a>
            <button className="vault-tool" aria-label={dark ? "Mode terang" : "Mode gelap"} onClick={() => {
              localStorage.setItem("vault-theme", dark ? "light" : "dark");
              document.documentElement.classList.toggle("vault-dark", !dark);
              setDark(!dark);
            }}>{dark ? <Sun size={18}/> : <Moon size={18}/>}</button>
          </nav>
        </div>
      </header>
      {children}
      <footer className="site-footer border-t border-hairline">
        <div className="home-wrap flex flex-wrap items-center justify-between gap-5 py-8 text-sm">
          <a className="font-black tracking-tight" href="/">UI Component Vault</a>
          <div className="flex flex-wrap items-center gap-5">
            <a href="/panduan-ai">Panduan AI</a>
            <a href="https://github.com/firnassw/ui-component-vault" target="_blank" rel="noreferrer">GitHub ↗</a>
            <a href="#top" className="flex items-center gap-2 font-bold">Ke atas <ArrowUp size={16}/></a>
          </div>
        </div>
      </footer>
    </div>
  );
}
