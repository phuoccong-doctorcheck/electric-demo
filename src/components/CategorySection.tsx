import { Zap, Cable, Lightbulb, Gauge, Power, ToggleRight, Box, CircuitBoard } from "lucide-react";
import { Link } from "react-router-dom";

const categories = [
  { name: "Cầu Dao & Contactor", icon: Power, count: "120+", slug: "cau-dao-contactor" },
  { name: "Dây & Cáp Điện", icon: Cable, count: "85+", slug: "day-cap-dien" },
  { name: "Đèn & Chiếu Sáng", icon: Lightbulb, count: "200+", slug: "den-chieu-sang" },
  { name: "Công Tắc & Ổ Cắm", icon: ToggleRight, count: "150+", slug: "cong-tac-o-cam" },
  { name: "Tủ Điện", icon: Box, count: "60+", slug: "tu-dien" },
  { name: "Đồng Hồ Đo", icon: Gauge, count: "45+", slug: "dong-ho-do" },
  { name: "Thiết Bị Tự Động", icon: CircuitBoard, count: "90+", slug: "thiet-bi-tu-dong" },
  { name: "Phụ Kiện Điện", icon: Zap, count: "300+", slug: "phu-kien-dien" },
];

export default function CategorySection() {
  return (
    <section className="py-12 md:py-16">
      <div className="container">
        <div className="text-center mb-10">
          <h2 className="text-2xl sm:text-3xl font-bold text-foreground">Danh Mục Sản Phẩm</h2>
          <p className="mt-2 text-muted-foreground">Đầy đủ thiết bị điện cho mọi nhu cầu</p>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {categories.map((cat) => (
            <Link
              key={cat.name}
              to={`/danh-muc/${cat.slug}`}
              className="group flex flex-col items-center gap-3 p-6 rounded-xl bg-card border border-border hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5 transition-all duration-300 hover:-translate-y-1"
            >
              <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300">
                <cat.icon className="w-6 h-6 text-primary group-hover:text-primary-foreground transition-colors duration-300" />
              </div>
              <h3 className="font-semibold text-sm text-center text-foreground">{cat.name}</h3>
              <span className="text-xs text-muted-foreground">{cat.count} sản phẩm</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
