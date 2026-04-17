import { Phone, Mail, MapPin, Clock, Send, MessageSquare, Headphones, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";

const contactInfo = [
  {
    icon: Phone,
    title: "Điện Thoại",
    details: ["090 955 0708", "08 8833 3028"],
    desc: "Gọi ngay để được tư vấn miễn phí",
  },
  {
    icon: Mail,
    title: "Email",
    details: ["info@thietbidienducam.com"],
    desc: "Phản hồi trong vòng 24 giờ",
  },
  {
    icon: MapPin,
    title: "Địa Chỉ",
    details: ["TP. Hồ Chí Minh, Việt Nam"],
    desc: "Mở cửa tất cả các ngày trong tuần",
  },
  {
    icon: Clock,
    title: "Giờ Làm Việc",
    details: ["T2 – T7: 7:30 – 17:30", "CN: 8:00 – 12:00"],
    desc: "Hỗ trợ ngoài giờ qua Zalo",
  },
];

const reasons = [
  {
    icon: MessageSquare,
    title: "Tư Vấn Chuyên Sâu",
    desc: "Đội ngũ kỹ thuật giàu kinh nghiệm sẵn sàng hỗ trợ mọi thắc mắc.",
  },
  {
    icon: Headphones,
    title: "Hỗ Trợ Nhanh Chóng",
    desc: "Phản hồi nhanh qua điện thoại, email hoặc Zalo trong giờ làm việc.",
  },
  {
    icon: Send,
    title: "Báo Giá Miễn Phí",
    desc: "Nhận báo giá chi tiết và ưu đãi tốt nhất cho đơn hàng sỉ & lẻ.",
  },
];

export default function Contact() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <SiteHeader />

      {/* Hero */}
      <section className="relative bg-foreground text-background overflow-hidden">
        <div className="absolute inset-0 opacity-[0.03]" style={{
          backgroundImage: "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")",
        }} />
        <div className="container relative py-16 md:py-24 text-center">
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary/20 text-primary text-xs font-semibold tracking-wide uppercase mb-4">
            Liên hệ
          </span>
          <h1 className="text-3xl md:text-5xl font-bold mb-4 tracking-tight">
            Liên Hệ Với Chúng Tôi
          </h1>
          <p className="text-background/60 max-w-xl mx-auto text-base md:text-lg">
            Chúng tôi luôn sẵn sàng lắng nghe và hỗ trợ bạn. Hãy liên hệ ngay để được tư vấn giải pháp tốt nhất.
          </p>
        </div>
      </section>

      {/* Contact Cards */}
      <section className="container -mt-8 relative z-10 mb-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {contactInfo.map((item) => (
            <div
              key={item.title}
              className="bg-card rounded-xl border border-border p-6 shadow-sm hover:shadow-md transition-shadow group"
            >
              <div className="w-11 h-11 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                <item.icon className="w-5 h-5 text-primary" />
              </div>
              <h3 className="font-semibold text-foreground mb-2">{item.title}</h3>
              {item.details.map((d) => (
                <p key={d} className="text-sm text-foreground font-medium">{d}</p>
              ))}
              <p className="text-xs text-muted-foreground mt-2">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Form + Map */}
      <section className="container pb-20">
        <div className="grid lg:grid-cols-5 gap-8">
          {/* Form */}
          <div className="lg:col-span-3 bg-card rounded-2xl border border-border p-8 md:p-10 shadow-sm">
            <h2 className="text-2xl font-bold text-foreground mb-2">Gửi Yêu Cầu</h2>
            <p className="text-sm text-muted-foreground mb-8">
              Điền thông tin bên dưới, chúng tôi sẽ liên hệ lại trong thời gian sớm nhất.
            </p>
            <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className="text-sm font-medium text-foreground mb-1.5 block">Họ và tên *</label>
                  <Input placeholder="Nguyễn Văn A" className="rounded-lg" />
                </div>
                <div>
                  <label className="text-sm font-medium text-foreground mb-1.5 block">Số điện thoại *</label>
                  <Input placeholder="090 xxx xxxx" className="rounded-lg" />
                </div>
              </div>
              <div>
                <label className="text-sm font-medium text-foreground mb-1.5 block">Email</label>
                <Input type="email" placeholder="email@example.com" className="rounded-lg" />
              </div>
              <div>
                <label className="text-sm font-medium text-foreground mb-1.5 block">Chủ đề</label>
                <Input placeholder="VD: Báo giá thiết bị Schneider" className="rounded-lg" />
              </div>
              <div>
                <label className="text-sm font-medium text-foreground mb-1.5 block">Nội dung *</label>
                <Textarea rows={5} placeholder="Mô tả yêu cầu của bạn..." className="rounded-lg resize-none" />
              </div>
              <Button size="lg" className="rounded-lg w-full sm:w-auto gap-2">
                Gửi Yêu Cầu <ArrowRight className="w-4 h-4" />
              </Button>
            </form>
          </div>

          {/* Map + Why */}
          <div className="lg:col-span-2 flex flex-col gap-6">
            <div className="rounded-2xl overflow-hidden border border-border shadow-sm flex-1 min-h-[300px]">
              <iframe
                title="Bản đồ"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d125412.39841178706!2d106.62433!3d10.82228!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x317529292e8d3dd1%3A0xf15f5aad773c112b!2sHo%20Chi%20Minh%20City%2C%20Vietnam!5e0!3m2!1sen!2s!4v1700000000000"
                className="w-full h-full min-h-[300px]"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            <div className="bg-card rounded-2xl border border-border p-6 shadow-sm space-y-5">
              <h3 className="font-bold text-foreground">Tại Sao Chọn Dư Cẩm?</h3>
              {reasons.map((r) => (
                <div key={r.title} className="flex gap-3">
                  <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                    <r.icon className="w-4 h-4 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-foreground">{r.title}</p>
                    <p className="text-xs text-muted-foreground leading-relaxed">{r.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
