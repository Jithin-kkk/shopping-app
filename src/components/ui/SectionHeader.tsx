type SectionHeaderProps = {
  title: string;
  subtitle?: string;
  badge?: string;
};

function SectionHeader({ title, subtitle, badge }: SectionHeaderProps) {
  return (
    <div className="mb-6 max-w-3xl">
      <div className="flex items-center gap-3">
        {badge ? <span className="rounded-full bg-violet-500/15 px-3 py-1 text-xs uppercase tracking-[0.24em] text-violet-300">{badge}</span> : null}
        <p className="text-sm text-slate-400">Premium UX · Modern store</p>
      </div>
      <h2 className="mt-3 text-3xl font-semibold text-white sm:text-4xl">{title}</h2>
      {subtitle ? <p className="mt-3 text-base leading-7 text-slate-400">{subtitle}</p> : null}
    </div>
  );
}

export default SectionHeader;
