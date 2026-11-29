export default function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="max-w-2xl">
      {eyebrow ? (
        <p className="mb-3 font-mono text-xs uppercase tracking-[0.22em] text-[#c4b5fd]">
          {eyebrow}
        </p>
      ) : null}
      <h2 className="bg-gradient-to-r from-white via-slate-200 to-violet-400 bg-clip-text text-4xl font-semibold tracking-tight text-transparent md:bg-none md:bg-clip-border md:text-[#f4f4f5]">
        {title}
      </h2>
      <div className="mt-4 h-1 w-10 rounded-full bg-[#8b5cf6]" />
      {description ? (
        <p className="mt-4 text-base leading-relaxed text-[#a1a1aa] md:text-lg">
          {description}
        </p>
      ) : null}
    </div>
  );
}
