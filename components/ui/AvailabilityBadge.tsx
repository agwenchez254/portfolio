type AvailabilityBadgeProps = {
  label: string;
};

export function AvailabilityBadge({ label }: AvailabilityBadgeProps) {
  return (
    <span
      role="status"
      className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-surface/60 px-4 py-1.5 font-mono text-sm text-accent backdrop-blur"
    >
      <span className="relative flex h-2 w-2">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
        <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
      </span>
      {label}
      <span aria-hidden="true" className="animate-pulse">
        _
      </span>
    </span>
  );
}
