import type { ProductSlug } from "@/lib/site";

/**
 * Nội dung chi tiết cho 4 trụ cột (khớp `products` trong lib/site.ts).
 * Tổng hợp từ aisys.vn, linkosys.com/services và các webapp đang chạy (AI Agents: Nexa — nexa.dxvn.tech; AI Security: Hydra — hydra.dxvn.tech; AI SEO: SEO Autopilot — seo.dxvn.tech; Software Factory: Orgo — orgo.dxvn.tech), biên tập lại bằng tiếng Việt.
 */

export type Pillar = {
  slug: ProductSlug;
  headline: string;
  intro: string;
  cta: string;
  ctaNote: string;
  /** Các mảng năng lực được gộp vào trụ cột này (hiển thị dạng chip) */
  includes: string[];
  problems: { title: string; answer: string }[];
  capabilities: { title: string; description: string }[];
  value: string[];
  approach: { title: string; description: string }[];
  tech: { group: string; items: string[] }[];
  faq: { q: string; a: string }[];
  /** Tiêu đề cho cảnh mô phỏng động trên trang */
  sceneTitle: string;
  /** Câu ngắn dưới tiêu đề hero (câu đầu được nhấn mạnh) */
  summary: string;
};

export const pillars: Pillar[] = [
  /* ───────────────────── Enterprise AI Agents ───────────────────── */
  {
    slug: "ai-agents",
    summary: "Giao việc bằng lời, duyệt việc quan trọng. Agent tự chạy theo lịch hoặc sự kiện, nối vào hệ thống bạn đang dùng và ghi lại mọi lần chạy.",
    sceneTitle: "Một hoá đơn đi từ hộp thư vào sổ chi phí, có người duyệt",
    headline: "Dịch vụ AI Agent cho doanh nghiệp: đội agent làm việc trong hệ thống của bạn",
    intro:
      "AISys là công ty phát triển AI agent (AI agent development company): chúng tôi làm enterprise AI agents cho doanh nghiệp, xây dựng và triển khai trên nền tảng Nexa. Mỗi agent có chỉ dẫn, model, công cụ và ngân sách riêng. Nhân viên giao việc bằng ngôn ngữ tự nhiên, duyệt những thao tác quan trọng và để agent tự chạy theo lịch hoặc theo sự kiện. Agent được nối vào chính các hệ thống bạn đang dùng, quyền truy cập được giới hạn rõ, và mọi lần chạy đều ghi lại người yêu cầu, model, chi phí và kết quả.",
    cta: "Trao đổi quy trình cần tự động hoá",
    ctaNote: "Mô tả quy trình đang tốn nhiều công nhất. Chúng tôi dựng thử agent trên dữ liệu thật để bạn đánh giá trước khi quyết định.",
    includes: ["Nền tảng Nexa", "Agent & Agent Builder", "Workflow & Routine", "Knowledge base (RAG)", "Document & Vision Agent", "Kênh chat: Slack, Teams, Zalo…"],
    problems: [
      {
        title: "Nhân viên mất hàng giờ cho việc lặp lại mỗi ngày",
        answer: "Giao cho agent phần nghiên cứu, tổng hợp, soạn thảo và nhập liệu. Routine chạy theo lịch, chẳng hạn bản tin 8 giờ sáng hay báo cáo tuần, và kết quả gửi thẳng về Inbox.",
      },
      {
        title: "Ngày nào cũng trả lời cùng một câu hỏi",
        answer: "Agent trả lời từ knowledge base của công ty, câu nào cũng dẫn nguồn tài liệu. Câu hỏi agent chưa trả lời được sẽ hiện ở mục Knowledge gaps để bổ sung tài liệu.",
      },
      {
        title: "Sợ AI tự gửi email, đẩy code hay ghi dữ liệu sai",
        answer: "Thao tác có tác động ra bên ngoài phải qua bước duyệt. Người phụ trách nhận yêu cầu trong Inbox, có thể sửa nội dung rồi chọn Duyệt, Từ chối hoặc Từ chối kèm góp ý để agent làm lại.",
      },
      {
        title: "Quy trình nhiều bước, chạy qua nhiều hệ thống",
        answer: "Vẽ workflow trên canvas: trigger, bước AI, rẽ nhánh, chờ người duyệt, rồi ghi vào Sheets hoặc gửi Teams. Workflow có thể chạy thử bản nháp trước khi publish.",
      },
      {
        title: "Chi phí AI khó kiểm soát",
        answer: "Mỗi agent có ngân sách tháng, giới hạn số bước mỗi lần chạy và cơ chế chống vòng lặp. Trang Activity cho thấy chi phí theo từng lần chạy, từng agent và từng model.",
      },
      {
        title: "Chứng từ và hình ảnh chưa được khai thác",
        answer: "Document Agent chuyển hoá đơn, COA và hợp đồng thành dữ liệu có cấu trúc cho ERP. Vision Agent đọc ảnh và video từ camera để phát hiện lỗi, rồi đẩy kết quả vào hệ thống vận hành.",
      },
    ],
    capabilities: [
      {
        title: "Agent có phiên bản",
        description: "Mỗi agent gồm chỉ dẫn, model kèm model dự phòng, bộ công cụ và giới hạn chi phí. Sửa trên bản nháp, kiểm thử trong panel Test rồi mới Publish; khôi phục được phiên bản cũ bất cứ lúc nào.",
      },
      {
        title: "Agent Builder & mẫu có sẵn",
        description: "Mô tả bằng lời là Agent Builder dựng agent cho bạn. Có thể bắt đầu từ mẫu, hoặc import agent từ file YAML.",
      },
      {
        title: "Workflow kéo thả",
        description: "13 loại trigger (thủ công, lịch, sự kiện…) cùng các bước AI, rẽ nhánh, vòng lặp, chờ duyệt, xử lý dữ liệu, chạy code Python/JS, và kết nối Gmail, Drive, Sheets, Outlook, Excel, Teams.",
      },
      {
        title: "Routine theo lịch hoặc sự kiện",
        description: "Chạy agent mỗi 15 phút, hằng giờ, hằng ngày, chỉ ngày làm việc hoặc theo biểu thức cron, có múi giờ riêng. Có thể kích hoạt bằng webhook từ GitHub, HubSpot, Zendesk và các hệ thống khác.",
      },
      {
        title: "Knowledge base có dẫn nguồn",
        description: "Upload tài liệu, xem trước cách tách đoạn rồi index để tìm kiếm. Agent trả lời kèm trích dẫn. Có thêm bảng dữ liệu agent đọc ghi được, skill chuẩn hoá cách làm việc và context cố định.",
      },
      {
        title: "Hơn 180 tích hợp qua MCP",
        description: "Google, Microsoft, Slack, GitHub, Notion, Odoo, PostgreSQL… và MCP server riêng của bạn. API key được lưu mã hoá trong Vault, không bao giờ hiển thị lại.",
      },
      {
        title: "Agent có mặt ở mọi kênh",
        description: "Telegram, Slack, Microsoft Teams, Google Chat, WhatsApp, Email, SMS, Zalo, widget trên website, trang riêng, Public API, và gọi thoại với agent.",
      },
      {
        title: "Duyệt, kiểm soát & audit",
        description: "Ba chế độ duyệt cho từng cuộc trò chuyện, quy tắc duyệt theo tổ chức, bắt buộc xác thực hai lớp, phân quyền theo vai trò và phòng ban, nhật ký hoạt động và chính sách lưu giữ dữ liệu.",
      },
      {
        title: "Đánh giá chất lượng",
        description: "Bộ câu hỏi mẫu (Datasets) để chạy Evals, so sánh chất lượng giữa các phiên bản agent trước khi đưa vào sử dụng.",
      },
    ],
    value: [
      "Việc lặp lại chạy tự động theo lịch, người chỉ duyệt kết quả",
      "Thao tác rủi ro luôn có người duyệt và lưu dấu vết",
      "Chi phí AI minh bạch đến từng lần chạy và từng agent",
    ],
    approach: [
      { title: "Chọn quy trình", description: "Xác định quy trình đáng tự động hoá nhất, dữ liệu agent được phép dùng và người chịu trách nhiệm duyệt." },
      { title: "Dựng agent", description: "Cấu hình agent, knowledge base và tích hợp trên Nexa; chạy thử trên dữ liệu thật trong 2–4 tuần." },
      { title: "Đưa vào vận hành", description: "Publish agent, workflow và routine; mở cho nhân viên qua web, ứng dụng Mac hoặc kênh chat họ đang dùng." },
      { title: "Theo dõi & tinh chỉnh", description: "Theo dõi tỉ lệ hoàn thành, chi phí và các lỗ hổng tri thức; chạy Evals trước mỗi phiên bản mới." },
    ],
    tech: [
      { group: "Model", items: ["Claude", "GPT / Codex", "Gemini", "Model dự phòng"] },
      { group: "Tri thức", items: ["RAG", "Embedding", "PyMuPDF", "LlamaParse", "Docling"] },
      { group: "Giao thức", items: ["MCP", "A2A", "Webhook", "REST API", "WebSocket"] },
      { group: "Tích hợp", items: ["Google Workspace", "Microsoft 365", "Slack", "GitHub", "Odoo", "Zalo"] },
      { group: "Vận hành", items: ["Sandbox chạy code", "Vault", "2FA", "Audit log", "Ngân sách"] },
    ],
    faq: [
      {
        q: "Nexa khác gì so với dùng ChatGPT hay Claude trực tiếp?",
        a: "Nexa là nền tảng cho cả tổ chức: agent được cấu hình và quản lý phiên bản tập trung, nối vào hệ thống nội bộ qua MCP, chạy theo lịch hoặc theo sự kiện, có bước duyệt, phân quyền, ngân sách và nhật ký. Bạn vẫn dùng các model như Claude, GPT hay Gemini, kể cả tài khoản đang có của bạn.",
      },
      {
        q: "Làm sao kiểm soát để agent không tự ý làm sai?",
        a: "Mỗi công cụ có thể bật bắt buộc duyệt. Người dùng chọn chế độ duyệt cho từng cuộc trò chuyện, còn quản trị viên đặt quy tắc chung cho tổ chức. Thao tác như gửi email, đẩy code hay ghi dữ liệu sẽ chờ người duyệt trong Inbox.",
      },
      {
        q: "Agent có trả lời được từ tài liệu nội bộ không?",
        a: "Có. Tài liệu được đưa vào knowledge base có phân quyền, agent trả lời kèm trích dẫn nguồn. Những câu hỏi tài liệu chưa có đáp án được gom vào mục Knowledge gaps để đội ngũ bổ sung.",
      },
      {
        q: "Nhân viên dùng agent ở đâu?",
        a: "Trên web, ứng dụng Mac (có thông báo khi cần duyệt) hoặc ngay trong Slack, Teams, Telegram, Zalo, email. Agent cũng có thể được nhúng thành widget trên website hoặc gọi qua API.",
      },
      {
        q: "Cần chuẩn bị gì để bắt đầu?",
        a: "Một quy trình cụ thể, người phụ trách duyệt và quyền truy cập vào các hệ thống liên quan. AISys lo phần cấu hình agent, tích hợp và bộ đánh giá; đội của bạn được hướng dẫn tự vận hành sau đó.",
      },
      // TO CONFIRM: case study thật (khách hàng, quy trình, số liệu trước/sau) — xem ghi chú ở services.en.ts.
      {
        q: "AI agent xử lý hoá đơn có người duyệt hoạt động thế nào?",
        a: "Đây là một workflow ví dụ trên Nexa. Email hoá đơn mới kích hoạt workflow, Document Agent đọc hoá đơn và chuyển thành dữ liệu có cấu trúc, rồi workflow chờ người phụ trách kế toán duyệt trong Inbox, ở đó họ có thể sửa, duyệt hoặc từ chối. Duyệt xong, dòng dữ liệu được ghi vào Google Sheets, Teams nhận thông báo và lần chạy được ghi log kèm chi phí. Phần mô phỏng ở đầu trang minh hoạ luồng này bằng dữ liệu mẫu.",
      },
      // TO CONFIRM: phục vụ khách hàng châu Âu, DPA, nơi xử lý dữ liệu, bên xử lý phụ, bằng chứng GDPR/EU AI Act — xem ghi chú ở services.en.ts.
      {
        q: "AI agent của AISys hỗ trợ gì khi đánh giá theo GDPR và EU AI Act?",
        a: "Các kiểm soát bạn có thể đưa vào đánh giá của mình: người duyệt trước thao tác có tác động ra bên ngoài, phân quyền theo vai trò và phòng ban, bắt buộc xác thực hai lớp, nhật ký hoạt động, chính sách lưu giữ dữ liệu và triển khai on-prem khi cần. Đây là kiểm soát kỹ thuật, không phải chứng nhận tuân thủ GDPR hay EU AI Act và không phải tư vấn pháp lý; bộ phận pháp chế của bạn quyết định yêu cầu nào áp dụng cho trường hợp của mình.",
      },
    ],
  },

  /* ───────────────────── Software Factory ───────────────────── */
  {
    slug: "software-factory",
    summary: "Agent làm phần lớn khối lượng, kỹ sư chịu trách nhiệm chất lượng. Từ yêu cầu, thiết kế, lập trình tới kiểm thử và triển khai, ngay trên repo của bạn.",
    sceneTitle: "Một tính năng đi từ yêu cầu tới môi trường thử",
    headline: "Nhà máy phần mềm AI: đội AI Agent làm phần mềm cho bạn",
    intro:
      "Software Factory là dịch vụ nhà máy phần mềm AI (AI software factory development service) của AISys, và cũng là nơi mọi sản phẩm của công ty phát triển phần mềm AI này được làm ra. Mỗi dự án có một đội AI Agent được tổ chức như một công ty phần mềm thật: CTO điều phối, BA viết yêu cầu, Designer làm giao diện, Backend và Frontend lập trình, QA kiểm thử, Reviewer soát code và bảo mật, DevOps triển khai. Agent làm việc trực tiếp trên repo GitHub của dự án, mỗi việc là một task có mã, có bình luận, có bằng chứng. Kỹ sư AISys đặt mục tiêu, duyệt quyết định quan trọng và chịu trách nhiệm cuối cùng về chất lượng.",
    cta: "Nói chuyện với kỹ sư",
    ctaNote: "Mô tả sản phẩm hoặc hệ thống bạn cần. Chúng tôi dựng đội agent, chạy thử một đợt việc đầu tiên để bạn thấy tốc độ và chất lượng trước khi cam kết.",
    includes: ["Đội AI Agent theo vai trò", "Phát triển phần mềm", "QA & review tự động", "Cloud & DevOps", "Tư vấn kiến trúc"],
    problems: [
      {
        title: "Muốn có sản phẩm nhanh nhưng không đủ người",
        answer: "Một đội agent đủ vai trò làm việc song song, liên tục: từ yêu cầu, thiết kế, lập trình đến kiểm thử và triển khai. Kỹ sư AISys giữ định hướng và nghiệm thu từng đợt việc.",
      },
      {
        title: "Giao hàng chậm, mỗi lần phát hành đều rủi ro",
        answer: "Mỗi thay đổi đi qua cùng một dây chuyền: Reviewer soát code và bảo mật, QA chạy test end-to-end trên môi trường thử, DevOps deploy và kiểm tra lại. Phát hành không còn là sự kiện.",
      },
      {
        title: "Không biết dự án thực sự đang đến đâu",
        answer: "Mọi việc là một task có mã, trạng thái, người phụ trách và lịch sử bình luận. Dashboard cho thấy agent nào đang làm gì, tỉ lệ thành công và chi phí theo thời gian thực.",
      },
      {
        title: "Lo AI viết code kém chất lượng hoặc khó bảo trì",
        answer: "Code của agent đi qua review, test tự động và kiểm thử giao diện có ảnh chụp đính kèm. Quy chuẩn thiết kế và kiến trúc được ghi thành tài liệu trong repo để mọi agent làm theo.",
      },
      {
        title: "Ứng dụng lõi quá cũ để sửa an toàn",
        answer: "Lập bản đồ hệ thống, tách phần chứa nghiệp vụ và hiện đại hoá từng phần để dịch vụ vẫn chạy trong khi được thay thế.",
      },
      {
        title: "Đã có đội phát triển, muốn tăng tốc bằng AI",
        answer: "Đội agent làm việc trên cùng repo và công cụ với đội bạn: nhận task, mở pull request, chờ người của bạn review. Bạn giữ quyền quyết định, agent gánh phần khối lượng.",
      },
    ],
    capabilities: [
      {
        title: "Đội agent theo sơ đồ tổ chức",
        description: "CTO, BA, Designer, Backend, Frontend, QA, Reviewer, DevOps và Content, mỗi vai trò dùng model phù hợp. Việc được giao từ trên xuống và báo cáo ngược lên như một đội thật.",
      },
      {
        title: "Task, bình luận & bàn giao",
        description: "Việc lớn được tách thành task con có mã. Agent bình luận tiến độ, chuyển việc cho nhau và hỏi người khi cần quyết định. Mọi thứ tìm lại được trong bộ nhớ chung của dự án.",
      },
      {
        title: "Làm việc trực tiếp trên GitHub",
        description: "Agent clone repo, làm trong môi trường riêng cho từng task, mở pull request và nhận review. Quyền truy cập theo từng dự án, thu hồi được bất cứ lúc nào.",
      },
      {
        title: "QA & review tự động",
        description: "Kiểm thử end-to-end bằng trình duyệt thật, soát giao diện có ảnh chụp, review code và bảo mật trước khi merge. Kết quả lưu thành artifact gắn với từng task.",
      },
      {
        title: "Routine & vận hành",
        description: "Việc định kỳ như kiểm tra máy chủ, dọn dẹp hay báo cáo được giao cho agent DevOps chạy theo lịch, có người chịu trách nhiệm cho từng routine.",
      },
      {
        title: "Ngân sách, duyệt & audit",
        description: "Ngân sách theo agent và theo dự án, hàng chờ duyệt cho quyết định quan trọng. Mọi hành động, lần chạy và chi phí đều được ghi lại và xuất được CSV.",
      },
      {
        title: "Kết nối công cụ của đội",
        description: "GitHub, Jira, Linear, Notion, Slack, Google Workspace, Cloudflare và nhiều công cụ khác qua plugin, kèm skill chuẩn hoá cách làm việc.",
      },
      {
        title: "Cloud & DevOps",
        description: "Migration, infrastructure as code, CI/CD, container và Kubernetes vừa sức đội sẽ vận hành.",
      },
      {
        title: "Tư vấn kiến trúc & lộ trình",
        description: "Đánh giá hệ thống hiện có, chọn kiến trúc và biến lộ trình công nghệ thành các đợt việc mà đội agent và đội bạn cùng thực hiện.",
      },
    ],
    value: [
      "Phần mềm chạy được sau mỗi đợt việc, không phải prototype",
      "Mỗi thay đổi đều qua review, test và có bằng chứng",
      "Tiến độ và chi phí minh bạch theo thời gian thực",
    ],
    approach: [
      { title: "Định nghĩa", description: "Thống nhất mục tiêu, phạm vi và tiêu chí nghiệm thu; BA agent chuyển thành yêu cầu và tài liệu thiết kế." },
      { title: "Dựng đội", description: "Cấu hình đội agent, kết nối repo và công cụ, đặt ngân sách và các điểm cần người duyệt." },
      { title: "Xây dựng", description: "Agent làm song song theo task; mỗi đợt việc đi qua review, QA và deploy lên môi trường thử để bạn xem." },
      { title: "Bàn giao", description: "Phát hành production, tài liệu, routine vận hành; đội bạn tiếp quản repo hoặc giữ đội agent làm tiếp." },
    ],
    tech: [
      { group: "Agent", items: ["Claude Code", "Claude Opus", "Claude Sonnet", "Đa vai trò", "Skills"] },
      { group: "Kiểm thử", items: ["Playwright", "E2E", "Code review", "Visual QA"] },
      { group: "Framework", items: ["React", "Next.js", "Node.js", ".NET", "Spring", "Laravel"] },
      { group: "Cloud & DevOps", items: ["GitHub", "Docker", "Kubernetes", "Cloudflare", "AWS", "Terraform"] },
      { group: "Công cụ", items: ["Jira", "Linear", "Notion", "Slack", "Google Workspace"] },
    ],
    faq: [
      {
        q: "Nhà máy phần mềm AI (AI software factory) là gì?",
        a: "Là cách làm phần mềm trong đó một đội AI Agent chia vai làm phần lớn khối lượng, còn con người đặt mục tiêu và nghiệm thu kết quả. Ở AISys, các agent như CTO, BA, Backend, Frontend, QA, Reviewer và DevOps làm việc trên repo GitHub của bạn, mỗi việc là một task có mã, có bình luận và bằng chứng, còn kỹ sư AISys duyệt quyết định quan trọng và nghiệm thu từng đợt.",
      },
      {
        q: "AI Agent thay thế được lập trình viên không?",
        a: "Không hoàn toàn, và chúng tôi không bán điều đó. Agent làm phần lớn khối lượng: viết code, test, review, deploy. Kỹ sư AISys đặt mục tiêu, quyết định kiến trúc, duyệt những thay đổi quan trọng và chịu trách nhiệm về chất lượng sản phẩm bàn giao.",
      },
      {
        q: "Code do agent viết thuộc về ai?",
        a: "Thuộc về bạn. Agent làm việc trên repo GitHub của dự án, mọi commit và pull request nằm trong repo đó. Khi bàn giao, bạn có toàn bộ mã nguồn, tài liệu và lịch sử thay đổi.",
      },
      {
        q: "Làm sao kiểm soát chất lượng code của AI?",
        a: "Mỗi thay đổi qua agent Reviewer (code và bảo mật), test tự động và QA end-to-end trên trình duyệt thật, có ảnh chụp làm bằng chứng. Quy chuẩn thiết kế và kiến trúc được viết thành tài liệu trong repo, và kỹ sư AISys nghiệm thu từng đợt việc.",
      },
      {
        q: "Chi phí tính thế nào?",
        a: "Báo giá theo phạm vi sau bước khảo sát. Chi phí model AI được theo dõi theo từng agent và dự án, có ngân sách giới hạn, nên không có khoản phát sinh bất ngờ.",
      },
      // TO CONFIRM: bài kinh nghiệm thực tế về codebase sẵn có — xem ghi chú ở services.en.ts.
      {
        q: "AI coding agent có làm được trên codebase sẵn có, có người review không?",
        a: "Có. Bước đầu, agent đọc repo và viết lại kiến trúc, quy ước thành tài liệu trong repo. Từ đó mỗi task đều bám theo quy ước sẵn có, và mọi thay đổi đi qua pull request để đội bạn review như bình thường.",
      },
    ],
  },

  /* ───────────────────── AI Security ───────────────────── */
  {
    slug: "ai-security",
    summary: "AI chạy công cụ, kỹ sư duyệt từng lệnh rủi ro. Mỗi lỗ hổng có bằng chứng thật và cách tái hiện, trong đúng phạm vi bạn cho phép.",
    sceneTitle: "Một đợt kiểm thử: chặn lệnh sai, duyệt lệnh rủi ro, ra bằng chứng",
    headline: "Dịch vụ pentest AI và red teaming LLM, có người giám sát từng bước",
    intro:
      "AISys cung cấp dịch vụ pentest AI (AI penetration testing services) và dịch vụ red teaming LLM cho chatbot, agent và hệ thống RAG (kiểm thử bảo mật AI agent trước khi chạy thật, kiểm thử theo OWASP Top 10 cho LLM với các rủi ro như Prompt Injection và rò rỉ dữ liệu), cùng kiểm thử bảo mật web, API và hạ tầng, tất cả trên nền tảng Hydra, bằng chính AI có người giám sát. Bạn mô tả mục tiêu và phạm vi được uỷ quyền, AI lập kế hoạch, chạy công cụ, xác minh lỗ hổng và lưu bằng chứng cho báo cáo. Kỹ sư AISys duyệt mọi lệnh có rủi ro trước khi chạy. Cùng đội ngũ đó cũng red-team chatbot và agent của bạn trước khi go-live.",
    // TO CONFIRM: từ khoá "EU AI Act security testing" cần xác nhận AISys có làm kiểm thử/đối chiếu theo EU AI Act không (phạm vi, báo cáo, ai chịu trách nhiệm pháp lý). Repo không có thông tin này nên trang chỉ nhắc "EU AI Act" ở FAQ nói rõ red teaming KHÔNG phải chứng nhận tuân thủ.
    cta: "Trao đổi phạm vi kiểm thử",
    ctaNote: "Cho chúng tôi biết hệ thống cần kiểm thử và phạm vi được uỷ quyền. Mọi đợt kiểm thử đều bắt đầu bằng văn bản cho phép và quy tắc rõ ràng.",
    includes: ["Nền tảng Hydra", "Pentest web & API", "Deep Assessment", "Quét định kỳ", "Red-teaming AI", "Báo cáo & tái kiểm thử"],
    problems: [
      {
        title: "Chưa biết hệ thống đang lộ những gì ra Internet",
        answer: "Thu thập thông tin và quét bề mặt tấn công: tên miền phụ, cổng, dịch vụ, endpoint. Mọi thứ được đưa vào kho tài sản để theo dõi và kiểm thử tiếp.",
      },
      {
        title: "Cần kiểm thử toàn diện một ứng dụng trước khi ra mắt",
        answer: "Deep Assessment chạy liên tục nhiều giờ: AI tách mục tiêu thành các hướng kiểm thử theo mức ưu tiên, kiểm tra từng tiêu chí nghiệm thu và kết thúc bằng báo cáo tổng hợp.",
      },
      {
        title: "Lo phân quyền: người dùng A xem được dữ liệu của B",
        answer: "Cấu hình nhiều tài khoản kiểm thử theo vai trò (admin, user A, user B) để AI so sánh quyền truy cập. Thông tin đăng nhập được mã hoá AES-256-GCM và không hiển thị lại.",
      },
      {
        title: "Báo cáo pentest chỉ là danh sách cảnh báo, thiếu bằng chứng",
        answer: "Mỗi lỗ hổng có bằng chứng gốc từ lần chạy công cụ, các bước tái hiện, mức độ ảnh hưởng và khuyến nghị khắc phục. Lỗ hổng cùng nguyên nhân được gộp thành một case.",
      },
      {
        title: "Đã sửa lỗi nhưng không chắc đã hết",
        answer: "Tái kiểm thử bằng một click: hệ thống mở lại đúng lỗ hổng đó, chạy lại và lưu ảnh chụp bằng chứng mới vào lịch sử để đối chiếu.",
      },
      {
        title: "Sắp đưa chatbot hoặc agent ra thực tế",
        answer: "Red-team có kiểm soát: thử Prompt Injection, jailbreak, rò rỉ dữ liệu qua RAG và lạm dụng công cụ, rồi dựng guardrail nhiều lớp trước go-live.",
      },
    ],
    capabilities: [
      {
        title: "Pentest web, API & hạ tầng",
        description: "Vai trò chuyên biệt cho từng loại mục tiêu: ứng dụng web, framework (Laravel, Spring, Django…), REST/GraphQL và JWT, cloud AWS/Azure/GCP, Docker và Kubernetes.",
      },
      {
        title: "Deep Assessment tự động",
        description: "AI lập kế hoạch, chạy song song tới 16 luồng, ghi lại sự kiện quan sát được và đối chiếu với ma trận tiêu chí nghiệm thu. Có thể gửi thêm chỉ dẫn hoặc thêm hướng kiểm thử khi đang chạy.",
      },
      {
        title: "Người duyệt trước mọi lệnh rủi ro",
        description: "Lớp Tool Guard chặn tuyệt đối các lệnh bị cấm, như xoá dữ liệu hay quét ngoài phạm vi. Lệnh còn lại qua bước duyệt của người hoặc agent kiểm duyệt; người duyệt được sửa tham số trước khi cho chạy.",
      },
      {
        title: "Kiểm soát tốc độ & tác động",
        description: "Ba mức cường độ (2, 5 hoặc 20 request/giây), proxy đầu ra riêng và giới hạn phạm vi rõ ràng, để kiểm thử không làm ảnh hưởng hệ thống đang chạy.",
      },
      {
        title: "Quản lý tài sản & bề mặt tấn công",
        description: "Kho tài sản chuẩn hoá: tên miền, IP, dịch vụ, cổng, endpoint. Có thể tra cứu dữ liệu Internet qua Shodan, FOFA, ZoomEye và quét bề mặt tấn công định kỳ.",
      },
      {
        title: "Quét hàng loạt theo lịch",
        description: "Chạy cùng một bài kiểm thử cho danh sách dài mục tiêu, theo lịch định kỳ. Mỗi lỗ hổng tìm thấy được gắn với đợt quét tương ứng.",
      },
      {
        title: "Quản lý lỗ hổng & báo cáo",
        description: "Lọc theo mức độ, trạng thái, máy chủ hoặc đợt quét; gộp theo nguyên nhân gốc; xuất báo cáo Word hoặc Markdown kèm sơ đồ nguồn gốc bằng chứng.",
      },
      {
        title: "Red-teaming ứng dụng AI",
        description: "Kiểm thử chatbot, agent và hệ thống RAG trước Prompt Injection, rò rỉ dữ liệu và hành động ngoài phạm vi; guardrail cho đầu vào, ngữ cảnh và đầu ra.",
      },
      {
        title: "Audit đầy đủ",
        description: "Mọi lần gọi công cụ lưu tham số, kết quả, thời gian và trạng thái. Lịch sử duyệt và từ chối được giữ lại, phân quyền theo dự án cho từng khách hàng.",
      },
    ],
    value: [
      "Lỗ hổng nào cũng có bằng chứng và cách tái hiện",
      "Không lệnh rủi ro nào chạy khi chưa có người duyệt",
      "Kiểm thử lặp lại được: theo lịch, tái kiểm thử sau khi sửa",
    ],
    approach: [
      { title: "Uỷ quyền & phạm vi", description: "Thống nhất văn bản cho phép, mục tiêu, phạm vi, tài khoản kiểm thử và những gì tuyệt đối không được làm." },
      { title: "Trinh sát", description: "Thu thập thông tin, lập kho tài sản và bản đồ bề mặt tấn công." },
      { title: "Kiểm thử & xác minh", description: "Deep Assessment kết hợp kỹ sư kiểm tra thủ công; mỗi lỗ hổng phải có bằng chứng thật." },
      { title: "Báo cáo & tái kiểm thử", description: "Bàn giao báo cáo theo mức độ ưu tiên, hỗ trợ khắc phục và tái kiểm thử để xác nhận đã sửa." },
    ],
    tech: [
      { group: "Kiểm thử", items: ["Web", "REST / GraphQL", "JWT", "OWASP", "CWE"] },
      { group: "Hạ tầng", items: ["AWS", "Azure", "GCP", "Docker", "Kubernetes"] },
      { group: "Trinh sát", items: ["Shodan", "FOFA", "ZoomEye", "ASM Scan"] },
      { group: "AI", items: ["Multi-agent", "MCP", "LLM red-teaming", "OWASP Top 10 for LLM"] },
      { group: "Kiểm soát", items: ["Tool Guard", "Human-in-the-loop", "RBAC", "AES-256-GCM", "Audit log"] },
    ],
    faq: [
      {
        q: "Red teaming LLM là gì?",
        a: "Red teaming LLM là một đợt tấn công có kiểm soát vào chatbot, agent hoặc hệ thống RAG của bạn trước khi người dùng chạm tới. AISys thử Prompt Injection, jailbreak, rò rỉ dữ liệu qua RAG và lạm dụng công cụ theo OWASP Top 10 cho LLM. Kỹ sư duyệt từng lệnh rủi ro, và mỗi lỗ hổng đều kèm bằng chứng cùng các bước tái hiện.",
      },
      {
        q: "Kiểm thử bằng AI có an toàn cho hệ thống đang chạy không?",
        a: "Có giới hạn rõ ràng. Lệnh bị cấm (xoá dữ liệu, quét ngoài phạm vi, DoS) bị chặn tự động trước khi chạy. Các lệnh còn lại phải được kỹ sư duyệt. Tốc độ request có thể đặt ở mức thấp, và chúng tôi ưu tiên môi trường staging với tài khoản kiểm thử riêng.",
      },
      {
        q: "AI có thay thế được pentester không?",
        a: "Không, và chúng tôi không làm vậy. AI giúp phủ rộng hơn và nhanh hơn: trinh sát, thử nhiều hướng song song, ghi chép bằng chứng. Kỹ sư AISys định hướng, duyệt lệnh, xác minh lỗ hổng và chịu trách nhiệm về báo cáo cuối cùng.",
      },
      {
        q: "Cần chuẩn bị gì trước khi kiểm thử?",
        a: "Văn bản uỷ quyền, danh sách mục tiêu và phạm vi, hai tài khoản kiểm thử nếu ứng dụng có đăng nhập (để kiểm tra phân quyền), và những thao tác không được phép. Môi trường staging là lựa chọn tốt nhất.",
      },
      {
        q: "Báo cáo bàn giao gồm những gì?",
        a: "Mỗi lỗ hổng có mức độ, mô tả, điều kiện khai thác, ảnh hưởng, bằng chứng gốc, các bước tái hiện và khuyến nghị khắc phục, xuất ra Word hoặc Markdown. Báo cáo chứa thông tin nhạy cảm nên chỉ gửi cho người có trách nhiệm.",
      },
      {
        q: "Ứng dụng AI có những rủi ro gì khác phần mềm thường?",
        a: "Ngoài rủi ro phần mềm thông thường, ứng dụng AI có thể bị điều khiển qua Prompt Injection, làm lộ dữ liệu từ kho tài liệu RAG, hoặc thực hiện hành động ngoài phạm vi khi được cấp quyền gọi công cụ. Cần kiểm thử riêng và guardrail cho từng lớp.",
      },
      {
        q: "Kiểm thử bảo mật AI agent thử tấn công những gì?",
        a: "Một số tấn công minh hoạ: tin nhắn hoặc tài liệu được truy xuất bảo agent bỏ qua chỉ dẫn (Prompt Injection); prompt đóng vai để dụ agent vượt quy tắc (jailbreak); câu hỏi tìm cách lôi dữ liệu của người khác ra khỏi kho tài liệu RAG; và yêu cầu ép agent dùng công cụ ngoài phạm vi. Mỗi trường hợp dẫn tới một guardrail ở đầu vào, ngữ cảnh hoặc đầu ra.",
      },
      // TO CONFIRM: checklist OWASP LLM Top 10 testing — xem ghi chú ở services.en.ts.
      {
        q: "AISys có kiểm thử theo OWASP LLM Top 10 không?",
        a: "Có. Red teaming LLM cho chatbot, agent và hệ thống RAG được thực hiện theo OWASP Top 10 cho LLM, với các rủi ro như Prompt Injection và rò rỉ dữ liệu. Trước khi kiểm thử, hai bên thống nhất phạm vi, gồm hệ thống, dữ liệu và công cụ nào được đưa vào.",
      },
      // TO CONFIRM: khoảng giá LLM red teaming và đơn vị tính.
      {
        q: "Chi phí red teaming LLM là bao nhiêu?",
        a: "Chúng tôi báo giá theo phạm vi, không có gói cố định. Để xác định phạm vi, cần biết chatbot, agent hay hệ thống RAG nào được kiểm thử, chúng chạm tới dữ liệu và công cụ gì, kiểm thử trên môi trường nào và những gì không được làm. Sau đó bạn nhận phạm vi, mốc bàn giao và chi phí cố định.",
      },
      // TO CONFIRM: đối chiếu kết quả red teaming với EU AI Act — xem ghi chú ở services.en.ts.
      {
        q: "Red teaming LLM có phải chứng nhận tuân thủ EU AI Act không?",
        a: "Không. Đây là kiểm thử bảo mật, cho thấy ứng dụng AI của bạn phản ứng thế nào khi bị tấn công. Đây không phải đánh giá sự phù hợp theo EU AI Act, không phải chứng nhận và không phải tư vấn pháp lý. Bạn có thể dùng kết quả làm đầu vào cho đánh giá của mình cùng bộ phận pháp chế.",
      },
    ],
  },

  /* ───────────────────── AI SEO ───────────────────── */
  {
    slug: "ai-seo",
    summary: "Agent tìm cơ hội, viết, đăng và theo dõi thứ hạng. Bạn chọn mức tự động hoá và duyệt những gì quan trọng.",
    sceneTitle: "Một bài viết đi từ cơ hội tới top 5 Google",
    headline: "Dịch vụ AI SEO agent: agent làm việc mỗi ngày, bạn chỉ cần duyệt",
    intro:
      "Dịch vụ AI SEO agent của AISys chạy trên SEO Autopilot, một AI SEO agent kết nối Google Search Console, GA4 và website của bạn. Agent tìm cơ hội từ dữ liệu thật, lập kế hoạch nội dung, viết bài qua Quality Gate, đăng lên WordPress hoặc CMS riêng theo quy trình duyệt và theo dõi thứ hạng hằng ngày. Bạn chọn mức tự động hoá: từ chỉ tư vấn tới tự vận hành toàn bộ, và luôn dừng hoặc hoàn tác được.",
    cta: "Trao đổi mục tiêu tăng trưởng",
    ctaNote: "Gửi website và nhóm khách hàng mục tiêu. Audit đầu tiên chạy trong 2–24 giờ, có chiến lược và kế hoạch 14 ngày.",
    includes: ["SEO Autopilot", "Cơ hội từ Search Console", "Kế hoạch & viết bài", "Quality Gate", "Bảo vệ thứ hạng", "Báo cáo tuần"],
    problems: [
      {
        title: "Có dữ liệu Search Console nhưng không biết làm gì tiếp",
        answer: "Agent đọc 16 tháng dữ liệu và chỉ ra cơ hội cụ thể: từ khoá sắp vào top, trang CTR thấp, nội dung đang giảm, các trang tranh từ khoá của nhau, truy vấn chưa có trang. Mỗi cơ hội kèm ước tính lượt click thêm mỗi tháng.",
      },
      {
        title: "Sản xuất nội dung tốn kém, khó đều đặn",
        answer: "Mỗi chu kỳ 7, 14 hoặc 30 ngày, agent lập kế hoạch nội dung, viết bài, tạo ảnh minh hoạ và đẩy bản nháp lên CMS. Bạn duyệt kế hoạch và bài trước khi đăng.",
      },
      {
        title: "Sợ nội dung AI kém chất lượng hoặc sai sự thật",
        answer: "Bài nào cũng qua Quality Gate: đúng ý định tìm kiếm, độ phủ chủ đề so với top 10, dễ đọc, E-E-A-T, kiểm chứng nguồn và kiểm tra trùng lặp. Bài không đạt ngưỡng sẽ bị giữ lại, không bao giờ được đăng.",
      },
      {
        title: "Thứ hạng tụt mà phát hiện muộn",
        answer: "Agent kiểm tra thứ hạng và lưu lượng mỗi ngày. Khi có dấu hiệu xấu, agent mở sự cố, chẩn đoán nguyên nhân và đề xuất cách khôi phục, có ghi rõ phương án nào hoàn tác được.",
      },
      {
        title: "Không muốn AI tự ý sửa website",
        answer: "Website mới bắt đầu ở mức Advisor, agent không ghi gì lên site. Mức tự động hoá chỉ được nâng khi đủ điều kiện, có người duyệt. Bấm Tạm dừng là agent ngưng mọi thay đổi trong vài giây.",
      },
      {
        title: "Không đo được SEO mang lại gì",
        answer: "Sáng thứ Hai nào cũng có báo cáo tuần: việc đã làm, kết quả, kế hoạch tuần tới và những gì cần bạn quyết định. Mọi quyết định của agent đều lưu trong nhật ký và có thể hoàn tác.",
      },
    ],
    capabilities: [
      {
        title: "Cơ hội SEO từ dữ liệu thật",
        description: "Xếp hạng cơ hội theo số click có thể tăng và độ khó. Lấy từ Search Console (28 ngày gần nhất) và nghiên cứu từ khoá, kèm bản đồ cụm chủ đề.",
      },
      {
        title: "Kế hoạch nội dung theo chu kỳ",
        description: "Bài mới, làm mới bài cũ và tối ưu on-page, xem theo Kanban, lịch hoặc bảng. Kế hoạch nằm trong giới hạn số bài mỗi ngày và mỗi tuần bạn đặt.",
      },
      {
        title: "Viết bài, viết lại & ảnh AI",
        description: "Viết theo từ khoá, ý định tìm kiếm và nguồn tham khảo thật, đúng giọng thương hiệu. Viết lại bài cũ có so sánh trước và sau. Ảnh minh hoạ kèm alt text, không chứa chữ, logo hay người thật.",
      },
      {
        title: "Quality Gate",
        description: "Chấm điểm theo ý định tìm kiếm, thực thể so với top 10, độ dễ đọc, cấu trúc và E-E-A-T; kiểm chứng sự thật và kiểm tra trùng lặp với site của bạn và trên Google.",
      },
      {
        title: "4 mức tự động hoá",
        description: "Advisor, Co-pilot, Autopilot giới hạn, Autopilot toàn phần. Chủ đề YMYL, gộp trang hay redirect 301 và xoá bài luôn cần người duyệt ở mọi mức.",
      },
      {
        title: "Đăng bài & theo dõi index",
        description: "Ghi bài, SEO title, meta description, JSON-LD và redirect 301 qua CMS. Sau khi đăng, agent gửi sitemap, ping IndexNow và kiểm tra index vào ngày 3, 7 và 14.",
      },
      {
        title: "Bảo vệ thứ hạng",
        description: "Phát hiện tụt hạng, rơi khỏi top 10, giảm click hoặc bị bỏ index. Tự ngắt khi lưu lượng giảm mạnh và dừng toàn bộ khi Google có Manual Action.",
      },
      {
        title: "Duyệt, tạm dừng & hoàn tác",
        description: "Một hàng chờ duyệt cho kế hoạch, bài viết, liên kết nội bộ và redirect. Nút dừng khẩn cấp, lịch sử phiên bản từng bài và nhật ký quyết định có nút hoàn tác.",
      },
      {
        title: "Cho doanh nghiệp & agency",
        description: "Quản lý nhiều website, phân quyền Owner / Editor / Viewer / Client, báo cáo tuần gửi email kèm PDF cho khách hàng.",
      },
    ],
    value: [
      "Nội dung đều đặn mà không cần thêm người",
      "Bài viết qua kiểm duyệt chất lượng trước khi đăng",
      "Tụt hạng được phát hiện và xử lý trong ngày",
    ],
    approach: [
      { title: "Kết nối", description: "Kết nối Search Console, GA4 và CMS; khai báo hồ sơ thương hiệu, đối thủ và tác giả thật. Mất khoảng 10 phút." },
      { title: "Audit", description: "Agent crawl toàn site, phân tích 16 tháng dữ liệu, rồi đưa ra chiến lược và kế hoạch 14 ngày đầu tiên." },
      { title: "Vận hành", description: "Agent lập kế hoạch, viết và đăng bài theo mức tự động hoá; đội AISys cùng bạn duyệt và tinh chỉnh." },
      { title: "Đo lường", description: "Báo cáo tuần, bảo vệ thứ hạng mỗi ngày; nâng mức tự động hoá khi chất lượng đã ổn định." },
    ],
    tech: [
      { group: "Dữ liệu", items: ["Google Search Console", "GA4", "Google Keyword Planner"] },
      { group: "CMS", items: ["WordPress", "WooCommerce", "Yoast SEO", "Rank Math", "CMS riêng qua REST API"] },
      { group: "Kỹ thuật", items: ["JSON-LD", "Sitemap", "IndexNow", "Redirect 301"] },
      { group: "Chất lượng", items: ["E-E-A-T", "Fact-check", "Kiểm tra trùng lặp", "YMYL"] },
    ],
    faq: [
      {
        q: "Agent có tự đăng bài lên website không?",
        a: "Tuỳ mức bạn chọn. Ở mức 1 agent chỉ tư vấn, mức 2 agent đẩy bản nháp và chờ bạn duyệt. Mức 3 cần ít nhất 10 bài đã đăng với tỉ lệ phải sửa nhiều không quá 10%. Mức 4 cần 30 bài và 30 ngày không có cảnh báo chất lượng. Chủ đề YMYL, gộp trang và xoá bài luôn cần người duyệt.",
      },
      // TO CONFIRM: hướng dẫn tích hợp WordPress từng bước — xem ghi chú ở services.en.ts.
      {
        q: "SEO agent làm việc với WordPress và quy trình duyệt thế nào?",
        a: "WordPress và WooCommerce kết nối được ngay qua plugin kết nối, plugin ghi bài viết, trường SEO, JSON-LD và redirect; Yoast SEO và Rank Math nằm trong số công cụ được hỗ trợ. Kế hoạch, bài viết, liên kết nội bộ và redirect vào chung một hàng chờ duyệt. Ở mức Advisor agent không ghi gì lên site, ở mức Co-pilot agent đẩy bản nháp và chờ bạn duyệt.",
      },
      {
        q: "Website của tôi không dùng WordPress thì sao?",
        a: "WordPress và WooCommerce kết nối được ngay. Với CMS tự xây (Node.js, Next.js, Java…), đội kỹ thuật thêm một API nhỏ theo chuẩn REST của SEO Autopilot, mọi request đều được ký HMAC. AISys có thể làm phần này cho bạn qua Software Factory.",
      },
      {
        q: "Nếu bài đăng làm tụt thứ hạng thì sao?",
        a: "Agent theo dõi hằng ngày, mở sự cố khi có dấu hiệu tụt hạng và đề xuất cách khôi phục, như hoàn tác thay đổi gần nhất. Nếu lưu lượng giảm 30% trong 7 ngày, agent tự dừng và giới hạn ở mức có người duyệt.",
      },
      {
        q: "Agent có sửa giá hay tồn kho WooCommerce không?",
        a: "Không. Plugin kết nối chỉ ghi bài viết, trường SEO, JSON-LD và redirect; không bao giờ đổi giá, tồn kho, biến thể hay trạng thái sản phẩm. Bài bạn tự sửa trên CMS cũng không bị ghi đè.",
      },
      {
        q: "Còn hiện diện trên công cụ tìm kiếm AI (GEO) thì sao?",
        a: "Quality Gate đã chấm độ phủ thực thể, cấu trúc và E-E-A-T, đều là yếu tố giúp nội dung được AI trích dẫn. Tính năng theo dõi mức hiện diện trên tìm kiếm AI (AI Market Radar) đang được phát triển; trong lúc đó AISys tư vấn GEO như một phần của dịch vụ.",
      },
    ],
  },
];


