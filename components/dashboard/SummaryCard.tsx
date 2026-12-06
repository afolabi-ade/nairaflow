
type SummaryCardProps = {
  title: string;
  value: string;
  variant?: "dark" | "income" | "expense";
  icon?: string;
  description?: string;
  children?: React.ReactNode;
};

const variantStyles = {
  dark: {
    card: "bg-slate-950 text-white",
    title: "text-slate-300",
    value: "text-white",
    icon: "bg-white/10 text-white",
    description: "text-emerald-300",
  },
  income: {
    card: "border border-slate-200 bg-white",
    title: "text-slate-500",
    value: "text-slate-900",
    icon: "bg-emerald-50 text-emerald-700",
    description: "text-emerald-700",
  },
  expense: {
    card: "border border-slate-200 bg-white",
    title: "text-slate-500",
    value: "text-slate-900",
    icon: "bg-rose-50 text-rose-700",
    description: "text-slate-500",
  },
};

export default function SummaryCard({
  title,
  value,
  variant = "income",
  icon,
  description,
  children,
}: SummaryCardProps) {
  const styles = variantStyles[variant];

  return (
    <div className={`rounded-2xl p-6 shadow-sm ${styles.card}`}>
      <div className="flex items-center justify-between">
        <p className={`text-sm ${styles.title}`}>{title}</p>

        {icon && (
          <span
            className={`flex h-10 w-10 items-center justify-center rounded-xl text-xl ${styles.icon}`}
          >
            {icon}
          </span>
        )}
      </div>

      <p className={`mt-6 text-2xl font-bold ${styles.value}`}>
        {value}
      </p>

      {description && (
        <p className={`mt-2 text-sm ${styles.description}`}>
          {description}
        </p>
      )}

      {children}
    </div>
  );
}
