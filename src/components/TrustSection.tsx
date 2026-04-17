import { ShieldCheck, Truck, BadgeDollarSign, Headphones } from "lucide-react";

const features = [
  { icon: ShieldCheck, title: "Chính Hãng 100%", desc: "Cam kết hàng chính hãng" },
  { icon: Truck, title: "Giao Hàng Nhanh", desc: "Giao toàn quốc 24-48h" },
  { icon: BadgeDollarSign, title: "Giá Tốt Nhất", desc: "Giá cạnh tranh thị trường" },
  { icon: Headphones, title: "Hỗ Trợ 24/7", desc: "Tư vấn nhiệt tình" },
];

export default function TrustSection() {
  return (
    <section className="py-12 md:py-16">
      <div className="container">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((f) => (
            <div key={f.title} className="flex flex-col items-center text-center gap-3 p-6">
              <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center">
                <f.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-semibold text-sm text-foreground">{f.title}</h3>
              <p className="text-xs text-muted-foreground">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