/* ───────────── Bắt đầu từ vấn đề ───────────── */
export const problemSolutions: { title: string; description: string; pillars: ProductSlug[] }[] = [
  {
    title: "Nhân viên mất nhiều giờ cho việc lặp lại",
    description: "Giao cho agent phần nhập liệu, tổng hợp, soạn thảo; người chỉ duyệt kết quả.",
    pillars: ["ai-agents"],
  },
  {
    title: "Chứng từ, email, tài liệu chất đống",
    description: "Agent đọc chứng từ, đối chiếu và ghi vào hệ thống, có trích dẫn nguồn.",
    pillars: ["ai-agents"],
  },
  {
    title: "Cần ra sản phẩm nhanh mà thiếu người",
    description: "Một đội agent đủ vai trò làm việc trên repo của bạn, kỹ sư AISys nghiệm thu.",
    pillars: ["software-factory"],
  },
  {
    title: "Hệ thống cũ khó sửa, phát hành rủi ro",
    description: "Hiện đại hoá từng phần, mỗi thay đổi qua review, test và deploy thử.",
    pillars: ["software-factory"],
  },
  {
    title: "Chưa biết hệ thống có lỗ hổng gì",
    description: "Kiểm thử bằng AI trong phạm vi được uỷ quyền, mỗi lỗ hổng có bằng chứng.",
    pillars: ["ai-security"],
  },
  {
    title: "Sắp đưa chatbot hoặc agent ra dùng thật",
    description: "Red-team Prompt Injection, rò rỉ dữ liệu và lạm dụng công cụ trước go-live.",
    pillars: ["ai-security", "ai-agents"],
  },
  {
    title: "Website có traffic nhưng không tăng",
    description: "Agent tìm cơ hội từ Search Console, viết bài qua Quality Gate và theo dõi thứ hạng.",
    pillars: ["ai-seo"],
  },
  {
    title: "Website tự xây, muốn làm SEO tự động",
    description: "Thêm API kết nối cho CMS riêng, rồi để SEO Agent vận hành nội dung.",
    pillars: ["software-factory", "ai-seo"],
  },
];
