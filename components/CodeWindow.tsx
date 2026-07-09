/* Hero visual: an editor window with the developer "profile" as code.
   Syntax colors are scoped to this window only — it depicts an editor. */
export default function CodeWindow() {
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface/90 shadow-[0_20px_70px_-20px_rgba(0,0,0,0.6)] backdrop-blur">
      <div className="flex items-center gap-3 border-b border-line bg-elev px-4 py-3">
        <span className="flex gap-1.5" aria-hidden>
          <i className="h-3 w-3 rounded-full bg-[#ff5f57]" />
          <i className="h-3 w-3 rounded-full bg-[#febc2e]" />
          <i className="h-3 w-3 rounded-full bg-[#28c840]" />
        </span>
        <span className="font-mono text-xs text-muted">developer.ts</span>
      </div>
      <pre className="overflow-x-auto p-5 font-mono text-[13px] leading-7 sm:text-sm">
        <code>
          <span className="text-violet-300">const</span>{" "}
          <span className="text-sky-300">developer</span>{" "}
          <span className="text-muted">=</span>{" "}
          <span className="text-muted">{"{"}</span>
          {"\n"}
          {"  "}name<span className="text-muted">:</span>{" "}
          <span className="text-emerald-300">&quot;Abduvoris Gayratov&quot;</span>
          <span className="text-muted">,</span>
          {"\n"}
          {"  "}role<span className="text-muted">:</span>{" "}
          <span className="text-emerald-300">&quot;Full-Stack Developer&quot;</span>
          <span className="text-muted">,</span>
          {"\n"}
          {"  "}stack<span className="text-muted">:</span>{" "}
          <span className="text-muted">[</span>
          <span className="text-emerald-300">&quot;React&quot;</span>
          <span className="text-muted">,</span>{" "}
          <span className="text-emerald-300">&quot;Next.js&quot;</span>
          <span className="text-muted">,</span>{" "}
          <span className="text-emerald-300">&quot;TypeScript&quot;</span>
          <span className="text-muted">],</span>
          {"\n"}
          {"  "}backend<span className="text-muted">:</span>{" "}
          <span className="text-muted">[</span>
          <span className="text-emerald-300">&quot;Supabase&quot;</span>
          <span className="text-muted">,</span>{" "}
          <span className="text-emerald-300">&quot;Railway&quot;</span>
          <span className="text-muted">],</span>
          {"\n"}
          {"  "}languages<span className="text-muted">:</span>{" "}
          <span className="text-muted">[</span>
          <span className="text-emerald-300">&quot;uz&quot;</span>
          <span className="text-muted">,</span>{" "}
          <span className="text-emerald-300">&quot;ru&quot;</span>
          <span className="text-muted">,</span>{" "}
          <span className="text-emerald-300">&quot;en&quot;</span>
          <span className="text-muted">],</span>
          {"\n"}
          {"  "}shippedProjects<span className="text-muted">:</span>{" "}
          <span className="text-amber-300">3</span>
          <span className="text-muted">,</span>
          {"\n"}
          {"  "}openToWork<span className="text-muted">:</span>{" "}
          <span className="text-sky-300">true</span>
          <span className="text-muted">,</span>
          {"\n"}
          <span className="text-muted">{"}"};</span>
        </code>
      </pre>
    </div>
  );
}
