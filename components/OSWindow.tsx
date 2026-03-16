interface OSWindowProps {
  title: string;
  sectionId: string;
  sectionLabel: string;
  children: React.ReactNode;
}

export default function OSWindow({
  title,
  sectionId,
  sectionLabel,
  children,
}: OSWindowProps) {
  return (
    <section id={sectionId} className="mb-7 scroll-mt-16">
      <div className="text-[10px] uppercase tracking-[2px] font-bold text-section-label mb-3">
        {sectionLabel}
      </div>
      <div className="bg-surface rounded-xl shadow-[0_8px_32px_rgba(0,0,0,0.12),0_2px_8px_rgba(0,0,0,0.06),inset_0_1px_0_rgba(255,255,255,0.8)] overflow-hidden">
        <div className="bg-gradient-to-b from-titlebar-start to-titlebar-end px-4 py-2.5 flex items-center gap-2 border-b border-border text-[13px] font-semibold text-text-secondary">
          <div className="flex gap-1.5">
            <div className="w-3 h-3 rounded-full bg-dot-red border border-black/10" />
            <div className="w-3 h-3 rounded-full bg-dot-yellow border border-black/10" />
            <div className="w-3 h-3 rounded-full bg-dot-green border border-black/10" />
          </div>
          <span>{title}</span>
        </div>
        <div className="p-7">{children}</div>
      </div>
    </section>
  );
}
