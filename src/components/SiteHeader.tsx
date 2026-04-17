import { useState } from "react";
import { Search, ShoppingCart, User, Phone, Menu, X, ChevronDown } from "lucide-react";

const categories = [
  "Băng Keo Các Loại",
  "Cos Bấm & Ống Nối",
  "Ống Luồn Dây Điện",
  "Sứ Cách Điện",
  "Tủ Điện",
  "Cầu Dao & Contactor",
  "Công Tắc",
  "Dây & Cáp Điện",
  "Đèn Báo Các Loại",
  "Đồng Hồ Đo",
];

const navItems = [
  { label: "Trang Chủ", href: "#" },
  { label: "Sản Phẩm", href: "#products" },
  { label: "Tin Tức", href: "#" },
  { label: "Liên Hệ", href: "#contact" },
];

const megaMenuCategories = [
  { title: "Thiết Bị Đóng Cắt", items: ["Cầu Dao", "Contactor", "Công Tắc", "Aptomat"] },
  { title: "Dây & Cáp Điện", items: ["Cáp Đồng", "Cáp Nhôm", "Dây Điện Dân Dụng", "Cáp Ngầm"] },
  { title: "Đèn & Chiếu Sáng", items: ["Đèn LED", "Đèn Báo", "Đèn Pha", "Đèn Ống"] },
  { title: "Phụ Kiện", items: ["Ống Luồn", "Băng Keo", "Cos Bấm", "Tủ Điện"] },
];

export default function SiteHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-background shadow-sm">
      {/* Top bar */}
      <div className="container flex items-center justify-between gap-4 py-4">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2 shrink-0">
          <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center">
            <span className="text-primary-foreground font-bold text-lg">DC</span>
          </div>
          <span className="text-xl font-bold tracking-tight text-foreground hidden sm:block">
            DƯ CẨM
          </span>
        </a>

        {/* Search */}
        <div className="flex-1 max-w-2xl hidden md:flex items-center border border-border rounded-lg overflow-hidden bg-secondary/50 focus-within:ring-2 focus-within:ring-primary/30 transition-shadow">
          <input
            type="text"
            placeholder="Tìm kiếm sản phẩm..."
            className="flex-1 px-4 py-2.5 bg-transparent text-sm outline-none text-foreground placeholder:text-muted-foreground"
          />
          <button className="px-4 py-2.5 bg-primary text-primary-foreground hover:bg-primary/90 transition-colors">
            <Search className="w-4 h-4" />
          </button>
        </div>

        {/* Right actions */}
        <div className="flex items-center gap-3 sm:gap-5 shrink-0">
          <a href="tel:0909550708" className="hidden lg:flex items-center gap-2 text-sm font-medium text-foreground hover:text-primary transition-colors">
            <Phone className="w-4 h-4 text-primary" />
            090 955 0708
          </a>
          <button className="p-2 rounded-lg hover:bg-secondary transition-colors relative">
            <ShoppingCart className="w-5 h-5 text-foreground" />
            <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-primary text-primary-foreground text-[10px] font-bold flex items-center justify-center">
              0
            </span>
          </button>
          <button className="p-2 rounded-lg hover:bg-secondary transition-colors">
            <User className="w-5 h-5 text-foreground" />
          </button>
          <button
            className="p-2 rounded-lg hover:bg-secondary transition-colors md:hidden"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Nav bar */}
      <nav className="bg-primary hidden md:block">
        <div className="container flex items-center gap-1">
          {/* Categories mega menu trigger */}
          <div
            className="relative"
            onMouseEnter={() => setMegaOpen(true)}
            onMouseLeave={() => setMegaOpen(false)}
          >
            <button className="flex items-center gap-2 px-5 py-3 text-sm font-semibold text-primary-foreground hover:bg-primary-foreground/10 transition-colors">
              <Menu className="w-4 h-4" />
              Danh Mục
              <ChevronDown className="w-3 h-3" />
            </button>

            {megaOpen && (
              <div className="absolute top-full left-0 w-[700px] bg-background rounded-b-lg shadow-xl border border-border p-6 grid grid-cols-4 gap-6 animate-fade-in z-50">
                {megaMenuCategories.map((col) => (
                  <div key={col.title}>
                    <h4 className="font-semibold text-sm text-foreground mb-3">{col.title}</h4>
                    <ul className="space-y-2">
                      {col.items.map((item) => (
                        <li key={item}>
                          <a href="#" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                            {item}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="h-5 w-px bg-primary-foreground/20" />

          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="px-4 py-3 text-sm font-medium text-primary-foreground/90 hover:text-primary-foreground hover:bg-primary-foreground/10 transition-colors"
            >
              {item.label}
            </a>
          ))}

          <div className="ml-auto hidden lg:flex items-center gap-2 text-primary-foreground text-sm font-medium px-4">
            <Phone className="w-4 h-4" />
            Hỗ trợ 24/7: 090 955 0708
          </div>
        </div>
      </nav>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden bg-background border-t border-border animate-fade-in">
          <div className="p-4">
            <div className="flex items-center border border-border rounded-lg overflow-hidden mb-4">
              <input
                type="text"
                placeholder="Tìm kiếm sản phẩm..."
                className="flex-1 px-4 py-2.5 bg-transparent text-sm outline-none"
              />
              <button className="px-4 py-2.5 bg-primary text-primary-foreground">
                <Search className="w-4 h-4" />
              </button>
            </div>
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="block py-3 px-2 text-sm font-medium text-foreground hover:text-primary border-b border-border/50"
                onClick={() => setMobileOpen(false)}
              >
                {item.label}
              </a>
            ))}
            <div className="pt-4">
              <p className="text-sm font-semibold text-foreground mb-2">Danh mục</p>
              <div className="grid grid-cols-2 gap-2">
                {categories.slice(0, 8).map((cat) => (
                  <a key={cat} href="#" className="text-sm text-muted-foreground py-1.5 hover:text-primary">
                    {cat}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
