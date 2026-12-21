import { LucideIcon } from "lucide-react";

interface StatCardProps {
  value: string;
  label: string;
  icon: LucideIcon;
}

export function StatCard({ value, label, icon: Icon }: StatCardProps) {
  return (
    <div
      className="stat-card glass rounded-xl p-5 border hover:border-violet-500/40 transition-colors duration-300 group"
      style={{ borderColor: "var(--border-color)" }}
    >
      <div className="flex items-start justify-between mb-2">
        <span className="text-3xl font-black text-gradient">{value}</span>
        <Icon
          size={18}
          className="opacity-40 group-hover:opacity-70 transition-opacity"
          style={{ color: "var(--accent-cyan)" }}
        />
      </div>
      <p className="text-sm" style={{ color: "var(--text-muted)" }}>{label}</p>
    </div>
  );
}
