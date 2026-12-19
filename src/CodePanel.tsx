import { useEffect, useState } from "react";
import hljs from "highlight.js/lib/core";
import typescript from "highlight.js/lib/languages/typescript";
import "highlight.js/styles/github-dark.css";
import { getSource } from "./source";

hljs.registerLanguage("typescript", typescript);

export default function CodePanel({ path }: { path: string }) {
  const [html, setHtml] = useState("");
  useEffect(() => {
    let active = true;
    getSource(path).then(source => {
      if (active) setHtml(hljs.highlight(source, { language: "typescript" }).value);
    }).catch(() => { if (active) setHtml("Kode gagal dimuat. Coba buka kembali tab Code."); });
    return () => { active = false; };
  }, [path]);
  return html ? (
    <pre className="max-h-[74dvh] overflow-auto bg-[#0d1117]">
      <code className="hljs text-[13px] leading-6" dangerouslySetInnerHTML={{ __html: html }}/>
    </pre>
  ) : <div className="vault-loading">Memuat kode…</div>;
}
