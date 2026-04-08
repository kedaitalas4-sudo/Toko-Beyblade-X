import { Package, XCircle, CheckCircle2 } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { formatCurrency } from "@/lib/format";
import type { Product } from "@workspace/api-client-react";

interface ProductCardProps {
  product: Product;
  onClick: (product: Product) => void;
}

export function ProductCard({ product, onClick }: ProductCardProps) {
  const isOutOfStock = product.stok === 0;

  return (
    <Card 
      onClick={() => !isOutOfStock && onClick(product)}
      className={`group relative overflow-hidden transition-all duration-300 border border-border/50 bg-card flex flex-col h-full
        ${isOutOfStock 
          ? "cursor-not-allowed opacity-50" 
          : "cursor-pointer hover:shadow-lg hover:-translate-y-1 hover:border-primary/30"
        }`}
      data-testid={`card-product-${product.id}`}
    >
      <div className={`absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 transition-opacity duration-500 pointer-events-none ${!isOutOfStock && "group-hover:opacity-100"}`} />
      
      <CardContent className="p-5 flex flex-col h-full gap-4 relative z-10">
        <div className="flex justify-between items-start gap-3">
          <Badge 
            variant="outline" 
            className="bg-background text-xs font-medium tracking-wide uppercase px-2 py-0.5 text-muted-foreground border-border"
          >
            {product.kondisi}
          </Badge>
          
          {isOutOfStock ? (
            <Badge variant="destructive" className="flex items-center gap-1 bg-destructive/10 text-destructive border-destructive/20 shadow-none px-2 py-0.5">
              <XCircle className="w-3 h-3" />
              <span className="text-xs font-semibold">Stok Habis</span>
            </Badge>
          ) : (
            <Badge variant="secondary" className="flex items-center gap-1 bg-green-500/10 text-green-700 dark:text-green-400 border-green-500/20 shadow-none px-2 py-0.5">
              <CheckCircle2 className="w-3 h-3" />
              <span className="text-xs font-semibold">Tersedia: {product.stok}</span>
            </Badge>
          )}
        </div>

        <div className="space-y-1.5 flex-1">
          <p className="text-xs font-mono text-muted-foreground tracking-wider">
            #{product.kode}
          </p>
          <h3 className="font-serif text-xl leading-tight text-foreground group-hover:text-primary transition-colors line-clamp-2">
            {product.nama}
          </h3>
          <p className="text-sm text-muted-foreground line-clamp-2 leading-relaxed">
            {product.deskripsi}
          </p>
        </div>

        <div className="mt-auto pt-4 border-t border-border/40">
          <div className="text-lg font-semibold tracking-tight text-foreground">
            {formatCurrency(product.harga)}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

export function ProductCardSkeleton() {
  return (
    <Card className="h-[220px] animate-pulse bg-muted/20 border-border/50">
      <CardContent className="p-5 flex flex-col h-full justify-between">
        <div className="flex justify-between">
          <div className="w-16 h-6 bg-muted rounded-full" />
          <div className="w-20 h-6 bg-muted rounded-full" />
        </div>
        <div className="space-y-2 mt-4">
          <div className="w-3/4 h-6 bg-muted rounded" />
          <div className="w-full h-4 bg-muted rounded" />
          <div className="w-2/3 h-4 bg-muted rounded" />
        </div>
        <div className="w-24 h-7 bg-muted rounded mt-auto" />
      </CardContent>
    </Card>
  );
}
