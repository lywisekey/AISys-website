import type { LucideIcon } from "lucide-react";
import {
  Handshake,
  Layers,
  ScrollText,
  ShieldCheck,
  Target,
  UserCheck,
} from "lucide-react";

/**
 * Thông tin công ty AISys — nội dung gốc lấy từ aisys.vn (production), biên tập lại cho site mới.
 * Cập nhật số liệu tại đây khi có thay đổi.
 */

export const stats = [
  { value: "2020", label: "Năm thành lập", note: "6 năm làm AI ứng dụng" },
  { value: "3", label: "Kỹ sư in-house", note: "CV, LLM, MLOps — trao đổi thẳng với người viết code" },
  { value: "5", label: "Hệ thống production", note: "Đang vận hành hằng ngày, không dừng ở demo" },
  { value: "24h", label: "Thời gian phản hồi", note: "Kỹ sư đọc và trả lời, không qua sales" },
];

export type Principle = { icon: LucideIcon; title: string; description: string };

export const principles: Principle[] = [
  {
    icon: Target,
    title: "Nói thẳng làm được hay không",
    description: "Buổi đầu tiên là để nghe bài toán và xem dữ liệu. Nếu AI không phải lời giải phù hợp, chúng tôi nói ngay.",
  },
  {
    icon: Layers,
    title: "Dữ liệu thật, không phải demo",
    description: "Phiên bản đầu tiên chạy trên dữ liệu của chính bạn sau 2–4 tuần, rồi chạy song song với quy trình cũ cho tới khi số liệu đủ tin cậy.",
  },
  {
    icon: UserCheck,
    title: "Kỹ sư trả lời, không qua trung gian",
    description: "Người tư vấn cũng là người thiết kế và viết code. Không có lớp sales hay account manager ở giữa.",
  },
  {
    icon: ShieldCheck,
    title: "Dữ liệu ở lại chỗ của bạn",
    description: "Triển khai on-prem khi cần, giới hạn quyền rõ ràng, ghi log mọi thao tác và có người duyệt ở bước rủi ro cao.",
  },
  {
    icon: ScrollText,
    title: "Chi phí cố định, phạm vi rõ ràng",
    description: "Phạm vi, mốc bàn giao và chi phí được chốt từ đầu. Không phát sinh ngầm.",
  },
  {
    icon: Handshake,
    title: "Bàn giao trọn vẹn",
    description: "Mã nguồn, tài liệu và hướng dẫn vận hành thuộc về bạn. Đồng hành bảo trì nếu bạn cần.",
  },
];

export type TeamMember = { name: string; initials: string; role: string; bio: string };

export const team: TeamMember[] = [
  {
    name: "Dong Man",
    initials: "DM",
    role: "CTO",
    bio: "20 năm thiết kế và mở rộng hệ thống phần mềm cho doanh nghiệp và startup. Ở AISys, anh quyết định kiến trúc: thứ gì chạy trên thiết bị biên, thứ gì chạy trên máy chủ, và hệ thống có còn đứng vững sau ba năm.",
  },
  {
    name: "Ly Vu",
    initials: "LV",
    role: "Web-App Director",
    bio: "Kỹ sư full-stack, đưa sản phẩm đi từ ý tưởng đến ngày ra mắt. Ở AISys, anh dựng phần người dùng thật sự chạm vào: dashboard vận hành, ứng dụng web và mobile đứng trước các hệ thống AI.",
  },
  {
    name: "Tien Hoang",
    initials: "TH",
    role: "Tư vấn Chuyển đổi số",
    bio: "Tư vấn chuyển đổi số cho nhiều ngành, trên nền nhiều năm làm công nghệ thông tin ngân hàng — nơi khắt khe nhất về dữ liệu và tuân thủ. Ở AISys, anh làm rõ khách hàng bị ràng buộc những gì, và AI làm được đến đâu trong khuôn khổ đó.",
  },
];

export const fitCases = [
  {
    title: "Có dữ liệu hình ảnh chưa khai thác",
    description: "Camera, ảnh chụp, bản scan, video đang nằm im trong ổ cứng. Chúng tôi biến chúng thành tín hiệu máy đọc được và dùng được.",
  },
  {
    title: "Đội ngũ ngập trong việc lặp lại",
    description: "Nhập liệu, đối soát chứng từ, phân loại yêu cầu, trả lời cùng một câu hỏi mỗi ngày — phần việc AI agent làm tốt nhất.",
  },
  {
    title: "Đã thử AI nhưng dừng ở demo",
    description: "Chạy được trên laptop nhưng không đưa vào hệ thống thật được. Chúng tôi nhận cả phần tích hợp, vận hành và bàn giao.",
  },
  {
    title: "Cần tăng tốc mà chưa muốn tuyển",
    description: "Kỹ sư của chúng tôi tham gia đội bạn theo tháng: chung repo, chung sprint, và rút đi khi bạn đã tuyển đủ.",
  },
];

export const engagements = [
  {
    name: "Khảo sát & Đề xuất",
    meta: "1–2 tuần",
    points: [
      "Xem dữ liệu và hệ thống hiện có của bạn",
      "Đánh giá tính khả thi và rủi ro, nói rõ cái gì không làm được",
      "Kiến trúc đề xuất + kế hoạch triển khai",
      "Báo giá cố định cho giai đoạn tiếp theo",
    ],
    cta: "Bắt đầu khảo sát",
  },
  {
    name: "Dự án trọn gói",
    meta: "Theo phạm vi",
    featured: true,
    points: [
      "Phạm vi và mốc bàn giao chốt từ đầu",
      "Chi phí cố định, không phát sinh ngầm",
      "Tích hợp vào hệ thống đang chạy",
      "Bàn giao mã nguồn và tài liệu đầy đủ",
    ],
    cta: "Nói chuyện với kỹ sư",
  },
  {
    name: "Kỹ sư theo tháng",
    meta: "Ghép vào đội bạn",
    points: [
      "Kỹ sư CV / LLM / MLOps làm toàn thời gian cho bạn",
      "Chung repo, chung sprint với đội nội bộ",
      "Đổi hướng linh hoạt theo tuần",
      "Cam kết tối thiểu 3 tháng",
    ],
    cta: "Trao đổi nhu cầu",
  },
];

export const processSteps = [
  { title: "Buổi đầu 60 phút", description: "Nghe bài toán, xem dữ liệu bạn đang có. Nói thẳng làm được hay không." },
  { title: "Đề xuất & báo giá", description: "Phạm vi, mốc bàn giao, chi phí cố định. Gửi trong 5 ngày làm việc." },
  { title: "Phiên bản chạy đầu tiên", description: "2–4 tuần. Chạy trên dữ liệu thật của bạn, không phải demo dựng sẵn." },
  { title: "Tích hợp hệ thống", description: "Nối vào ERP, CRM, PLC, kho dữ liệu hoặc ứng dụng bạn đang dùng." },
  { title: "Chạy thử song song", description: "Chạy cùng quy trình cũ cho tới khi số liệu đủ để bạn tin." },
  { title: "Bàn giao & đồng hành", description: "Mã nguồn, tài liệu, hướng dẫn vận hành. Gói bảo trì nếu bạn cần." },
];

