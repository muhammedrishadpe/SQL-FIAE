"use client";
const KW = new Set(("select from where and or not in is null like between order by group having asc desc limit offset insert into values update set delete create table primary key foreign references join inner left right full outer cross on as distinct union all exists case when then else end drop alter add column integer text real default unique check if pragma constraint view index").split(" "));
const FN = new Set("count sum avg min max upper lower length round coalesce substr date strftime ifnull abs".split(" "));

function esc(s: string) {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

export function highlight(sql: string): string {
  return sql.replace(/(--[^\n]*)|('(?:[^']|'')*'?)|(\b\d+(?:\.\d+)?\b)|([A-Za-zÄÖÜäöüß_][\wÄÖÜäöüß]*)|([^A-Za-zÄÖÜäöüß_'\d-]+|-)/g,
    (m, com, str, num, word) => {
      if (com) return `<span class="tok-com">${esc(com)}</span>`;
      if (str) return `<span class="tok-str">${esc(str)}</span>`;
      if (num) return `<span class="tok-num">${num}</span>`;
      if (word) {
        const w = word.toLowerCase();
        if (KW.has(w)) return `<span class="tok-kw">${word}</span>`;
        if (FN.has(w)) return `<span class="tok-fn">${word}</span>`;
      }
      return esc(m);
    });
}

type Props = {
  value: string;
  onChange: (v: string) => void;
  onRun?: () => void;
  rows?: number;
  plain?: boolean; // Prüfungsmodus: keine Hervorhebung, wie auf Papier
  placeholder?: string;
};

export function SqlEditor({ value, onChange, onRun, rows = 8, plain, placeholder }: Props) {
  // pre und textarea liegen in derselben Grid-Zelle, damit Zeilenumbrüche immer übereinstimmen
  const shared = "col-start-1 row-start-1 m-0 w-full whitespace-pre-wrap break-words p-4 font-mono text-base leading-6 sm:text-[13.5px]";

  const onKey = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
      e.preventDefault();
      onRun?.();
    } else if (e.key === "Tab") {
      e.preventDefault();
      const t = e.currentTarget;
      const { selectionStart: s, selectionEnd: en } = t;
      onChange(value.slice(0, s) + "  " + value.slice(en));
      requestAnimationFrame(() => t.setSelectionRange(s + 2, s + 2));
    }
  };

  return (
    <div
      translate="no"
      className="notranslate grid grid-cols-1 max-h-[480px] overflow-auto rounded-xl border border-slate-200 bg-slate-50 focus-within:border-brand-400 focus-within:ring-4 focus-within:ring-brand-500/10 dark:border-white/10 dark:bg-[#0a0c16]"
      style={{ minHeight: `calc(${rows} * 1.5rem + 2rem)` }}
    >
      <pre translate="no" aria-hidden className={`${shared} pointer-events-none text-slate-800 dark:text-slate-200 ${plain ? "invisible" : ""}`}
        dangerouslySetInnerHTML={{ __html: highlight(value) + "\n" }} />
      <textarea
        value={value}
        placeholder={placeholder}
        spellCheck={false}
        autoComplete="off"
        autoCorrect="off"
        autoCapitalize="off"
        aria-label="SQL-Editor"
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={onKey}
        className={`${shared} block resize-none overflow-hidden bg-transparent outline-none placeholder:text-slate-400 ${
          plain ? "text-slate-800 dark:text-slate-100" : "text-transparent caret-brand-500 selection:bg-brand-500/30 [-webkit-text-fill-color:transparent]"
        }`}
      />
    </div>
  );
}
