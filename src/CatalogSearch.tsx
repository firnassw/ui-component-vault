import { useEffect, useRef } from "react";
import { Search, X } from "lucide-react";

export default function CatalogSearch({ value, change, placeholder }: {
  value: string;
  change: (value: string) => void;
  placeholder: string;
}) {
  const input = useRef<HTMLInputElement>(null);
  useEffect(() => {
    function focusSearch(event: KeyboardEvent) {
      if (event.key.toLowerCase() !== "k" || !(event.ctrlKey || event.metaKey) || document.querySelector("dialog[open]")) return;
      event.preventDefault();
      input.current?.focus();
      input.current?.select();
    }
    window.addEventListener("keydown", focusSearch);
    return () => window.removeEventListener("keydown", focusSearch);
  }, []);
  return (
    <div className="catalog-search flex h-11 min-w-0 flex-1 items-center gap-3 rounded-xl border border-hairline bg-white px-4 focus-within:border-ink">
      <Search size={17} className="shrink-0 text-ink/60"/>
      <input ref={input} type="search" aria-label={placeholder} aria-keyshortcuts="Control+k Meta+k"
        placeholder={placeholder} value={value} onChange={event => change(event.target.value)}
        className="min-w-0 flex-1 bg-transparent text-base outline-none placeholder:text-ink/65 [&::-webkit-search-cancel-button]:hidden"/>
      {value ? (
        <button aria-label="Bersihkan pencarian" onClick={() => { change(""); input.current?.focus(); }} className="p-1">
          <X size={16}/>
        </button>
      ) : <kbd className="hidden shrink-0 rounded border border-hairline px-2 py-1 text-xs text-ink/60 lg:block">Ctrl K</kbd>}
    </div>
  );
}
