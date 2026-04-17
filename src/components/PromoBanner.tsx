import { Phone, ArrowRight } from "lucide-react";

export default function PromoBanner() {
  return (
    <section className="bg-primary">
      <div className="container py-8 md:py-10 flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
        <div>
          <h3 className="text-xl md:text-2xl font-bold text-primary-foreground">
            🔥 Ưu Đãi Lớn – Giảm Đến 30%
          </h3>
          <p className="text-primary-foreground/80 text-sm mt-1">
            Áp dụng cho đơn hàng từ 5 triệu đồng. Liên hệ ngay!
          </p>
        </div>
        <div className="flex items-center gap-4">
          <a
            href="tel:0909550708"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-primary-foreground text-primary font-semibold text-sm hover:bg-primary-foreground/90 transition-colors"
          >
            <Phone className="w-4 h-4" />
            Gọi Ngay
          </a>
          <a
            href="#products"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-lg border border-primary-foreground/30 text-primary-foreground font-semibold text-sm hover:bg-primary-foreground/10 transition-colors"
          >
            Mua Ngay
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
