"use client";

import { useEffect, useState } from "react";

interface SidebarItem {
  icon: string;
  iconBg: string;
  filename: string;
  href?: string;
  download?: boolean;
  decorative?: boolean;
  hasThumb?: boolean;
}

const sidebarItems: SidebarItem[] = [
  { icon: "👤", iconBg: "bg-blue-50", filename: "profile.md", href: "#hero" },
  { icon: "🏷️", iconBg: "bg-amber-50", filename: "rates.json", decorative: true },
  { icon: "🤝", iconBg: "bg-green-50", filename: "clients.md", decorative: true },
  { icon: "🎬", iconBg: "bg-pink-50", filename: "my_work_reel.mp4", href: "#projects", hasThumb: true },
  { icon: "📚", iconBg: "bg-purple-50", filename: "technical_docs/", decorative: true },
  { icon: "💬", iconBg: "bg-teal-50", filename: "contact_form.html", href: "#contact" },
  { icon: "❓", iconBg: "bg-orange-50", filename: "ask_a_question.html", href: "#contact" },
  { icon: "⬇️", iconBg: "bg-indigo-50", filename: "download_cv.pdf", href: "/resume.pdf", download: true },
  { icon: "⚙️", iconBg: "bg-gray-100", filename: "portfolio_settings.sys", decorative: true },
];

const sectionIds = ["hero", "experience", "projects", "skills", "contact"];

export default function Sidebar() {
  const [activeSection, setActiveSection] = useState("hero");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: "-20% 0px -60% 0px" }
    );

    for (const id of sectionIds) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, []);

  const isActive = (href?: string) => {
    if (!href || !href.startsWith("#")) return false;
    return href.slice(1) === activeSection;
  };

  return (
    <aside className="w-[220px] bg-surface border-r border-border py-4 flex-shrink-0 sticky top-[52px] h-[calc(100vh-52px)] overflow-y-auto max-md:hidden">
      <div className="text-[10px] uppercase tracking-wider text-text-muted font-semibold px-4 mb-2">
        Files
      </div>

      {sidebarItems.map((item) => {
        const active = isActive(item.href);
        const Tag = item.href ? "a" : "div";
        const linkProps = item.href
          ? item.download
            ? { href: item.href, download: true }
            : { href: item.href }
          : {};

        return (
          <Tag
            key={item.filename}
            {...linkProps}
            className={`flex items-center gap-2.5 px-4 py-2 text-[13px] transition-colors ${
              item.decorative
                ? "cursor-default text-[#bbb]"
                : `cursor-pointer hover:bg-surface-hover border-l-2 ${
                    active
                      ? "border-accent text-text-primary font-medium"
                      : "border-transparent text-text-secondary"
                  }`
            }`}
          >
            <div
              className={`w-7 h-7 rounded-md flex items-center justify-center text-[15px] flex-shrink-0 ${item.iconBg}`}
            >
              {item.icon}
            </div>
            <div>
              <span className="font-mono text-xs">{item.filename}</span>
              {item.hasThumb && (
                <div className="mt-1 w-10 h-7 bg-[#1a1a2e] border-2 border-[#e94560] rounded text-[8px] text-[#e94560] font-bold flex items-center justify-center">
                  REEL
                </div>
              )}
            </div>
          </Tag>
        );
      })}

      <div className="h-px bg-border mx-4 my-3" />

      {/* Dark mode toggle - decorative for v1 */}
      <div className="flex items-center gap-2 px-4 py-2 text-xs text-text-muted">
        <div className="w-9 h-5 bg-[#ccc] rounded-full relative cursor-default">
          <div className="w-4 h-4 bg-white rounded-full absolute top-0.5 left-0.5 shadow-sm" />
        </div>
        <span>Dark mode</span>
      </div>
    </aside>
  );
}
