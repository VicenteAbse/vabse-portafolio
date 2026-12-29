import type { ReactNode } from "react";

// Ventana de navegador que enmarca una captura de escritorio.
export function BrowserFrame({ host, children }: { host?: string; children: ReactNode }) {
  return (
    <div className="overflow-hidden rounded-xl border border-border bg-background shadow-2xl shadow-black/50">
      <div className="flex min-h-9 items-center gap-1.5 border-b border-border px-3 py-2">
        <span className="size-2.5 rounded-full bg-white/15" />
        <span className="size-2.5 rounded-full bg-white/15" />
        <span className="size-2.5 rounded-full bg-white/15" />
        {host && <span className="mx-auto rounded-md bg-white/5 px-3 py-0.5 font-mono text-[11px] text-muted">{host}</span>}
      </div>
      <div className="overflow-hidden">{children}</div>
    </div>
  );
}
