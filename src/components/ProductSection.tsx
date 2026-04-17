import { ShoppingCart, Eye } from "lucide-react";

const products = [
  { name: "Aptomat Schneider 2P 20A", price: 185000, oldPrice: 220000, tag: "Bán chạy" },
  { name: "Cáp điện Cadivi CVV 3x2.5", price: 45000, oldPrice: null, tag: null },
  { name: "Đèn LED Panel 600x600 48W", price: 320000, oldPrice: 380000, tag: "Giảm giá" },
  { name: "Công tắc Panasonic Wide", price: 65000, oldPrice: null, tag: null },
  { name: "Tủ điện âm tường 12 way", price: 280000, oldPrice: 350000, tag: "Hot" },
  { name: "Contactor Chint 18A 220V", price: 155000, oldPrice: null, tag: null },
  { name: "Đồng hồ đo vạn năng Kyoritsu", price: 890000, oldPrice: 980000, tag: null },
  { name: "Ống luồn PVC D20 Sino", price: 12000, oldPrice: null, tag: null },
];

function formatPrice(p: number) {
  return new Intl.NumberFormat("vi-VN").format(p) + "đ";
}

export default function ProductSection() {
  return (
    <section id="products" className="py-12 md:py-16 bg-surface">
      <div className="container">
        <div className="flex items-center justify-between mb-10">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-foreground">Sản Phẩm Nổi Bật</h2>
            <p className="mt-2 text-muted-foreground">Được lựa chọn nhiều nhất</p>
          </div>
          <a href="#" className="text-sm font-semibold text-primary hover:underline hidden sm:block">
            Xem tất cả →
          </a>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {products.map((p, i) => (
            <div
              key={i}
              className="group bg-card rounded-xl border border-border overflow-hidden hover:shadow-lg hover:shadow-primary/5 transition-all duration-300 hover:-translate-y-1"
            >
              <div className="relative aspect-square bg-secondary flex items-center justify-center overflow-hidden">
                <div className="w-24 h-24 rounded-full bg-muted flex items-center justify-center text-muted-foreground text-xs">
                  Ảnh SP
                </div>
                {p.tag && (
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-primary text-primary-foreground text-[11px] font-bold">
                    {p.tag}
                  </span>
                )}
                <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/5 transition-colors flex items-center justify-center gap-2 opacity-0 group-hover:opacity-100">
                  <button className="p-2.5 rounded-lg bg-background shadow-md hover:bg-primary hover:text-primary-foreground transition-colors">
                    <ShoppingCart className="w-4 h-4" />
                  </button>
                  <button className="p-2.5 rounded-lg bg-background shadow-md hover:bg-primary hover:text-primary-foreground transition-colors">
                    <Eye className="w-4 h-4" />
                  </button>
                </div>
              </div>
              <div className="p-4">
                <h3 className="text-sm font-medium text-foreground line-clamp-2 min-h-[2.5rem]">
                  {p.name}
                </h3>
                <div className="mt-2 flex items-center gap-2">
                  <span className="text-base font-bold text-primary">{formatPrice(p.price)}</span>
                  {p.oldPrice && (
                    <span className="text-xs text-muted-foreground line-through">
                      {formatPrice(p.oldPrice)}
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="text-center mt-8 sm:hidden">
          <a href="#" className="text-sm font-semibold text-primary hover:underline">
            Xem tất cả sản phẩm →
          </a>
        </div>
      </div>
    </section>
  );
}
