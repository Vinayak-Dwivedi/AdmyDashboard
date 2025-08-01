import { ArrowUpIcon, ArrowDownIcon } from "@heroicons/react/24/solid";

// Optionally extract this as a reusable glass panel wrapper
function GlassPanel({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`rounded-xl border border-white/10 bg-white/60
                  dark:bg-white/10 shadow-lg backdrop-blur-sm ${className}`}
    >
      {children}
    </div>
  );
}

type Card = {
  label: string;
  value: string;
  change: string;
  positive: boolean;
};

const cards: Card[] = [
  { label: "Revenue", value: "₹50,000", change: "+12%", positive: true },
  { label: "Users", value: "1,200", change: "-5%", positive: false },
  { label: "Conversions", value: "320", change: "+8%", positive: true },
  { label: "Growth", value: "18%", change: "+2%", positive: true },
];

export default function OverviewCards() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {cards.map((c) => (
        <GlassPanel
          key={c.label}
          className={`flex flex-col items-start p-6 
          hover:scale-[1.02] transition-transform duration-200
          border-l-4 ${c.positive ? "border-green-400" : "border-red-400"}`}
        >
          <span className="text-gray-500 dark:text-gray-300 font-medium">
            {c.label}
          </span>
          <span className="text-2xl font-extrabold mt-1 text-brand-dark dark:text-brand-light drop-shadow">
            {c.value}
          </span>
          <span
            className={`mt-2 flex items-center space-x-1 text-sm font-medium ${
              c.positive
                ? "text-green-600 dark:text-green-400"
                : "text-red-600 dark:text-red-400"
            }`}
          >
            {c.positive ? (
              <ArrowUpIcon className="w-4 h-4" />
            ) : (
              <ArrowDownIcon className="w-4 h-4" />
            )}
            <span>{c.change}</span>
          </span>
        </GlassPanel>
      ))}
    </div>
  );
}
