import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Chính sách bảo mật",
  description: "Website aisys.vn thu thập gì, dùng vào việc gì, ai khác nhìn thấy và bạn có quyền gì với dữ liệu của mình.",
};

const UPDATED = "26/12/2026";

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="border-t border-line py-8">
      <h2 className="text-lg font-semibold text-fg">{title}</h2>
      <div className="mt-3 space-y-3 text-[15px] leading-relaxed text-muted [&_strong]:font-medium [&_strong]:text-fg [&_ul]:list-disc [&_ul]:space-y-1.5 [&_ul]:pl-5">
        {children}
      </div>
    </section>
  );
}

export default function PrivacyPage() {
  return (
    <PageShell
      eyebrow={`Cập nhật: ${UPDATED}`}
      title="Chính sách bảo mật"
      description="Trang này mô tả đúng những gì website aisys.vn làm với dữ liệu của bạn, không nhiều hơn, không ít hơn. Chỗ nào chưa rõ, bạn viết cho chúng tôi theo địa chỉ ở cuối trang."
    >
      <div className="max-w-3xl">
        <Section title="1. Chúng tôi thu thập gì">
          <p>
            <strong>Biểu mẫu liên hệ.</strong> Khi bạn điền biểu mẫu, chúng tôi nhận họ tên, tên công ty, email và phần mô tả nhu cầu.
            Nội dung được gửi tới một endpoint trên hạ tầng của chúng tôi, chuyển thành email và chuyển tiếp về hộp thư của chúng
            tôi. Chúng tôi không lưu vào cơ sở dữ liệu nào: dữ liệu chỉ tồn tại dưới dạng email trong hộp thư, và bạn yêu cầu là
            chúng tôi xoá.
          </p>
          <p>
            <strong>Lưu trữ trong trình duyệt.</strong> Trang chỉ lưu một giá trị trong bộ nhớ trình duyệt của bạn: giao diện sáng hay
            tối (<code className="font-mono text-sm">aisys-theme</code>). Giá trị này không rời khỏi máy bạn và chúng tôi không đọc được.
          </p>
          <p>
            <strong>Không có công cụ theo dõi.</strong> Website hiện không dùng Google Analytics, cookie quảng cáo hay công cụ theo dõi
            nào khác. Phông chữ được phục vụ trực tiếp từ máy chủ của chúng tôi, nên trình duyệt của bạn không gửi yêu cầu tới Google
            Fonts. Nếu sau này có thêm công cụ đo lường, chúng tôi sẽ hỏi ý bạn trước và cập nhật trang này.
          </p>
        </Section>

        <Section title="2. Vì sao chúng tôi cần">
          <p>Dữ liệu từ biểu mẫu chỉ dùng để trả lời yêu cầu của bạn. Không dùng vào việc gì khác, không gửi cho bên thứ ba.</p>
        </Section>

        <Section title="3. Ai khác nhìn thấy">
          <p>Hai bên, mỗi bên chỉ trong phạm vi cần thiết:</p>
          <ul>
            <li>
              <strong>Vercel</strong>: nơi website chạy, xử lý yêu cầu khi bạn gửi biểu mẫu.
            </li>
            <li>
              <strong>Resend</strong>: dịch vụ email, nhận nội dung biểu mẫu để chuyển tới hộp thư của chúng tôi.
            </li>
          </ul>
          <p>Cả hai có thể xử lý dữ liệu ngoài Việt Nam. Chúng tôi không bán, trao đổi hay chia sẻ dữ liệu của bạn với ai khác.</p>
        </Section>

        <Section title="4. Lưu trong bao lâu">
          <p>Email liên hệ được giữ trong hộp thư của chúng tôi cho tới khi bạn yêu cầu xoá.</p>
        </Section>

        <Section title="5. Quyền của bạn">
          <p>Theo Luật Bảo vệ dữ liệu cá nhân số 91/2025/QH15, bạn có quyền:</p>
          <ul>
            <li>Được biết chúng tôi xử lý dữ liệu nào của bạn.</li>
            <li>Đồng ý hoặc từ chối, và rút lại sự đồng ý bất cứ lúc nào.</li>
            <li>Truy cập dữ liệu của bạn mà chúng tôi đang giữ.</li>
            <li>Chỉnh sửa dữ liệu sai hoặc chưa đầy đủ.</li>
            <li>Yêu cầu xoá dữ liệu của bạn.</li>
            <li>Hạn chế hoặc phản đối việc xử lý.</li>
            <li>Khiếu nại tới cơ quan nhà nước có thẩm quyền.</li>
          </ul>
        </Section>

        <Section title="6. Liên hệ">
          <p>
            Mọi yêu cầu liên quan tới dữ liệu cá nhân, gửi tới{" "}
            <a href={`mailto:${siteConfig.contactEmail}`} className="text-fg underline underline-offset-4">
              {siteConfig.contactEmail}
            </a>
            . Chúng tôi trả lời trong vòng 24 giờ làm việc.
          </p>
        </Section>

        <Section title="7. Thay đổi">
          <p>Nếu chính sách này thay đổi, chúng tôi cập nhật ngày ở đầu trang.</p>
        </Section>
      </div>
    </PageShell>
  );
}
