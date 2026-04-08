import { Card, CardContent } from "@/components/ui/card";
import { Package, Boxes } from "lucide-react";
import type { ProductSummary } from "@workspace/api-client-react";

interface SummaryStatsProps {
  summary?: ProductSummary;
  isLoading: boolean;
}

export function SummaryStats({ summary, isLoading }: SummaryStatsProps) {
  if (isLoading || !summary) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
        {[1, 2].map((i) => (
          <Card key={i} className="animate-pulse bg-muted/20 border-border/50">
            <CardContent className="p-6">
              <div className="w-8 h-8 bg-muted rounded-lg mb-4" />
              <div className="w-24 h-4 bg-muted rounded mb-2" />
              <div className="w-16 h-8 bg-muted rounded" />
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }

  const stats = [
    {
      title: "Total Produk",
      value: summary.totalProducts.toString(),
      icon: Package,
      color: "text-blue-400",
      bgColor: "bg-blue-900/30",
      borderColor: "border-blue-800/50"
    },
    {
      title: "Total Stok",
      value: summary.totalStock.toString(),
      icon: Boxes,
      color: "text-green-400",
      bgColor: "bg-green-900/30",
      borderColor: "border-green-800/50"
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
      {stats.map((stat, idx) => (
        <Card key={idx} className="overflow-hidden border-border/50 bg-card/60 backdrop-blur-sm shadow-sm hover:shadow-md transition-shadow">
          <CardContent className="p-5 flex items-center gap-4">
            <div className={`p-3 rounded-xl ${stat.bgColor} ${stat.borderColor} border`}>
              <stat.icon className={`w-6 h-6 ${stat.color}`} />
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground">{stat.title}</p>
              <h4 className="text-2xl font-bold tracking-tight text-foreground">{stat.value}</h4>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
