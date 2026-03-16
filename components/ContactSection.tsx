import OSWindow from "./OSWindow";

export default function ContactSection() {
  return (
    <OSWindow title="contact_form.html" sectionId="contact" sectionLabel="// contact">
      <div className="text-center py-6">
        <div className="text-2xl mb-2">📧</div>
        <h2 className="text-lg font-bold text-text-primary mb-1">
          Let&apos;s work together
        </h2>
        <p className="text-sm text-text-muted mb-5">
          jozefneelamkavil2003@gmail.com
        </p>
        <div className="flex gap-3 justify-center flex-wrap">
          <a
            href="mailto:jozefneelamkavil2003@gmail.com"
            className="bg-accent text-white px-5 py-2.5 rounded-lg font-semibold text-sm shadow-[0_2px_8px_var(--accent-shadow)] hover:brightness-110 transition"
          >
            Send Email
          </a>
          <a
            href="https://linkedin.com/in/jozef-neelamkavil"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-surface-hover text-text-secondary border border-border px-5 py-2.5 rounded-lg font-semibold text-sm hover:bg-border transition"
          >
            LinkedIn
          </a>
          <a
            href="https://github.com/jzf21"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-surface-hover text-text-secondary border border-border px-5 py-2.5 rounded-lg font-semibold text-sm hover:bg-border transition"
          >
            GitHub
          </a>
        </div>
      </div>
    </OSWindow>
  );
}
