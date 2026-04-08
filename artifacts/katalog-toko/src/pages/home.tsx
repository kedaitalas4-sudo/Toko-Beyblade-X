import { useState } from "react";
import { useListProducts, useGetProductsSummary, getListProductsQueryKey, getGetProductsSummaryQueryKey, type Product } from "@workspace/api-client-react";
import { Search } from "lucide-react";
import logoImg from "@assets/beyblader_lpg_logo_1775634907983.png";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ProductCard, ProductCardSkeleton } from "@/components/product-card";
import { ProductDetailSheet } from "@/components/product-detail-sheet";
import { SummaryStats } from "@/components/summary-stats";
import { useDebounce } from "@/hooks/use-debounce";

export default function Home() {
  const [searchTerm, setSearchTerm] = useState("");
  const debouncedSearch = useDebounce(searchTerm, 300);
  const [kondisi, setKondisi] = useState<string>("Semua");
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const queryParams = {
    ...(debouncedSearch ? { search: debouncedSearch } : {}),
    ...(kondisi !== "Semua" ? { kondisi } : {})
  };

  const { data: summaryData, isLoading: isLoadingSummary } = useGetProductsSummary({
    query: {
      queryKey: getGetProductsSummaryQueryKey()
    }
  });

  const { data: listData, isLoading: isLoadingProducts } = useListProducts(queryParams, {
    query: {
      queryKey: getListProductsQueryKey(queryParams)
    }
  });

  const products = listData?.products || [];
  const hasProducts = products.length > 0;

  return (
    <div className="min-h-screen bg-background">
      <div className="bg-card border-b border-border sticky top-0 z-30 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img src={logoImg} alt="Beyblade X Lampung Logo" className="w-11 h-11 rounded-full object-cover" />
            <h1 className="font-serif text-2xl font-bold tracking-tight text-primary">Katalog Toko</h1>
          </div>
          <div className="hidden sm:block text-sm font-medium text-muted-foreground">
            Beyblade X Lampung Marketplace
          </div>
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h2 className="text-3xl font-serif font-bold text-foreground mb-2">Jelajahi Koleksi Kami</h2>
          <p className="text-muted-foreground">Legenda tidak dilahirkan… mereka ditempa di arena!<br /><br />Dengan Beyblade X, rasakan sensasi pertarungan sesungguhnya!<br />Spin cepat, serangan brutal, dan strategi tanpa batas!<br /><br />Bersiaplah untuk menguasai arena dan ukir namamu sebagai juara!<br />LET IT RIP!!!</p>
        </div>

        <SummaryStats summary={summaryData} isLoading={isLoadingSummary} />

        <div className="flex flex-col sm:flex-row gap-4 items-center justify-between mb-8 bg-card p-2 rounded-xl border border-border/50 shadow-sm">
          <div className="relative w-full sm:max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input 
              type="search" 
              placeholder="Cari nama barang..." 
              className="w-full pl-9 border-transparent focus-visible:ring-primary focus-visible:border-primary bg-muted/30"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              data-testid="input-search"
            />
          </div>
          
          <div className="flex items-center gap-2 w-full sm:w-auto overflow-x-auto">
            <div className="bg-muted/50 p-1 rounded-lg flex gap-1 min-w-max">
              {["Semua", "New Sealed", "New Unsealed", "Light Used", "Hard Used"].map((k) => (
                <button
                  key={k}
                  onClick={() => setKondisi(k)}
                  className={`px-3 py-1.5 text-sm font-medium rounded-md transition-all whitespace-nowrap
                    ${kondisi === k 
                      ? "bg-background text-foreground shadow-sm ring-1 ring-border/50" 
                      : "text-muted-foreground hover:text-foreground hover:bg-background/50"
                    }`}
                  data-testid={`filter-${k.toLowerCase().replace(/\s+/g, "-")}`}
                >
                  {k}
                </button>
              ))}
            </div>
          </div>
        </div>

        {isLoadingProducts ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {[...Array(8)].map((_, i) => (
              <ProductCardSkeleton key={i} />
            ))}
          </div>
        ) : hasProducts ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {products.map((product) => (
              <ProductCard 
                key={product.id} 
                product={product} 
                onClick={setSelectedProduct}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-24 px-4 border-2 border-dashed border-border/50 rounded-2xl bg-muted/10">
            <div className="mx-auto w-16 h-16 bg-muted/50 rounded-full flex items-center justify-center mb-4">
              <Search className="w-8 h-8 text-muted-foreground" />
            </div>
            <h3 className="text-xl font-semibold text-foreground mb-2">Barang tidak ditemukan</h3>
            <p className="text-muted-foreground max-w-md mx-auto">
              Maaf, kami tidak dapat menemukan barang yang sesuai dengan pencarian "{debouncedSearch}" atau filter kondisi "{kondisi}".
            </p>
            <Button 
              variant="outline" 
              className="mt-6"
              onClick={() => {
                setSearchTerm("");
                setKondisi("Semua");
              }}
            >
              Hapus Semua Filter
            </Button>
          </div>
        )}
      </main>

      <ProductDetailSheet 
        product={selectedProduct} 
        open={!!selectedProduct} 
        onOpenChange={(open) => !open && setSelectedProduct(null)} 
      />
    </div>
  );
}
