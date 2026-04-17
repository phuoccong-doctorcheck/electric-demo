import { Calendar, User, ArrowRight } from "lucide-react";

const blogPosts = [
  {
    id: 1,
    image: "https://images.unsplash.com/photo-1621905252507-b35492CC74b4?w=600&h=400&fit=crop",
    date: { day: "20", month: "Th6" },
    tag: "Kiến thức",
    title: "Cáp Thép Chằng 5/8, 3/8 Chất Lượng, Giá Rẻ",
    excerpt: "Đi đến bất kỳ đâu, bạn cũng có thể nhìn thấy cáp thép ở xung quanh. Bởi tính ứng dụng cao và giúp ích được nhiều...",
    author: "tuananh",
  },
  {
    id: 2,
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=600&h=400&fit=crop",
    date: { day: "18", month: "Th6" },
    tag: "Hướng dẫn",
    title: "Cáp Duplex 2×11 Ở Đâu Chất Lượng Và Uy Tín Nhất?",
    excerpt: "Cáp Duplex 2x11 là một trong những loại cáp thông dụng; chúng được ứng dụng rất nhiều trong cuộc sống hiện đại...",
    author: "tuananh",
  },
  {
    id: 3,
    image: "https://images.unsplash.com/photo-1544724107-6d5c4caaff30?w=600&h=400&fit=crop",
    date: { day: "15", month: "Th6" },
    tag: "Kiến thức",
    title: "Cáp Điều Khiển Altek Kabel – Nhận Thông Tin Chi Tiết",
    excerpt: "Cáp điều khiển Altek Kabel và cáp điều khiển Lapp Kabel là một trong hai loại cáp sở hữu nhiều tính năng ưu việt...",
    author: "tuananh",
  },
];

export default function BlogSection() {
  return (
    <section className="py-16 md:py-24 bg-muted/30">
      <div className="container">
        {/* Header */}
        <div className="flex items-end justify-between mb-12">
          <div>
            <span className="text-primary text-sm font-bold tracking-widest uppercase">
              Blog
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-foreground mt-2">
              Tin Tức Cập Nhật
            </h2>
            <p className="text-muted-foreground mt-2 max-w-md">
              Kiến thức, hướng dẫn và tin tức mới nhất về thiết bị điện
            </p>
          </div>
          <a
            href="#"
            className="hidden sm:inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
          >
            Xem tất cả
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>

        {/* Grid */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {blogPosts.map((post) => (
            <article
              key={post.id}
              className="group bg-card rounded-2xl overflow-hidden shadow-sm border border-border/50 hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            >
              {/* Image */}
              <div className="relative overflow-hidden aspect-[3/2]">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
                {/* Date badge */}
                <div className="absolute top-4 left-4 bg-primary text-primary-foreground rounded-xl px-3 py-2 text-center leading-none shadow-lg">
                  <span className="block text-lg font-bold">{post.date.day}</span>
                  <span className="block text-[10px] font-semibold uppercase tracking-wider opacity-80">
                    {post.date.month}
                  </span>
                </div>
                {/* Tag */}
                <span className="absolute bottom-4 left-4 bg-primary/90 text-primary-foreground text-xs font-bold px-3 py-1.5 rounded-full backdrop-blur-sm">
                  {post.tag}
                </span>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-lg font-bold text-foreground leading-snug line-clamp-2 group-hover:text-primary transition-colors">
                  {post.title}
                </h3>
                <p className="text-muted-foreground text-sm mt-3 line-clamp-2 leading-relaxed">
                  {post.excerpt}
                </p>

                <div className="flex items-center justify-between mt-5 pt-4 border-t border-border/50">
                  <div className="flex items-center gap-2 text-muted-foreground text-xs">
                    <User className="w-3.5 h-3.5" />
                    <span>{post.author}</span>
                  </div>
                  <a
                    href="#"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:gap-2 transition-all"
                  >
                    Đọc thêm
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Mobile CTA */}
        <div className="mt-8 text-center sm:hidden">
          <a
            href="#"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-primary text-primary-foreground font-bold text-sm"
          >
            Xem tất cả bài viết
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
