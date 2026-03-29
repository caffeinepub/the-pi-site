interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  tag?: string;
}

export default function SectionHeader({
  title,
  subtitle,
  tag,
}: SectionHeaderProps) {
  return (
    <div className="mb-8">
      {tag && (
        <span className="inline-block bg-primary/10 text-primary text-xs font-semibold px-3 py-1 rounded-full mb-3">
          {tag}
        </span>
      )}
      <h2 className="text-2xl md:text-3xl font-bold text-foreground">
        {title}
      </h2>
      {subtitle && (
        <p className="text-muted-foreground mt-2 text-base leading-relaxed max-w-2xl">
          {subtitle}
        </p>
      )}
      <div className="mt-3 flex items-center gap-2">
        <div className="h-1 w-8 bg-primary rounded-full" />
        <div className="h-1 w-4 bg-primary/30 rounded-full" />
      </div>
    </div>
  );
}
