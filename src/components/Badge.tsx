interface BadgeProps {
  icon: string;
  title: string;
  description: string;
  unlocked: boolean;
}

export default function Badge({ icon, title, description, unlocked }: BadgeProps) {
  return (
    <div
      className={`flex items-center gap-2.5 p-3 rounded-xl bg-white border transition-all ${
        unlocked
          ? 'border-[var(--accent-soft-gold)] shadow-sm'
          : 'border-[var(--border)] opacity-40 grayscale'
      }`}
    >
      <div
        className={`w-9 h-9 min-w-9 rounded-full flex items-center justify-center text-lg ${
          unlocked ? 'bg-[var(--accent-soft-gold)]' : 'bg-[var(--secondary-cream)]'
        }`}
      >
        {icon}
      </div>
      <div className="flex flex-col min-w-0">
        <span className="text-[13px] font-semibold text-[var(--text-charcoal)]">{title}</span>
        <span className="text-[11px] text-[var(--text-muted)] leading-tight">{description}</span>
      </div>
    </div>
  );
}
