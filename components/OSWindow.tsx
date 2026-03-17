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
        {/* Title bar */}
        <div className="bg-gradient-to-b from-titlebar-start to-titlebar-end px-3 py-2 flex items-center border-b border-border">
          <div className="flex items-center gap-1 text-text-muted">
            <svg
              width="14"
              height="16"
              viewBox="0 0 14 16"
              fill="currentColor"
              className="opacity-40"
            >
              <path d="M1.5 0A1.5 1.5 0 000 1.5v13A1.5 1.5 0 001.5 16h11a1.5 1.5 0 001.5-1.5V5.414a1.5 1.5 0 00-.44-1.06L9.647.44A1.5 1.5 0 008.586 0H1.5z" />
              <path
                d="M9 0v4.5A1.5 1.5 0 0010.5 6H14"
                fill="none"
                stroke="white"
                strokeWidth="1"
              />
            </svg>
            <svg
              width="8"
              height="8"
              viewBox="0 0 8 8"
              fill="currentColor"
              className="opacity-35"
            >
              <path d="M2 3l2 2.5L6 3" />
            </svg>
          </div>
          <div className="flex-1 flex items-center justify-center gap-1">
            <span className="text-[13px] font-medium text-text-secondary">
              {title}
            </span>
            <svg
              width="8"
              height="8"
              viewBox="0 0 8 8"
              fill="currentColor"
              className="text-text-muted opacity-50"
            >
              <path d="M2 3l2 2.5L6 3" />
            </svg>
          </div>
          <div className="flex items-center gap-2.5 text-text-muted">
            <svg width="10" height="2" viewBox="0 0 10 2" className="opacity-40">
              <rect width="10" height="1.5" rx="0.75" fill="currentColor" />
            </svg>
            <svg
              width="10"
              height="10"
              viewBox="0 0 10 10"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.2"
              className="opacity-40"
            >
              <rect x="1" y="1" width="8" height="8" rx="1" />
            </svg>
            <svg
              width="10"
              height="10"
              viewBox="0 0 10 10"
              stroke="currentColor"
              strokeWidth="1.4"
              className="opacity-40"
            >
              <path d="M2 2l6 6M8 2l-6 6" />
            </svg>
          </div>
        </div>

        {/* Toolbar */}
        <div
          className="hidden sm:flex bg-gradient-to-b from-titlebar-start/70 to-titlebar-end px-3 py-1.5 items-center gap-1 border-b border-border text-text-muted"
          aria-hidden="true"
        >
          {/* Navigation arrows */}
          <div className="flex items-center">
            <div className="p-1 rounded hover:bg-black/5 cursor-default">
              <svg
                width="14"
                height="14"
                viewBox="0 0 14 14"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M4.5 8.5C4.5 8.5 5.5 4 9 3.5" />
                <path d="M6 2.5L9.5 3.5L8.5 7" />
              </svg>
            </div>
            <div className="p-1 rounded hover:bg-black/5 cursor-default">
              <svg
                width="14"
                height="14"
                viewBox="0 0 14 14"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M9.5 8.5C9.5 8.5 8.5 4 5 3.5" />
                <path d="M8 2.5L4.5 3.5L5.5 7" />
              </svg>
            </div>
            <div className="p-1 rounded hover:bg-black/5 cursor-default">
              <svg
                width="14"
                height="14"
                viewBox="0 0 14 14"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M2.5 7a4.5 4.5 0 018.4-2.2" />
                <path d="M11.5 7a4.5 4.5 0 01-8.4 2.2" />
                <path d="M11 2.5v2.5h-2.5" />
                <path d="M3 11.5V9h2.5" />
              </svg>
            </div>
          </div>

          <div className="w-px h-4 bg-border mx-1" />

          {/* Zoom dropdown */}
          <div className="flex items-center gap-1 px-2 py-0.5 rounded border border-border/60 cursor-default hover:bg-black/5">
            <span className="text-[11px] text-text-secondary">Zoom</span>
            <svg
              width="8"
              height="8"
              viewBox="0 0 8 8"
              fill="currentColor"
              className="opacity-40"
            >
              <path d="M2 3l2 2.5L6 3" />
            </svg>
          </div>

          <div className="w-px h-4 bg-border mx-1" />

          {/* Bold, Italic, Strikethrough */}
          <div className="flex items-center">
            <div className="w-6 h-6 rounded flex items-center justify-center hover:bg-black/5 cursor-default text-[12px] font-bold text-text-secondary">
              B
            </div>
            <div className="w-6 h-6 rounded flex items-center justify-center hover:bg-black/5 cursor-default text-[12px] italic text-text-secondary">
              I
            </div>
            <div className="w-6 h-6 rounded flex items-center justify-center hover:bg-black/5 cursor-default text-[12px] text-text-secondary">
              <span className="underline decoration-1 underline-offset-2">U</span>
            </div>
          </div>

          <div className="w-px h-4 bg-border mx-1" />

          {/* Font dropdown */}
          <div className="flex items-center gap-1 px-2 py-0.5 rounded border border-border/60 cursor-default hover:bg-black/5">
            <span className="text-[11px] text-text-secondary">Font</span>
            <svg
              width="8"
              height="8"
              viewBox="0 0 8 8"
              fill="currentColor"
              className="opacity-40"
            >
              <path d="M2 3l2 2.5L6 3" />
            </svg>
          </div>

          <div className="w-px h-4 bg-border mx-1" />

          {/* Text alignment */}
          <div className="flex items-center">
            <div className="w-6 h-6 rounded flex items-center justify-center hover:bg-black/5 cursor-default">
              <svg width="12" height="10" viewBox="0 0 12 10" stroke="currentColor" strokeWidth="1.3">
                <line x1="0" y1="1" x2="12" y2="1" />
                <line x1="0" y1="4" x2="8" y2="4" />
                <line x1="0" y1="7" x2="10" y2="7" />
                <line x1="0" y1="10" x2="6" y2="10" />
              </svg>
            </div>
            <div className="w-6 h-6 rounded flex items-center justify-center hover:bg-black/5 cursor-default">
              <svg width="12" height="10" viewBox="0 0 12 10" stroke="currentColor" strokeWidth="1.3">
                <line x1="0" y1="1" x2="12" y2="1" />
                <line x1="2" y1="4" x2="10" y2="4" />
                <line x1="1" y1="7" x2="11" y2="7" />
                <line x1="3" y1="10" x2="9" y2="10" />
              </svg>
            </div>
            <div className="w-6 h-6 rounded flex items-center justify-center hover:bg-black/5 cursor-default">
              <svg width="12" height="10" viewBox="0 0 12 10" stroke="currentColor" strokeWidth="1.3">
                <line x1="0" y1="1" x2="12" y2="1" />
                <line x1="4" y1="4" x2="12" y2="4" />
                <line x1="2" y1="7" x2="12" y2="7" />
                <line x1="6" y1="10" x2="12" y2="10" />
              </svg>
            </div>
            <div className="w-6 h-6 rounded flex items-center justify-center hover:bg-black/5 cursor-default">
              <svg width="12" height="10" viewBox="0 0 12 10" stroke="currentColor" strokeWidth="1.3">
                <line x1="0" y1="1" x2="12" y2="1" />
                <line x1="0" y1="4" x2="12" y2="4" />
                <line x1="0" y1="7" x2="12" y2="7" />
                <line x1="0" y1="10" x2="12" y2="10" />
              </svg>
            </div>
          </div>

          <div className="w-px h-4 bg-border mx-1" />

          {/* Link and comment */}
          <div className="flex items-center">
            <div className="w-6 h-6 rounded flex items-center justify-center hover:bg-black/5 cursor-default">
              <svg
                width="14"
                height="14"
                viewBox="0 0 14 14"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.3"
                strokeLinecap="round"
              >
                <path d="M6 8l2-2" />
                <path d="M7.5 5.5l.94-.94a2.12 2.12 0 013 3l-.94.94" />
                <path d="M6.5 8.5l-.94.94a2.12 2.12 0 01-3-3l.94-.94" />
              </svg>
            </div>
            <div className="w-6 h-6 rounded flex items-center justify-center hover:bg-black/5 cursor-default">
              <svg
                width="14"
                height="14"
                viewBox="0 0 14 14"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.3"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M2.5 3h9a.5.5 0 01.5.5v6a.5.5 0 01-.5.5H5.5L3 12V10h-.5a.5.5 0 01-.5-.5v-6a.5.5 0 01.5-.5z" />
              </svg>
            </div>
          </div>

          <div className="flex-1" />

          {/* Search and settings */}
          <div className="flex items-center">
            <div className="w-6 h-6 rounded flex items-center justify-center hover:bg-black/5 cursor-default">
              <svg
                width="14"
                height="14"
                viewBox="0 0 14 14"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.3"
                strokeLinecap="round"
              >
                <circle cx="6" cy="6" r="3.5" />
                <path d="M9 9l2.5 2.5" />
              </svg>
            </div>
            <div className="w-6 h-6 rounded flex items-center justify-center hover:bg-black/5 cursor-default">
              <svg
                width="14"
                height="14"
                viewBox="0 0 14 14"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.3"
                strokeLinecap="round"
              >
                <circle cx="7" cy="7" r="2" />
                <path d="M7 1.5v1.5M7 11v1.5M1.5 7H3M11 7h1.5M3.1 3.1l1 1M9.9 9.9l1 1M10.9 3.1l-1 1M4.1 9.9l-1 1" />
              </svg>
            </div>
          </div>

          {/* CTA button */}
          <div className="bg-accent text-white text-[11px] font-semibold px-3 py-1 rounded-full ml-1.5 cursor-default whitespace-nowrap">
            Get started – free
          </div>
        </div>

        <div className="p-7">{children}</div>
      </div>
    </section>
  );
}
