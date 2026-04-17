import { ArrowRight, Zap, ShieldCheck, Truck, Star } from "lucide-react";
import heroImg from "@/assets/hero-engineer.jpg";

export default function HeroSection() {
  return (
    <section className="relative bg-foreground overflow-hidden min-h-[600px] md:min-h-[680px]">
      {/* Background image with overlay */}
      <div className="absolute inset-0">
        <img
          src={heroImg}
          alt="Kỹ sư thiết bị điện chuyên nghiệp"
          width={1920}
          height={1080}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-foreground/95 via-foreground/80 to-foreground/40" />
        {/* Decorative grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.1) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      {/* Glowing accent blobs */}
      <div className="absolute top-1/4 -left-32 w-96 h-96 bg-primary/20 rounded-full blur-[120px]" />
      <div className="absolute bottom-0 right-1/4 w-72 h-72 bg-primary/10 rounded-full blur-[100px]" />

      <div className="container relative z-10 grid lg:grid-cols-5 items-center gap-10 py-16 md:py-24 lg:py-28">
        {/* Left content — 3 cols */}
        <div className="lg:col-span-3 space-y-8 animate-fade-in">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/30 bg-primary/10 backdrop-blur-sm">
            <Zap className="w-4 h-4 text-primary" />
            <span className="text-primary text-xs font-semibold tracking-wide uppercase">
              Ưu đãi đặc biệt — Giảm đến 30%
            </span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-extrabold leading-[1.1] text-white text-balance">
            Thiết Bị Điện{" "}
            <span className="relative inline-block">
              <span className="relative z-10 text-primary">Chất Lượng Cao</span>
              <span className="absolute bottom-2 left-0 w-full h-3 bg-primary/20 rounded-sm -skew-x-6" />
            </span>
          </h1>

          <p className="text-white/70 text-lg sm:text-xl max-w-xl leading-relaxed">
            Giá tốt – Giao nhanh – Chính hãng. Đối tác tin cậy cho mọi công
            trình điện dân dụng & công nghiệp.
          </p>

          {/* CTA buttons */}
          <div className="flex flex-wrap gap-4 pt-2">
            <a
              href="#products"
              className="group inline-flex items-center gap-2.5 px-8 py-4 rounded-xl bg-primary text-primary-foreground font-bold text-sm hover:bg-primary/90 transition-all shadow-lg shadow-primary/30 hover:shadow-xl hover:shadow-primary/40 hover:-translate-y-0.5"
            >
              Xem Sản Phẩm
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="tel:0909550708"
              className="inline-flex items-center gap-2.5 px-8 py-4 rounded-xl border border-white/20 text-white font-semibold text-sm hover:bg-white/10 backdrop-blur-sm transition-all hover:-translate-y-0.5"
            >
              📞 Liên Hệ Ngay
            </a>
          </div>

          {/* Trust micro-badges */}
          <div className="flex flex-wrap gap-6 pt-4">
            {[
              { icon: ShieldCheck, label: "Chính hãng 100%" },
              { icon: Truck, label: "Giao hàng toàn quốc" },
              { icon: Star, label: "10,000+ sản phẩm" },
            ].map(({ icon: Icon, label }) => (
              <div key={label} className="flex items-center gap-2 text-white/60">
                <Icon className="w-4 h-4 text-primary" />
                <span className="text-xs font-medium">{label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right — stat cards */}
        <div
          className="lg:col-span-2 hidden lg:flex flex-col gap-5 animate-fade-in"
          style={{ animationDelay: "0.3s" }}
        >
          {[
            {
              value: "10K+",
              label: "Sản phẩm đa dạng",
              desc: "Dây cáp, CB, thiết bị chiếu sáng…",
            },
            {
              value: "500+",
              label: "Đối tác tin cậy",
              desc: "Nhà thầu & doanh nghiệp toàn quốc",
            },
            {
              value: "24h",
              label: "Giao hàng nhanh",
              desc: "Nội thành HCM trong ngày",
            },
          ].map((stat, i) => (
            <div
              key={stat.value}
              className="group relative p-6 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md hover:bg-white/10 transition-all duration-300 hover:-translate-y-1"
              style={{ animationDelay: `${0.4 + i * 0.15}s` }}
            >
              <div className="absolute top-0 left-6 w-12 h-0.5 bg-primary rounded-full" />
              <p className="text-3xl font-extrabold text-primary">{stat.value}</p>
              <p className="text-white font-semibold mt-1">{stat.label}</p>
              <p className="text-white/50 text-sm mt-0.5">{stat.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom separator wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg
          viewBox="0 0 1440 60"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-auto"
          preserveAspectRatio="none"
        >
          <path
            d="M0 60V30C240 0 480 0 720 30C960 60 1200 60 1440 30V60H0Z"
            fill="hsl(var(--background))"
          />
        </svg>
      </div>
    </section>
  );
}
