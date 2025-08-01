export default function GlassPanel({
  className = "",
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className={`rounded-xl border border-white/10 bg-white/70 dark:bg-gray-800/60 shadow-lg backdrop-blur-sm ${className}`}
    >
      {children}
    </div>
  );
}
