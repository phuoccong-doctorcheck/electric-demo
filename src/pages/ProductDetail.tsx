import { useParams, Link } from "react-router-dom";
import { ChevronRight, Phone, ShoppingCart, Heart, Share2, Shield, Truck, RotateCcw, Star, Minus, Plus, Check } from "lucide-react";
import { useState } from "react";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import { Button } from "@/components/ui/button";
import { allProducts, categories } from "@/lib/products-data";

function formatPrice(p: number) {
  return new Intl.NumberFormat("vi-VN").format(p) + "đ";
}

function getDiscountPercent(price: number, oldPrice: number) {
  return Math.round(((oldPrice - price) / oldPrice) * 100);
}

export default function ProductDetail() {
  const { id } = useParams<{ id: string }>();
  const product = allProducts.find((p) => p.id === Number(id));
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<"desc" | "spec" | "review">("desc");

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col">
        <SiteHeader />
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-foreground mb-4">Không tìm thấy sản phẩm</h1>
            <Link to="/" className="text-primary hover:underline">Quay về trang chủ</Link>
          </div>
        </div>
        <SiteFooter />
      </div>
    );
  }

  const category = categories.find((c) => c.slug === product.category);
  const relatedProducts = allProducts
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  const specs = [
    { label: "Thương hiệu", value: product.brand },
    { label: "Danh mục", value: category?.name || "" },
    { label: "Mã sản phẩm", value: `SP-${String(product.id).padStart(5, "0")}` },
    { label: "Tình trạng", value: "Còn hàng" },
    { label: "Bảo hành", value: "12 tháng" },
    { label: "Xuất xứ", value: "Chính hãng" },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-secondary">
      <SiteHeader />

      {/* Breadcrumb */}
      <div className="bg-background border-b border-border">
        <div className="max-w-7xl mx-auto px-4 py-3">
          <nav className="flex items-center gap-2 text-sm text-muted-foreground">
            <Link to="/" className="hover:text-primary transition-colors">Trang chủ</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            {category && (
              <>
                <Link to={`/danh-muc/${category.slug}`} className="hover:text-primary transition-colors">
                  {category.name}
                </Link>
                <ChevronRight className="w-3.5 h-3.5" />
              </>
            )}
            <span className="text-foreground font-medium truncate max-w-[200px]">{product.name}</span>
          </nav>
        </div>
      </div>

      <main className="flex-1 max-w-7xl mx-auto px-4 py-8 w-full">
        {/* Product Main Section */}
        <div className="bg-background rounded-2xl shadow-sm border border-border overflow-hidden mb-8">
          <div className="grid md:grid-cols-2 gap-0">
            {/* Image */}
            <div className="relative p-8 flex items-center justify-center bg-gradient-to-br from-secondary to-background border-r border-border min-h-[400px]">
              {product.tag && (
                <span className="absolute top-4 left-4 bg-primary text-primary-foreground text-xs font-bold px-3 py-1.5 rounded-full z-10">
                  {product.tag}
                </span>
              )}
              {product.oldPrice && (
                <span className="absolute top-4 right-4 bg-destructive text-destructive-foreground text-xs font-bold px-3 py-1.5 rounded-full z-10">
                  -{getDiscountPercent(product.price, product.oldPrice)}%
                </span>
              )}
              <div className="w-full max-w-sm aspect-square rounded-xl bg-muted flex items-center justify-center">
                <span className="text-muted-foreground text-lg font-medium">{product.brand}</span>
              </div>
            </div>

            {/* Info */}
            <div className="p-8 flex flex-col">
              <div className="mb-2">
                <span className="inline-block text-xs font-semibold text-primary bg-primary/10 px-3 py-1 rounded-full mb-3">
                  {product.brand}
                </span>
              </div>
              <h1 className="text-2xl md:text-3xl font-bold text-foreground mb-4 leading-tight">
                {product.name}
              </h1>

              <div className="flex items-center gap-3 mb-2">
                <div className="flex items-center gap-0.5">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Star key={s} className={`w-4 h-4 ${s <= 4 ? "fill-yellow-400 text-yellow-400" : "text-border"}`} />
                  ))}
                </div>
                <span className="text-sm text-muted-foreground">(12 đánh giá)</span>
                <span className="text-sm text-muted-foreground">|</span>
                <span className="text-sm text-green-600 font-medium flex items-center gap-1">
                  <Check className="w-3.5 h-3.5" /> Còn hàng
                </span>
              </div>

              <p className="text-sm text-muted-foreground mb-6">
                Mã SP: SP-{String(product.id).padStart(5, "0")}
              </p>

              {/* Price */}
              <div className="bg-gradient-to-r from-primary/5 to-transparent rounded-xl p-5 mb-6 border border-primary/10">
                <div className="flex items-end gap-3">
                  <span className="text-3xl font-extrabold text-primary">{formatPrice(product.price)}</span>
                  {product.oldPrice && (
                    <span className="text-lg text-muted-foreground line-through mb-0.5">
                      {formatPrice(product.oldPrice)}
                    </span>
                  )}
                </div>
                {product.oldPrice && (
                  <p className="text-sm text-green-600 font-medium mt-1">
                    Tiết kiệm {formatPrice(product.oldPrice - product.price)}
                  </p>
                )}
              </div>

              {/* Quantity */}
              <div className="flex items-center gap-4 mb-6">
                <span className="text-sm font-medium text-foreground">Số lượng:</span>
                <div className="flex items-center border border-border rounded-lg overflow-hidden">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="w-10 h-10 flex items-center justify-center hover:bg-muted transition-colors"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="w-14 h-10 flex items-center justify-center text-sm font-semibold border-x border-border">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="w-10 h-10 flex items-center justify-center hover:bg-muted transition-colors"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Actions */}
              <div className="flex flex-col sm:flex-row gap-3 mb-6">
                <Button size="lg" className="flex-1 gap-2 text-base font-bold h-12 rounded-xl shadow-lg shadow-primary/20">
                  <Phone className="w-5 h-5" />
                  Liên hệ báo giá
                </Button>
                <Button size="lg" variant="outline" className="flex-1 gap-2 text-base font-bold h-12 rounded-xl border-primary text-primary hover:bg-primary/5">
                  <ShoppingCart className="w-5 h-5" />
                  Thêm vào giỏ
                </Button>
              </div>

              <div className="flex items-center gap-4">
                <button className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-primary transition-colors">
                  <Heart className="w-4 h-4" /> Yêu thích
                </button>
                <button className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-primary transition-colors">
                  <Share2 className="w-4 h-4" /> Chia sẻ
                </button>
              </div>

              {/* Trust badges */}
              <div className="grid grid-cols-3 gap-3 mt-auto pt-6 border-t border-border">
                {[
                  { icon: Shield, text: "Hàng chính hãng" },
                  { icon: Truck, text: "Giao hàng nhanh" },
                  { icon: RotateCcw, text: "Đổi trả 7 ngày" },
                ].map(({ icon: Icon, text }) => (
                  <div key={text} className="flex flex-col items-center gap-1.5 text-center">
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                      <Icon className="w-4.5 h-4.5 text-primary" />
                    </div>
                    <span className="text-xs font-medium text-muted-foreground">{text}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Tabs Section */}
        <div className="bg-background rounded-2xl shadow-sm border border-border overflow-hidden mb-8">
          <div className="flex border-b border-border">
            {[
              { key: "desc" as const, label: "Mô tả sản phẩm" },
              { key: "spec" as const, label: "Thông số kỹ thuật" },
              { key: "review" as const, label: "Đánh giá (12)" },
            ].map((tab) => (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                className={`px-6 py-4 text-sm font-semibold transition-colors relative ${
                  activeTab === tab.key
                    ? "text-primary"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {tab.label}
                {activeTab === tab.key && (
                  <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary rounded-t-full" />
                )}
              </button>
            ))}
          </div>
          <div className="p-6 md:p-8">
            {activeTab === "desc" && (
              <div className="prose prose-sm max-w-none text-muted-foreground">
                <p className="mb-4">
                  <strong className="text-foreground">{product.name}</strong> là sản phẩm chất lượng cao từ thương hiệu{" "}
                  <strong className="text-foreground">{product.brand}</strong>, được thiết kế để đáp ứng các tiêu chuẩn kỹ thuật
                  nghiêm ngặt nhất trong lĩnh vực điện công nghiệp và dân dụng.
                </p>
                <p className="mb-4">
                  Sản phẩm được sản xuất trên dây chuyền công nghệ hiện đại, đảm bảo độ bền cao, an toàn tuyệt đối
                  và hiệu suất vượt trội. Phù hợp cho cả các công trình lớn lẫn hệ thống điện gia đình.
                </p>
                <ul className="space-y-2">
                  <li>✓ Chất lượng đạt tiêu chuẩn quốc tế IEC</li>
                  <li>✓ Bảo hành chính hãng 12 tháng</li>
                  <li>✓ Thiết kế nhỏ gọn, dễ lắp đặt</li>
                  <li>✓ Độ bền cao, tuổi thọ sử dụng lâu dài</li>
                </ul>
              </div>
            )}
            {activeTab === "spec" && (
              <div className="grid sm:grid-cols-2 gap-x-8 gap-y-0">
                {specs.map((s, i) => (
                  <div
                    key={s.label}
                    className={`flex justify-between py-3 border-b border-border ${i % 2 === 0 ? "" : ""}`}
                  >
                    <span className="text-sm text-muted-foreground">{s.label}</span>
                    <span className="text-sm font-semibold text-foreground">{s.value}</span>
                  </div>
                ))}
              </div>
            )}
            {activeTab === "review" && (
              <div className="text-center py-12">
                <p className="text-muted-foreground mb-4">Chưa có đánh giá nào cho sản phẩm này.</p>
                <Button variant="outline" className="rounded-xl">Viết đánh giá đầu tiên</Button>
              </div>
            )}
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div>
            <h2 className="text-xl font-bold text-foreground mb-6 flex items-center gap-2">
              <span className="w-1 h-6 bg-primary rounded-full" />
              Sản phẩm liên quan
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {relatedProducts.map((rp) => (
                <Link
                  key={rp.id}
                  to={`/san-pham/${rp.id}`}
                  className="group bg-background rounded-xl border border-border overflow-hidden hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
                >
                  <div className="relative aspect-square bg-gradient-to-br from-secondary to-background flex items-center justify-center">
                    {rp.oldPrice && (
                      <span className="absolute top-2 right-2 bg-destructive text-destructive-foreground text-[10px] font-bold px-2 py-0.5 rounded-full">
                        -{getDiscountPercent(rp.price, rp.oldPrice)}%
                      </span>
                    )}
                    <span className="text-muted-foreground text-sm">{rp.brand}</span>
                  </div>
                  <div className="p-3">
                    <h3 className="text-sm font-medium text-foreground line-clamp-2 group-hover:text-primary transition-colors mb-2">
                      {rp.name}
                    </h3>
                    <div className="flex items-center gap-2">
                      <span className="text-primary font-bold text-sm">{formatPrice(rp.price)}</span>
                      {rp.oldPrice && (
                        <span className="text-muted-foreground line-through text-xs">{formatPrice(rp.oldPrice)}</span>
                      )}
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </main>

      <SiteFooter />
    </div>
  );
}
