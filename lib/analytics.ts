/** Google Analytics 4 (Consent Mode v2). Mặc định từ chối, chỉ bật khi khách đồng ý trên banner. */
export const GA_ID = process.env.NEXT_PUBLIC_GA_ID || "G-850J3VE2N5";
export const CONSENT_KEY = "aisys-consent";
export const CONSENT_EVENT = "aisys:consent-open";

/**
 * Phải chạy TRƯỚC khi tải gtag.js để trạng thái "denied" có sẵn trong dataLayer
 * (Luật 91/2025/QH15: định danh analytics là dữ liệu cá nhân, cần opt-in). Không chạy quảng cáo nên ad_* luôn denied.
 */
export const gaInitScript = `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}
gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'denied',wait_for_update:500});
try{if(localStorage.getItem('${CONSENT_KEY}')==='granted'){gtag('consent','update',{analytics_storage:'granted'});}}catch(e){}
gtag('js',new Date());gtag('config','${GA_ID}');`;
