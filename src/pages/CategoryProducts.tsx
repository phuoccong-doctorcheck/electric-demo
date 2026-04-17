import { useState, useMemo } from "react";
import { useParams, Link } from "react-router-dom";
import { ShoppingCart, Eye, SlidersHorizontal, Grid3X3, LayoutList, ChevronRight, X, Heart, ChevronDown, ChevronUp, Phone } from "lucide-react";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import { Button } from "@/components/ui/button";
import { categories, allProducts } from "@/lib/products-data";

function formatPrice(p: number) {
  return new Intl.NumberFormat("vi-VN").format(p) + "đ";
}

function getDiscountPercent(price: number, oldPrice: number) {
  return Math.round(((oldPrice - price) / oldPrice) * 100);
}

type SortOption = "default" | "price-asc" | "price-desc" | "name";

export default function CategoryProducts() {
  const { slug } = useParams<{ slug: string }>();
  const category = categories.find((c) => c.slug === slug);

  const [sort, setSort] = useState<SortOption>("default");
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [showFilters, setShowFilters] = useState(false);
  const [expandedCategories, setExpandedCategories] = useState<string[]>([slug || ""]);

  const categoryProducts = useMemo(
    () => allProducts.filter((p) => p.category === slug),
    [slug]
  );

  const brands = useMemo(
    () => [...new Set(categoryProducts.map((p) => p.brand))],
    [categoryProducts]
  );

  // Count products per category
  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    categories.forEach((cat) => {
      counts[cat.slug] = allProducts.filter((p) => p.category === cat.slug).length;
    });
    return counts;
  }, []);

  const filteredProducts = useMemo(() => {
    let result = [...categoryProducts];
    if (selectedBrands.length > 0) {
      result = result.filter((p) => selectedBrands.includes(p.brand));
    }
    switch (sort) {
      case "price-asc":
        result.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        result.sort((a, b) => b.price - a.price);
        break;
      case "name":
        result.sort((a, b) => a.name.localeCompare(b.name));
        break;
    }
    return result;
  }, [categoryProducts, selectedBrands, sort]);

  const toggleBrand = (brand: string) => {
    setSelectedBrands((prev) =>
      prev.includes(brand) ? prev.filter((b) => b !== brand) : [...prev, brand]
    );
  };

  const toggleCategory = (catSlug: string) => {
    setExpandedCategories((prev) =>
      prev.includes(catSlug) ? prev.filter((s) => s !== catSlug) : [...prev, catSlug]
    );
  };

  if (!category) {
    return (
      <div className="min-h-screen bg-background">
        <SiteHeader />
        <div className="container py-20 text-center">
          <h1 className="text-2xl font-bold text-foreground">Danh mục không tồn tại</h1>
          <Link to="/" className="mt-4 inline-block text-primary hover:underline">
            ← Về trang chủ
          </Link>
        </div>
        <SiteFooter />
      </div>
    );
  }

  const FilterSidebar = ({ mobile = false }: { mobile?: boolean }) => (
    <div className={mobile ? "" : "sticky top-24"}>
      {mobile && (
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-bold text-foreground">Bộ lọc</h3>
          <button onClick={() => setShowFilters(false)}>
            <X className="w-5 h-5" />
          </button>
        </div>
      )}

      {/* Category list */}
      <div className="mb-6">
        <h4 className="text-sm font-bold text-foreground mb-3 uppercase tracking-wider border-b-2 border-primary pb-2">
          Danh Mục Sản Phẩm
        </h4>
        <ul className="space-y-0.5">
          {categories.map((cat) => {
            const isActive = cat.slug === slug;
            const isExpanded = expandedCategories.includes(cat.slug);
            return (
              <li key={cat.slug}>
                <div className="flex items-center justify-between">
                  <Link
                    to={`/danh-muc/${cat.slug}`}
                    className={`flex-1 flex items-center justify-between px-3 py-2.5 rounded-lg text-sm transition-all duration-200 ${
                      isActive
                        ? "bg-primary text-primary-foreground font-semibold shadow-sm"
                        : "text-foreground/80 hover:text-primary hover:bg-primary/5"
                    }`}
                  >
                    <span>{cat.name}</span>
                    <span className={`min-w-[28px] h-[22px] flex items-center justify-center rounded-full text-xs font-bold ${
                      isActive 
                        ? "bg-primary-foreground/20 text-primary-foreground" 
                        : "bg-primary/10 text-primary"
                    }`}>
                      {categoryCounts[cat.slug]}
                    </span>
                  </Link>
                  <button
                    onClick={() => toggleCategory(cat.slug)}
                    className={`p-1 ml-1 rounded hover:bg-secondary transition-colors ${isActive ? "text-primary" : "text-muted-foreground"}`}
                  >
                    {isExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                  </button>
                </div>
                {/* Sub-brands when expanded & active */}
                {isExpanded && isActive && brands.length > 0 && (
                  <ul className="ml-4 mt-1 mb-2 space-y-0.5 border-l-2 border-primary/20 pl-3">
                    {brands.map((brand) => (
                      <li key={brand}>
                        <button
                          onClick={() => toggleBrand(brand)}
                          className={`w-full text-left px-2 py-1.5 rounded text-xs transition-colors ${
                            selectedBrands.includes(brand) 
                              ? "text-primary font-semibold bg-primary/5" 
                              : "text-muted-foreground hover:text-foreground"
                          }`}
                        >
                          {brand}
                          <span className="ml-1 text-muted-foreground">
                            ({categoryProducts.filter(p => p.brand === brand).length})
                          </span>
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            );
          })}
        </ul>
      </div>

      {/* Price range filter */}
      <div className="mb-6">
        <h4 className="text-sm font-bold text-foreground mb-3 uppercase tracking-wider border-b-2 border-primary pb-2">
          Khoảng Giá
        </h4>
        <div className="space-y-1">
          {["Dưới 100.000đ", "100.000đ - 500.000đ", "500.000đ - 1.000.000đ", "Trên 1.000.000đ"].map((range) => (
            <button
              key={range}
              className="block w-full text-left px-3 py-2 rounded-lg text-sm text-foreground/80 hover:text-primary hover:bg-primary/5 transition-all duration-200"
            >
              {range}
            </button>
          ))}
        </div>
      </div>

      {/* Hotline box */}
      <div className="bg-primary/5 border border-primary/20 rounded-xl p-4 text-center">
        <Phone className="w-8 h-8 text-primary mx-auto mb-2" />
        <p className="text-xs text-muted-foreground mb-1">Tư vấn miễn phí</p>
        <p className="text-lg font-bold text-primary">0901 234 567</p>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />

      {/* Hero Banner */}
      <div className="relative bg-foreground overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: "radial-gradient(circle at 20% 50%, hsl(var(--primary) / 0.3) 0%, transparent 50%), radial-gradient(circle at 80% 50%, hsl(var(--primary) / 0.2) 0%, transparent 50%)"
          }} />
        </div>
        <div className="container relative py-10 md:py-14 text-center">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-background tracking-tight">
            {category.name}
          </h1>
          <nav className="flex items-center justify-center gap-2 mt-4 text-sm">
            <Link to="/" className="text-background/60 hover:text-primary transition-colors">Trang chủ</Link>
            <ChevronRight className="w-3.5 h-3.5 text-background/40" />
            <Link to="/" className="text-background/60 hover:text-primary transition-colors">Sản phẩm</Link>
            <ChevronRight className="w-3.5 h-3.5 text-background/40" />
            <span className="text-primary font-semibold">{category.name}</span>
          </nav>
        </div>
      </div>

      <div className="container py-8 md:py-10">
        <div className="flex gap-8">
          {/* Sidebar - Desktop */}
          <aside className="hidden lg:block w-72 shrink-0">
            <div className="bg-card rounded-2xl border border-border p-5 shadow-sm">
              <FilterSidebar />
            </div>
          </aside>

          {/* Main content */}
          <div className="flex-1 min-w-0">
            {/* Toolbar */}
            <div className="flex items-center justify-between gap-4 mb-6 bg-card rounded-xl border border-border px-4 py-3 shadow-sm">
              <div className="flex items-center gap-3">
                <Button
                  variant="outline"
                  size="sm"
                  className="lg:hidden"
                  onClick={() => setShowFilters(true)}
                >
                  <SlidersHorizontal className="w-4 h-4 mr-1.5" />
                  Bộ lọc
                </Button>
                <span className="text-sm text-muted-foreground hidden sm:inline">
                  Hiện <strong className="text-foreground">{filteredProducts.length}</strong> sản phẩm
                </span>
              </div>
              <div className="flex items-center gap-3">
                <select
                  value={sort}
                  onChange={(e) => setSort(e.target.value as SortOption)}
                  className="h-9 rounded-lg border border-input bg-background px-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
                >
                  <option value="default">Sắp xếp mặc định</option>
                  <option value="price-asc">Giá thấp → cao</option>
                  <option value="price-desc">Giá cao → thấp</option>
                  <option value="name">Tên A-Z</option>
                </select>
                <div className="hidden sm:flex items-center gap-1 border border-border rounded-lg p-0.5">
                  <button
                    onClick={() => setViewMode("grid")}
                    className={`p-1.5 rounded-md transition-all ${viewMode === "grid" ? "bg-primary text-primary-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"}`}
                  >
                    <Grid3X3 className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => setViewMode("list")}
                    className={`p-1.5 rounded-md transition-all ${viewMode === "list" ? "bg-primary text-primary-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"}`}
                  >
                    <LayoutList className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Active filters */}
            {selectedBrands.length > 0 && (
              <div className="flex flex-wrap items-center gap-2 mb-5">
                <span className="text-xs text-muted-foreground">Lọc theo:</span>
                {selectedBrands.map((brand) => (
                  <button
                    key={brand}
                    onClick={() => toggleBrand(brand)}
                    className="flex items-center gap-1 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium hover:bg-primary/20 transition-colors"
                  >
                    {brand}
                    <X className="w-3 h-3" />
                  </button>
                ))}
                <button
                  onClick={() => setSelectedBrands([])}
                  className="text-xs text-destructive hover:underline"
                >
                  Xóa tất cả
                </button>
              </div>
            )}

            {/* Product grid */}
            {filteredProducts.length === 0 ? (
              <div className="text-center py-20 bg-card rounded-2xl border border-border">
                <div className="w-20 h-20 rounded-full bg-secondary mx-auto mb-4 flex items-center justify-center">
                  <Eye className="w-8 h-8 text-muted-foreground" />
                </div>
                <p className="text-muted-foreground mb-4">Không có sản phẩm phù hợp.</p>
                <Button variant="outline" onClick={() => setSelectedBrands([])}>
                  Xóa bộ lọc
                </Button>
              </div>
            ) : viewMode === "grid" ? (
              <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-4">
                {filteredProducts.map((p) => (
                  <Link
                    to={`/san-pham/${p.id}`}
                    key={p.id}
                    className="group bg-card rounded-xl border border-border overflow-hidden hover:shadow-xl hover:shadow-primary/10 transition-all duration-300 hover:-translate-y-1"
                  >
                    <div className="relative aspect-square bg-gradient-to-br from-secondary to-secondary/50 flex items-center justify-center overflow-hidden">
                      <div className="w-20 h-20 rounded-full bg-muted/50 flex items-center justify-center text-muted-foreground text-xs font-medium">
                        Ảnh SP
                      </div>
                      {p.tag && (
                        <span className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-primary text-primary-foreground text-[11px] font-bold shadow-sm">
                          {p.tag}
                        </span>
                      )}
                      {p.oldPrice && (
                        <span className="absolute top-3 right-3 px-2 py-1 rounded-md bg-destructive text-destructive-foreground text-[11px] font-bold">
                          -{getDiscountPercent(p.price, p.oldPrice)}%
                        </span>
                      )}
                      <div className="absolute inset-x-0 bottom-0 p-3 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                        <div className="flex gap-2 justify-center">
                          <span className="p-2.5 rounded-lg bg-background/95 backdrop-blur shadow-lg hover:bg-primary hover:text-primary-foreground transition-colors" title="Thêm vào giỏ">
                            <ShoppingCart className="w-4 h-4" />
                          </span>
                          <span className="p-2.5 rounded-lg bg-background/95 backdrop-blur shadow-lg hover:bg-primary hover:text-primary-foreground transition-colors" title="Xem nhanh">
                            <Eye className="w-4 h-4" />
                          </span>
                          <span className="p-2.5 rounded-lg bg-background/95 backdrop-blur shadow-lg hover:bg-primary hover:text-primary-foreground transition-colors" title="Yêu thích">
                            <Heart className="w-4 h-4" />
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="p-4">
                      <p className="text-[11px] text-primary font-medium uppercase tracking-wide mb-1">{p.brand}</p>
                      <h3 className="text-sm font-medium text-foreground line-clamp-2 min-h-[2.5rem] leading-snug">{p.name}</h3>
                      <div className="mt-3 flex items-baseline gap-2">
                        <span className="text-base font-bold text-primary">{formatPrice(p.price)}</span>
                        {p.oldPrice && (
                          <span className="text-xs text-muted-foreground line-through">{formatPrice(p.oldPrice)}</span>
                        )}
                      </div>
                      <span className="mt-3 block w-full py-2 rounded-lg border-2 border-primary text-primary text-xs font-bold uppercase tracking-wide text-center hover:bg-primary hover:text-primary-foreground transition-all duration-200">
                        Liên hệ báo giá
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            ) : (
              <div className="space-y-3">
                {filteredProducts.map((p) => (
                  <div
                    key={p.id}
                    className="group flex gap-5 bg-card rounded-xl border border-border p-4 hover:shadow-lg hover:shadow-primary/5 transition-all duration-300"
                  >
                    <div className="relative w-32 h-32 shrink-0 bg-gradient-to-br from-secondary to-secondary/50 rounded-xl flex items-center justify-center overflow-hidden">
                      <div className="w-16 h-16 rounded-full bg-muted/50 flex items-center justify-center text-muted-foreground text-[10px]">
                        Ảnh SP
                      </div>
                      {p.tag && (
                        <span className="absolute top-2 left-2 px-2 py-0.5 rounded bg-primary text-primary-foreground text-[10px] font-bold">
                          {p.tag}
                        </span>
                      )}
                      {p.oldPrice && (
                        <span className="absolute top-2 right-2 px-1.5 py-0.5 rounded bg-destructive text-destructive-foreground text-[10px] font-bold">
                          -{getDiscountPercent(p.price, p.oldPrice)}%
                        </span>
                      )}
                    </div>
                    <div className="flex-1 min-w-0 flex flex-col justify-between">
                      <div>
                        <p className="text-[11px] text-primary font-medium uppercase tracking-wide">{p.brand}</p>
                        <h3 className="text-sm font-semibold text-foreground mt-1">{p.name}</h3>
                      </div>
                      <div className="flex items-center justify-between mt-3">
                        <div className="flex items-baseline gap-2">
                          <span className="text-lg font-bold text-primary">{formatPrice(p.price)}</span>
                          {p.oldPrice && (
                            <span className="text-xs text-muted-foreground line-through">{formatPrice(p.oldPrice)}</span>
                          )}
                        </div>
                        <div className="flex gap-2">
                          <button className="px-4 py-2 rounded-lg bg-primary text-primary-foreground text-xs font-bold hover:bg-primary/90 transition-colors">
                            <ShoppingCart className="w-4 h-4 inline mr-1" />
                            Báo giá
                          </button>
                          <button className="p-2 rounded-lg border border-border hover:border-primary hover:text-primary transition-colors">
                            <Heart className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile filter overlay */}
      {showFilters && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-foreground/50 backdrop-blur-sm" onClick={() => setShowFilters(false)} />
          <div className="absolute left-0 top-0 bottom-0 w-80 max-w-[85vw] bg-background p-5 overflow-y-auto shadow-2xl">
            <FilterSidebar mobile />
          </div>
        </div>
      )}

      <SiteFooter />
    </div>
  );
}
