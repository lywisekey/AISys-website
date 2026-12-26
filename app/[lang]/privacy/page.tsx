import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";
import { alternatesFor } from "@/lib/i18n";
import { getLang } from "@/lib/i18n/server";
import { routes, siteConfig } from "@/lib/site";

const UPDATED = "26/12/2026";

const T = {
  en: {
    title: "Privacy policy",
    metaDesc: "What aisys.vn collects, what it's used for, who else sees it, and what rights you have over your data.",
    updated: "Updated",
    description:
      "This page describes exactly what aisys.vn does with your data — no more, no less. If anything is unclear, write to us at the address at the bottom of the page.",
  },
  vi: {
    title: "Chính sách bảo mật",
    metaDesc: "Website aisys.vn thu thập gì, dùng vào việc gì, ai khác nhìn thấy và bạn có quyền gì với dữ liệu của mình.",
    updated: "Cập nhật",
    description:
      "Trang này mô tả đúng những gì website aisys.vn làm với dữ liệu của bạn, không nhiều hơn, không ít hơn. Chỗ nào chưa rõ, bạn viết cho chúng tôi theo địa chỉ ở cuối trang.",
  },
};

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getLang();
  return { title: T[lang].title, description: T[lang].metaDesc, alternates: alternatesFor(lang, routes.privacy) };
}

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

const Mail = () => (
  <a href={`mailto:${siteConfig.contactEmail}`} className="text-fg underline underline-offset-4">
    {siteConfig.contactEmail}
  </a>
);

function BodyEn() {
  return (
    <div className="max-w-3xl">
      <Section title="1. What we collect">
        <p>
          <strong>The contact form.</strong> When you fill in the form we receive your name, company, email and the description of
          what you need. It is sent to an endpoint on our own infrastructure, turned into an email and forwarded to our mailbox. We
          don&apos;t store it in any database: it exists only as an email in that mailbox, and we delete it when you ask.
        </p>
        <p>
          <strong>Browser storage.</strong> The site keeps one value in your browser: light or dark theme (
          <code className="font-mono text-sm">aisys-theme</code>). It never leaves your device and we can&apos;t read it.
        </p>
        <p>
          <strong>No tracking.</strong> The site currently uses no Google Analytics, advertising cookies or other tracking tools.
          Fonts are served from our own server, so your browser makes no requests to Google Fonts. If we ever add a measurement
          tool, we&apos;ll ask you first and update this page.
        </p>
      </Section>

      <Section title="2. Why we need it">
        <p>Form data is used only to answer your request. Nothing else, and never passed to a third party.</p>
      </Section>

      <Section title="3. Who else sees it">
        <p>Two parties, each only as far as it needs to:</p>
        <ul>
          <li>
            <strong>Vercel</strong>: where the site runs; it handles the request when you submit the form.
          </li>
          <li>
            <strong>Resend</strong>: the email service; it receives the form contents to deliver them to our mailbox.
          </li>
        </ul>
        <p>Both may process data outside Vietnam. We don&apos;t sell, trade or share your data with anyone else.</p>
      </Section>

      <Section title="4. How long we keep it">
        <p>Contact emails stay in our mailbox until you ask us to delete them.</p>
      </Section>

      <Section title="5. Your rights">
        <p>Under Vietnam&apos;s Personal Data Protection Law No. 91/2025/QH15, you have the right to:</p>
        <ul>
          <li>Know what data of yours we process.</li>
          <li>Give or refuse consent, and withdraw it at any time.</li>
          <li>Access the data of yours that we hold.</li>
          <li>Correct data that is wrong or incomplete.</li>
          <li>Ask us to delete your data.</li>
          <li>Restrict or object to processing.</li>
          <li>Complain to the competent state authority.</li>
        </ul>
      </Section>

      <Section title="6. Contact">
        <p>
          For any request about your personal data, write to <Mail />. We reply within 24 business hours.
        </p>
      </Section>

      <Section title="7. Changes">
        <p>If this policy changes, we update the date at the top of the page.</p>
      </Section>
    </div>
  );
}

function BodyVi() {
  return (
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
  );
}

export default async function PrivacyPage() {
  const lang = await getLang();
  const t = T[lang];
  return (
    <PageShell eyebrow={`${t.updated}: ${UPDATED}`} title={t.title} description={t.description}>
      {lang === "vi" ? <BodyVi /> : <BodyEn />}
    </PageShell>
  );
}
