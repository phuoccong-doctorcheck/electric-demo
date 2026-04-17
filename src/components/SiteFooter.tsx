import { Phone, Mail, MapPin, FileText, ChevronRight } from "lucide-react";

const recentPosts = [
  "Cáp Thép Chằng 5/8, 3/8 Chất Lượng, Giá Rẻ",
  "Cáp Duplex 2×11 Ở Đâu Chất Lượng Và Uy Tín Nhất?",
  "Cáp Điều Khiển Altek Kabel – Nhận Thông Tin Chi Tiết Chỉ Sau Một Click",
];

const usefulLinks = [
  "Dây cáp điện cadivi, cadisun, 3 pha",
  "Chính sách bảo hành",
  "Phương thức thanh toán",
  "Chính sách đổi trả",
  "Chính sách và quy định chung",
  "Chính sách bảo mật",
  "Phương thức vận chuyển",
];

export default function SiteFooter() {
  return (
    <footer className="bg-background text-foreground border-t border-border">
      {/* Red accent top line */}
      <div className="h-1 bg-primary" />

      <div className="container py-12 md:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Column 1: Company Info */}
          <div>
            <div className="flex items-center gap-2.5 mb-6">
              <div className="w-11 h-11 rounded-xl bg-primary flex items-center justify-center shadow-sm">
                <span className="text-primary-foreground font-extrabold text-base">DC</span>
              </div>
              <div>
                <span className="text-xl font-extrabold tracking-tight text-foreground">DƯ CẨM</span>
              </div>
            </div>
            <ul className="space-y-3.5 text-sm text-muted-foreground">
              <li className="flex items-start gap-2.5">
                <div className="w-7 h-7 rounded-md bg-primary/10 flex items-center justify-center shrink-0 mt-0.5">
                  <MapPin className="w-3.5 h-3.5 text-primary" />
                </div>
                <span>Số 9, Lê Quang Định, Phường 13, Quận 5, TP HCM</span>
              </li>
              <li className="flex items-start gap-2.5">
                <div className="w-7 h-7 rounded-md bg-primary/10 flex items-center justify-center shrink-0 mt-0.5">
                  <Phone className="w-3.5 h-3.5 text-primary" />
                </div>
                <div>
                  <p>090 955 0708</p>
                  <p>088 828 1038</p>
                  <p>088 833 3028</p>
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <div className="w-7 h-7 rounded-md bg-primary/10 flex items-center justify-center shrink-0 mt-0.5">
                  <Mail className="w-3.5 h-3.5 text-primary" />
                </div>
                <span>ctyducam@gmail.com</span>
              </li>
            </ul>
          </div>

          {/* Column 2: Business Details */}
          <div>
            <h4 className="font-bold text-foreground mb-5 pb-2 border-b-2 border-primary inline-block">
              CÔNG TY TNHH DƯ CẨM
            </h4>
            <ul className="space-y-3 text-sm text-muted-foreground leading-relaxed">
              <li>
                <span className="text-primary font-semibold">Địa chỉ:</span>{" "}
                Số 9, Lê Quang Định, Phường 13, Quận 5, TP Hồ Chí Minh
              </li>
              <li>
                <span className="text-primary font-semibold">Mã số Thuế:</span>{" "}
                0315326855
              </li>
              <li>
                <span className="text-primary font-semibold">Ngày thành lập:</span>{" "}
                16/10/2018
              </li>
              <li>
                <span className="text-primary font-semibold">Nơi đăng ký:</span>{" "}
                Sở kế hoạch và đầu tư Hồ Chí Minh
              </li>
              <li>
                <span className="text-primary font-semibold">Đại diện pháp luật:</span>{" "}
                Dư Lệ Nhiên
              </li>
            </ul>
          </div>

          {/* Column 3: Recent Posts */}
          <div>
            <h4 className="font-bold text-foreground mb-5 pb-2 border-b-2 border-primary inline-block">
              BÀI VIẾT MỚI
            </h4>
            <ul className="space-y-4">
              {recentPosts.map((post) => (
                <li key={post} className="border-b border-border/60 pb-3 last:border-0 last:pb-0">
                  <a href="#" className="flex items-start gap-3 group">
                    <div className="w-14 h-11 rounded-lg bg-primary/10 shrink-0 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                      <FileText className="w-4 h-4 text-primary" />
                    </div>
                    <span className="text-sm text-muted-foreground group-hover:text-primary transition-colors leading-snug line-clamp-2">
                      {post}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Useful Links */}
          <div>
            <h4 className="font-bold text-foreground mb-5 pb-2 border-b-2 border-primary inline-block">
              LIÊN KẾT HỮU ÍCH
            </h4>
            <ul className="space-y-2.5">
              {usefulLinks.map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors group"
                  >
                    <ChevronRight className="w-3.5 h-3.5 text-primary/50 group-hover:text-primary group-hover:translate-x-0.5 transition-all" />
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="bg-primary">
        <div className="container py-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-primary-foreground/90">
          <p>© 2020 – Bản quyền thuộc về <span className="font-bold text-primary-foreground">THIẾT BỊ ĐIỆN DƯ CẨM</span></p>
          <p className="font-medium">www.thietbidienducam.com</p>
        </div>
      </div>
    </footer>
  );
}
