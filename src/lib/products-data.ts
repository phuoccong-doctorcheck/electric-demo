export interface Product {
  id: number;
  name: string;
  price: number;
  oldPrice: number | null;
  tag: string | null;
  category: string;
  brand: string;
  image?: string;
}

export const categories = [
  { slug: "cau-dao-contactor", name: "Cầu Dao & Contactor" },
  { slug: "day-cap-dien", name: "Dây & Cáp Điện" },
  { slug: "den-chieu-sang", name: "Đèn & Chiếu Sáng" },
  { slug: "cong-tac-o-cam", name: "Công Tắc & Ổ Cắm" },
  { slug: "tu-dien", name: "Tủ Điện" },
  { slug: "dong-ho-do", name: "Đồng Hồ Đo" },
  { slug: "thiet-bi-tu-dong", name: "Thiết Bị Tự Động" },
  { slug: "phu-kien-dien", name: "Phụ Kiện Điện" },
];

export const allProducts: Product[] = [
  // Cầu Dao & Contactor
  { id: 1, name: "Aptomat Schneider 2P 20A", price: 185000, oldPrice: 220000, tag: "Bán chạy", category: "cau-dao-contactor", brand: "Schneider" },
  { id: 2, name: "Contactor Chint 18A 220V", price: 155000, oldPrice: null, tag: null, category: "cau-dao-contactor", brand: "Chint" },
  { id: 3, name: "MCCB Schneider 3P 100A", price: 1250000, oldPrice: 1400000, tag: "Giảm giá", category: "cau-dao-contactor", brand: "Schneider" },
  { id: 4, name: "Aptomat LS 3P 32A", price: 320000, oldPrice: null, tag: null, category: "cau-dao-contactor", brand: "LS" },
  { id: 5, name: "Contactor Schneider LC1D09 9A", price: 285000, oldPrice: 320000, tag: null, category: "cau-dao-contactor", brand: "Schneider" },
  { id: 6, name: "RCBO Chint 1P+N 16A 30mA", price: 195000, oldPrice: null, tag: "Mới", category: "cau-dao-contactor", brand: "Chint" },

  // Dây & Cáp Điện
  { id: 7, name: "Cáp điện Cadivi CVV 3x2.5", price: 45000, oldPrice: null, tag: null, category: "day-cap-dien", brand: "Cadivi" },
  { id: 8, name: "Dây điện đơn Cadivi 1x1.5", price: 12000, oldPrice: null, tag: null, category: "day-cap-dien", brand: "Cadivi" },
  { id: 9, name: "Cáp ngầm Cadivi CXV 3x6", price: 125000, oldPrice: 145000, tag: "Giảm giá", category: "day-cap-dien", brand: "Cadivi" },
  { id: 10, name: "Dây điện Trần Phú 2x1.0", price: 18000, oldPrice: null, tag: null, category: "day-cap-dien", brand: "Trần Phú" },

  // Đèn & Chiếu Sáng
  { id: 11, name: "Đèn LED Panel 600x600 48W", price: 320000, oldPrice: 380000, tag: "Giảm giá", category: "den-chieu-sang", brand: "Rạng Đông" },
  { id: 12, name: "Đèn LED Âm Trần 9W", price: 65000, oldPrice: null, tag: null, category: "den-chieu-sang", brand: "Rạng Đông" },
  { id: 13, name: "Đèn LED Tube T8 1.2m 18W", price: 48000, oldPrice: 55000, tag: "Bán chạy", category: "den-chieu-sang", brand: "Rạng Đông" },
  { id: 14, name: "Đèn Pha LED 50W IP65", price: 185000, oldPrice: null, tag: null, category: "den-chieu-sang", brand: "Philips" },
  { id: 15, name: "Đèn LED Bulb 12W E27", price: 35000, oldPrice: null, tag: null, category: "den-chieu-sang", brand: "Philips" },
  { id: 16, name: "Đèn LED Panel Tròn 18W", price: 95000, oldPrice: 120000, tag: null, category: "den-chieu-sang", brand: "Rạng Đông" },

  // Công Tắc & Ổ Cắm
  { id: 17, name: "Công tắc Panasonic Wide", price: 65000, oldPrice: null, tag: null, category: "cong-tac-o-cam", brand: "Panasonic" },
  { id: 18, name: "Ổ cắm đôi Panasonic Wide", price: 85000, oldPrice: null, tag: null, category: "cong-tac-o-cam", brand: "Panasonic" },
  { id: 19, name: "Mặt nạ 3 thiết bị Schneider Zencelo", price: 120000, oldPrice: 150000, tag: "Hot", category: "cong-tac-o-cam", brand: "Schneider" },
  { id: 20, name: "Công tắc đèn cầu thang Panasonic", price: 75000, oldPrice: null, tag: null, category: "cong-tac-o-cam", brand: "Panasonic" },
  { id: 21, name: "Ổ cắm chống giật Sino 3 lỗ", price: 45000, oldPrice: null, tag: "Mới", category: "cong-tac-o-cam", brand: "Sino" },

  // Tủ Điện
  { id: 22, name: "Tủ điện âm tường 12 way", price: 280000, oldPrice: 350000, tag: "Hot", category: "tu-dien", brand: "Sino" },
  { id: 23, name: "Tủ điện nổi 6 way", price: 120000, oldPrice: null, tag: null, category: "tu-dien", brand: "Sino" },
  { id: 24, name: "Tủ điện công nghiệp 24 way", price: 650000, oldPrice: 750000, tag: null, category: "tu-dien", brand: "LS" },

  // Đồng Hồ Đo
  { id: 25, name: "Đồng hồ đo vạn năng Kyoritsu", price: 890000, oldPrice: 980000, tag: null, category: "dong-ho-do", brand: "Kyoritsu" },
  { id: 26, name: "Ampe kìm Hioki CM3281", price: 2500000, oldPrice: null, tag: null, category: "dong-ho-do", brand: "Hioki" },
  { id: 27, name: "Đồng hồ đo điện trở đất Kyoritsu 4105A", price: 4200000, oldPrice: 4500000, tag: null, category: "dong-ho-do", brand: "Kyoritsu" },

  // Thiết Bị Tự Động
  { id: 28, name: "Timer hẹn giờ Chint NKG3", price: 185000, oldPrice: null, tag: null, category: "thiet-bi-tu-dong", brand: "Chint" },
  { id: 29, name: "Rơ le trung gian Omron MY2N", price: 95000, oldPrice: null, tag: "Bán chạy", category: "thiet-bi-tu-dong", brand: "Omron" },
  { id: 30, name: "PLC Mitsubishi FX1N-14MR", price: 3500000, oldPrice: 3800000, tag: null, category: "thiet-bi-tu-dong", brand: "Mitsubishi" },

  // Phụ Kiện Điện
  { id: 31, name: "Ống luồn PVC D20 Sino", price: 12000, oldPrice: null, tag: null, category: "phu-kien-dien", brand: "Sino" },
  { id: 32, name: "Băng keo cách điện 3M", price: 18000, oldPrice: null, tag: null, category: "phu-kien-dien", brand: "3M" },
  { id: 33, name: "Đầu cos đồng thau 6mm²", price: 3000, oldPrice: null, tag: null, category: "phu-kien-dien", brand: "Khác" },
  { id: 34, name: "Máng cáp nhựa 40x25", price: 22000, oldPrice: 28000, tag: null, category: "phu-kien-dien", brand: "Sino" },
  { id: 35, name: "Domino nối dây 10A", price: 5000, oldPrice: null, tag: null, category: "phu-kien-dien", brand: "Khác" },
];
