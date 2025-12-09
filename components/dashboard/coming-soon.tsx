type ComingSoonProps = {
  title: string;
  description?: string;
};

export function ComingSoon({ title, description }: ComingSoonProps) {
  return (
    <div className="flex h-full flex-col items-start justify-center gap-3 rounded-2xl border border-dashed border-primary/30 bg-primary/5 px-6 py-10 text-left shadow-sm">
      <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
        Coming Soon
      </div>
      <h1 className="text-2xl font-semibold text-foreground">{title}</h1>
      <p className="max-w-xl text-sm text-muted-foreground">
        {description || 'This section is under construction. Check back soon for the full experience.'}
      </p>
    </div>
  );
}
