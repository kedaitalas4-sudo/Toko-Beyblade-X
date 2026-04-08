import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
  SheetClose,
} from "@/components/ui/sheet";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Package, X, Tag, Info, Box, MessageCircle } from "lucide-react";
import { formatCurrency } from "@/lib/format";
import type { Product } from "@workspace/api-client-react";

interface ProductDetailSheetProps {
  product: Product | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function ProductDetailSheet({ product, open, onOpenChange }: ProductDetailSheetProps) {
  if (!product) return null;

  const isOutOfStock = product.stok === 0;

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="w-full sm:max-w-md md:max-w-lg overflow-y-auto border-l-border bg-card p-0 sm:p-0">
        <div className="sticky top-0 z-20 flex items-center justify-between border-b border-border/50 bg-background/80 backdrop-blur-md px-6 py-4">
          <h2 className="text-sm font-semibold tracking-wide uppercase text-muted-foreground flex items-center gap-2">
            <Tag className="w-4 h-4" />
            Detail Produk
          </h2>
          <SheetClose asChild>
            <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full -mr-2">
              <X className="w-4 h-4" />
              <span className="sr-only">Close</span>
            </Button>
          </SheetClose>
        </div>

        <div className="p-6 space-y-8">
          <div className="space-y-4">
            <div className="flex flex-wrap gap-2">
              <Badge variant="outline" className="text-sm px-3 py-1 bg-background">
                {product.kondisi}
              </Badge>
              {isOutOfStock ? (
                <Badge variant="destructive" className="text-sm px-3 py-1 shadow-none bg-destructive/10 text-destructive border-destructive/20 hover:bg-destructive/20">
                  Stok Habis
                </Badge>
              ) : (
                <Badge variant="secondary" className="text-sm px-3 py-1 shadow-none bg-green-500/10 text-green-700 dark:text-green-400 border-green-500/20 hover:bg-green-500/20">
                  Tersedia: {product.stok} unit
                </Badge>
              )}
            </div>
            
            <h1 className="font-serif text-3xl font-bold text-foreground leading-tight">
              {product.nama}
            </h1>
            
            <div className="text-3xl font-semibold tracking-tight text-primary">
              {formatCurrency(product.harga)}
            </div>
          </div>

          <div className="h-px w-full bg-border/50" />

          <div className="space-y-4">
            <h3 className="font-semibold text-foreground flex items-center gap-2">
              <Info className="w-4 h-4 text-muted-foreground" />
              Deskripsi
            </h3>
            <p className="text-muted-foreground leading-relaxed whitespace-pre-wrap">
              {product.deskripsi}
            </p>
          </div>
          
          <div className="rounded-xl border border-border/50 bg-muted/20 p-5 space-y-3">
            <h3 className="font-semibold text-foreground flex items-center gap-2">
              <Box className="w-4 h-4 text-muted-foreground" />
              Informasi Tambahan
            </h3>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <span className="text-muted-foreground block mb-1">Kode Barang</span>
                <span className="font-mono font-medium text-foreground">#{product.kode}</span>
              </div>
              <div>
                <span className="text-muted-foreground block mb-1">Kondisi</span>
                <span className="font-medium text-foreground">{product.kondisi}</span>
              </div>
              <div>
                <span className="text-muted-foreground block mb-1">Sisa Stok</span>
                <span className="font-medium text-foreground">{product.stok} unit</span>
              </div>
            </div>
          </div>
          <div className="rounded-xl border border-green-500/30 bg-green-500/5 p-5 space-y-4">
            <p className="text-sm text-muted-foreground leading-relaxed text-center">
              Untuk Informasi Lebih Lanjut, Seperti Menanyakan Ketersediaan Barang dan Kondisi Barang Bisa Klik Tombol di Bawah ini
            </p>
            <a
              href={`https://wa.me/6289670282733?text=Halo%20kak%2C%20saya%20ingin%20menanyakan%20info%20lebih%20lanjut%20mengenai%20barang%20berikut%3A%0A%0ANama%20%3A%20${encodeURIComponent(product.nama)}%0AKode%20%3A%20${encodeURIComponent(product.kode)}%0AKondisi%20%3A%20${encodeURIComponent(product.kondisi)}%0AHarga%20%3A%20${encodeURIComponent(formatCurrency(product.harga))}`}
              target="_blank"
              rel="noopener noreferrer"
              className="block"
              data-testid="button-whatsapp"
            >
              <Button className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold gap-2 h-11">
                <MessageCircle className="w-5 h-5" />
                Hubungi via WhatsApp
              </Button>
            </a>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
