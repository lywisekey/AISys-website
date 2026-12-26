/**
 * Ảnh của AISys (lấy từ aisys.vn, lưu tại /public/images).
 * Thêm ảnh mới: đặt file vào /public/images/... và khai báo kích thước gốc ở đây.
 */
export type Media = {
  src: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
  tag: string;
};

export const work = {
  aoi: {
    src: "/images/work/aoi-dashboard.webp",
    width: 1792,
    height: 1344,
    alt: "Dashboard AOI: 12 luồng camera trực tiếp, gắn cờ lỗi hàn và vết nứt",
    caption: "Kiểm tra ngoại quan tự động trên dây chuyền SMT — nhiều camera, 30 FPS, gắn cờ lỗi theo thời gian thực",
    tag: "Vision Agent",
  },
  inspection: {
    src: "/images/work/inspection-frame.webp",
    width: 1920,
    height: 1200,
    alt: "Khung hình kiểm tra: phát hiện cầu thiếc, vết nứt và mối hàn đạt chuẩn",
    caption: "Phát hiện lỗi hàn và vết nứt trên bo mạch, kèm độ tin cậy cho từng vùng",
    tag: "Vision Agent",
  },
  video: {
    src: "/images/work/video-dashboard.webp",
    width: 1920,
    height: 1280,
    alt: "Dashboard Video AI: 9 module lắp ráp, một module thiếu ốc vít",
    caption: "Phân tích video dây chuyền lắp ráp — phát hiện module thiếu ốc vít",
    tag: "Vision Agent",
  },
  document: {
    src: "/images/work/document-agent.webp",
    width: 2048,
    height: 1152,
    alt: "Agent xử lý tài liệu: chứng nhận phân tích (COA) được chuyển thành JSON để nhập ERP",
    caption: "Agent đọc chứng từ COA/hoá đơn → JSON có cấu trúc → đồng bộ ERP",
    tag: "Document Agent",
  },
} satisfies Record<string, Media>;

export const showcase: Media[] = [work.aoi, work.inspection, work.video, work.document];

export const teamPhotos: Record<string, string> = {
  "Dong Man": "/images/team/dong-man.webp",
  "Ly Vu": "/images/team/ly-vu.webp",
  "Tien Hoang": "/images/team/tien-hoang.webp",
};

export const toolgoLockup = { src: "/images/brand/toolgo-lockup.png", width: 336, height: 90 };
