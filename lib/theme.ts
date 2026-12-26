export type Theme = "dark" | "light";
export const THEME_STORAGE_KEY = "aisys-theme";

/** Chạy trong <head> trước khi render để áp theme đã lưu, tránh nháy màu. */
export const themeInitScript = `try{var t=localStorage.getItem("${THEME_STORAGE_KEY}");if(t==="light"||t==="dark")document.documentElement.dataset.theme=t}catch(e){}`;
