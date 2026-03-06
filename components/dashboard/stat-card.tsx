import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface StatCardProps {
  title: string;
  value: string;
  trend: string;
  trendType: "up" | "down";
  subtitle?: string;
  children?: React.ReactNode;
}

export function StatCard({
  title,
  value,
  trend,
  trendType,
  subtitle,
  children,
}: StatCardProps) {
  const isUp = trendType === "up";

  return (
    <Card className="bg-muted/30 p-6 rounded-xl border border-border flex flex-col">
      <div className="flex justify-between items-start mb-4">
        <p className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">
          {title}
        </p>
        <Badge
          variant={isUp ? "default" : "destructive"}
          className={`px-2 py-0.5 text-[10px] font-bold shadow-none ${isUp ? "bg-green-100 text-green-700 hover:bg-green-200 border-none" : "bg-red-100 text-red-700 hover:bg-red-200 border-none"}`}
        >
          {trend}
        </Badge>
      </div>
      <p className="text-3xl font-bold text-foreground">{value}</p>

      {children && (
        <div className="mt-4 flex-1 flex flex-col justify-end">{children}</div>
      )}

      {subtitle && (
        <p className="text-[11px] text-muted-foreground font-medium mt-2">
          {subtitle}
        </p>
      )}
    </Card>
  );
}
