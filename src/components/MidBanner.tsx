import { ArrowRight } from "lucide-react";
import bannerImg from "@/assets/mid-banner.jpg";

export default function MidBanner() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0">
        <img
          src={bannerImg}
          alt="Kho thiết bị điện chuyên nghiệp"
          width={1920}
          height={640}
          loading="lazy"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-foreground/90 via-foreground/70 to-foreground/40" />
      </div>

      <div className="container relative z-10 py-20 md:py-28 flex flex-col items-start gap-6 max-w-2xl">
        <span className="text-primary text-sm font-bold tracking-widest uppercase">
          Đối tác đáng tin cậy
        </span>
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white leading-tight text-balance">
          Giải Pháp Điện Toàn Diện Cho Mọi Công Trình
        </h2>
        <p className="text-white/70 text-lg leading-relaxed">
          Từ dân dụng đến công nghiệp — chúng tôi cung cấp đầy đủ thiết bị điện
          chính hãng với giá cạnh tranh nhất thị trường.
        </p>
        <a
          href="#products"
          className="group inline-flex items-center gap-2.5 px-8 py-4 rounded-xl bg-primary text-primary-foreground font-bold text-sm hover:bg-primary/90 transition-all shadow-lg shadow-primary/30 hover:shadow-xl hover:shadow-primary/40 hover:-translate-y-0.5"
        >
          Khám Phá Ngay
          <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
        </a>
      </div>
    </section>
  );
}
