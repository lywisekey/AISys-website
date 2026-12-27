/**
 * Ảnh của AISys (lấy từ aisys.vn, lưu tại /public/images).
 * Thêm ảnh mới: đặt file vào /public/images/... và khai báo kích thước gốc ở đây.
 */
export const teamPhotos: Record<string, string> = {
  "Dong Man": "/images/team/dong-man.webp",
  "Ly Vu": "/images/team/ly-vu.webp",
  "Tien Hoang": "/images/team/tien-hoang.webp",
};

/** Hồ sơ công khai của từng người (đưa vào sameAs của Person và hiện trên trang About). Chỉ thêm link người đó xác nhận. */
export const teamProfiles: Record<string, string[]> = {
  "Ly Vu": ["https://www.linkedin.com/in/ly-vu-403025110/"],
};

export const toolgoLockup = { src: "/images/brand/toolgo-lockup.png", width: 336, height: 90 };
