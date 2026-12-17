type SectionLabelProps = {
  index: string;
  children: React.ReactNode;
};

/** Small numbered label shown above each section heading, e.g. "01 — About". */
export default function SectionLabel({ index, children }: SectionLabelProps) {
  return (
    <p className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.25em] text-mute">
      <span className="text-accent">{index}</span>
      <span aria-hidden className="h-px w-10 bg-line" />
      {children}
    </p>
  );
}
