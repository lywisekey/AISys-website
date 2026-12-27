/**
 * Google Analytics 4 (Consent Mode v2).
 * Chỉ khách ở Việt Nam (Luật 91/2025/QH15: định danh analytics là dữ liệu cá nhân, cần opt-in) và EU/EEA/UK/CH (GDPR)
 * phải bấm "Cho phép" mới đo; nơi khác đo luôn, không hiện banner. Không chạy quảng cáo nên ad_* luôn denied.
 */
export const GA_ID = process.env.NEXT_PUBLIC_GA_ID || "G-850J3VE2N5";
export const CONSENT_KEY = "aisys-consent";
export const CONSENT_EVENT = "aisys:consent-open";
/** Cookie mã quốc gia (2 chữ) do proxy.ts đặt từ header x-vercel-ip-country. */
export const GEO_COOKIE = "aisys-geo";

/** Nơi cần xin phép trước: Việt Nam + EU-27, Iceland, Liechtenstein, Na Uy, Anh, Thuỵ Sĩ. */
export const CONSENT_COUNTRIES = [
  "VN",
  "AT", "BE", "BG", "HR", "CY", "CZ", "DK", "EE", "FI", "FR", "DE", "GR", "HU", "IE", "IT", "LV", "LT", "LU", "MT", "NL",
  "PL", "PT", "RO", "SK", "SI", "ES", "SE",
  "IS", "LI", "NO", "GB", "CH",
];

/**
 * Đoạn JS (chạy trong trình duyệt) trả về true nếu khách cần xin phép.
 * Không biết quốc gia (chạy local, thiếu cookie) thì coi như cần xin phép cho an toàn.
 */
const needsConsentJs = `(function(){var m=document.cookie.match(/(?:^|; )${GEO_COOKIE}=([A-Z]{2})/);return !m||${JSON.stringify(CONSENT_COUNTRIES)}.indexOf(m[1])>=0;})()`;

/** Dùng trong client component (banner). */
export function needsConsent(): boolean {
  const m = document.cookie.match(new RegExp(`(?:^|; )${GEO_COOKIE}=([A-Z]{2})`));
  return !m || CONSENT_COUNTRIES.includes(m[1]);
}

/**
 * Phải chạy TRƯỚC khi tải gtag.js để trạng thái consent có sẵn trong dataLayer.
 * Lựa chọn đã lưu trên banner (kể cả khi mở lại từ footer) luôn được ưu tiên.
 */
export const gaInitScript = `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}
var c=null;try{c=localStorage.getItem('${CONSENT_KEY}');}catch(e){}
var a=c==='granted'||(c!=='denied'&&!${needsConsentJs});
gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:a?'granted':'denied',wait_for_update:500});
gtag('js',new Date());gtag('config','${GA_ID}');`;
