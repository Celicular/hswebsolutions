"use client";

const SectionTitle = ({ index, title, subtitle, center = false }) => {
  return (
    <div className={`mb-12 max-w-[640px] ${center ? "mx-auto text-center" : ""}`}>
      {index && (
        <span className="mb-2.5 block text-[0.8rem] font-semibold uppercase tracking-[0.08em] text-loud">
          {index.replace(/^\d+\s*\/\s*/, "")}
        </span>
      )}
      <h2 className="mb-3.5 text-[clamp(1.9rem,3.4vw,2.65rem)] font-bold leading-[1.15] text-ink-main">
        {title}
      </h2>
      {subtitle && <p className="text-base leading-[1.65] text-ink-muted">{subtitle}</p>}
    </div>
  );
};

export default SectionTitle;
