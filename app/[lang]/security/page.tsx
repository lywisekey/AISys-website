import type { Metadata } from "next";
import Link from "next/link";
import { PageShell } from "@/components/PageShell";
import { alternatesFor, localizePath, type Locale } from "@/lib/i18n";
import { getLang } from "@/lib/i18n/server";
import { crumbNames } from "@/lib/jsonld";
import { pageMeta } from "@/lib/seo";
import { routes, siteConfig } from "@/lib/site";

/**
 * Security & data protection (audit F10): gom các kiểm soát ĐÃ mô tả ở các trang giải pháp, không thêm cam kết mới.
 * TO CONFIRM (chủ site + luật sư): nơi lưu dữ liệu mặc định khi chạy cloud, danh sách bên xử lý phụ (nhà cung cấp model, hosting),
 * có ký DPA/SCC với khách EU không, thời gian lưu log mặc định, chứng chỉ (ISO 27001, SOC 2...) nếu có.
 * Khi có thông tin thật thì thêm mục tương ứng; hiện trang chỉ mời khách hỏi, không khẳng định những điều này.
 */
const UPDATED = "28/12/2026";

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

const T = {
  en: {
    title: "Security & data protection",
    updated: "Updated",
    description:
      "How AISys handles your data, code and credentials across our four solutions, and what to ask us for your own security or GDPR review.",
  },
  vi: {
    title: "Bảo mật & bảo vệ dữ liệu",
    updated: "Cập nhật",
    description:
      "Cách AISys xử lý dữ liệu, mã nguồn và thông tin đăng nhập của bạn trong bốn giải pháp, và những gì bạn có thể hỏi chúng tôi khi tự đánh giá bảo mật hoặc GDPR.",
  },
};

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getLang();
  return { title: { absolute: pageMeta.security.title[lang] }, description: pageMeta.security.description[lang], alternates: alternatesFor(lang, routes.security) };
}

function BodyEn({ href }: { href: (p: string) => string }) {
  const a = "text-fg underline underline-offset-4";
  return (
    <div className="max-w-3xl">
      <Section title="1. Where your systems run">
        <p>
          We deploy on-prem, inside your own infrastructure, when your data must not leave it. Otherwise, hosting and AI model providers
          are part of the proposed architecture you review in Discovery, before the project starts.
        </p>
        <p>
          An NDA is signed before detailed discussions, so you can describe real systems and data from the first technical call.
        </p>
      </Section>
      <Section title="2. Access and approvals">
        <ul>
          <li>Software Factory agents get repo access per project, and you can revoke it at any time.</li>
          <li>Role- and department-based access, with mandatory two-factor authentication on the Nexa agent platform.</li>
          <li>A human approves high-risk steps: agent actions with outside effects, and risky commands during AI-driven pentests.</li>
          <li>Every agent run is logged: who asked, which model ran, what it cost and what came out.</li>
        </ul>
      </Section>
      <Section title="3. Credentials and secrets">
        <p>
          API keys for agent integrations are stored encrypted in the Nexa Vault and never shown again. Test accounts used in AI
          Security engagements are encrypted with AES-256-GCM and are never shown again either.
        </p>
      </Section>
      <Section title="4. Your code">
        <p>
          In Software Factory projects, agents work in your GitHub repo, each task in an isolated environment. Every commit and pull
          request lives in your repo, and at handover you have all the source code, documentation and change history.
        </p>
      </Section>
      <Section title="5. Data retention">
        <p>
          The Nexa agent platform supports data retention policies. For this website itself
          (contact form and analytics), see the <Link href={href(routes.privacy)} className={a}>privacy policy</Link>.
        </p>
      </Section>
      <Section title="6. GDPR and EU AI Act reviews">
        <p>
          The controls above are technical controls you can point to in your own assessment. They are not a GDPR or EU AI Act
          certification, and this page is not legal advice: your legal team decides what applies to your use case.
        </p>
        <p>
          If your review needs a data processing agreement, the data locations or the list of subprocessors for a specific project,
          ask us through the <Link href={href(routes.contact)} className={a}>contact form</Link> or at{" "}
          <a href={`mailto:${siteConfig.contactEmail}`} className={a}>{siteConfig.contactEmail}</a>.
        </p>
      </Section>
      <Section title="7. Reporting a vulnerability">
        <p>
          Found a security issue on aisys.vn? Write to <a href={`mailto:${siteConfig.contactEmail}`} className={a}>{siteConfig.contactEmail}</a>.
          Our contact details are also published in <a href="/.well-known/security.txt" className={a}>security.txt</a>.
        </p>
      </Section>
    </div>
  );
}

function BodyVi({ href }: { href: (p: string) => string }) {
  const a = "text-fg underline underline-offset-4";
  return (
    <div className="max-w-3xl">
      <Section title="1. Hệ thống chạy ở đâu">
        <p>
          Khi dữ liệu không được rời khỏi hạ tầng của bạn, chúng tôi triển khai on-prem ngay trong hạ tầng đó. Còn lại, nơi chạy và
          nhà cung cấp model AI nằm trong kiến trúc đề xuất mà bạn duyệt ở bước Khảo sát, trước khi dự án bắt đầu.
        </p>
        <p>Chúng tôi ký NDA trước khi trao đổi chi tiết, nên ngay buổi kỹ thuật đầu tiên bạn có thể nói về hệ thống và dữ liệu thật.</p>
      </Section>
      <Section title="2. Quyền truy cập và bước duyệt">
        <ul>
          <li>Agent của Software Factory được cấp quyền vào repo theo từng dự án, bạn thu hồi được bất cứ lúc nào.</li>
          <li>Phân quyền theo vai trò và phòng ban, bắt buộc xác thực hai lớp trên nền tảng agent Nexa.</li>
          <li>Con người duyệt các bước rủi ro cao: hành động của agent có tác động ra bên ngoài, và lệnh rủi ro khi pentest bằng AI.</li>
          <li>Mỗi lần agent chạy đều được ghi lại: ai yêu cầu, model nào chạy, tốn bao nhiêu và kết quả ra sao.</li>
        </ul>
      </Section>
      <Section title="3. Thông tin đăng nhập và khoá bí mật">
        <p>
          API key của các tích hợp agent được mã hoá trong Vault của Nexa và không hiển thị lại. Tài khoản kiểm thử dùng trong dự án
          AI Security được mã hoá bằng AES-256-GCM và cũng không hiển thị lại.
        </p>
      </Section>
      <Section title="4. Mã nguồn của bạn">
        <p>
          Trong dự án Software Factory, agent làm việc trên repo GitHub của bạn, mỗi việc trong một môi trường riêng biệt. Mọi commit
          và pull request đều nằm trong repo của bạn; khi bàn giao, bạn có toàn bộ mã nguồn, tài liệu và lịch sử thay đổi.
        </p>
      </Section>
      <Section title="5. Thời gian lưu dữ liệu">
        <p>
          Nền tảng agent Nexa hỗ trợ chính sách lưu trữ dữ liệu. Với chính website này (biểu mẫu
          liên hệ và analytics), xem <Link href={href(routes.privacy)} className={a}>chính sách bảo mật</Link>.
        </p>
      </Section>
      <Section title="6. Khi bạn đánh giá GDPR hoặc EU AI Act">
        <p>
          Các kiểm soát trên là kiểm soát kỹ thuật bạn có thể dẫn ra trong đánh giá của mình. Đó không phải chứng nhận tuân thủ GDPR
          hay EU AI Act, và trang này không phải tư vấn pháp lý: bộ phận pháp chế của bạn quyết định điều gì áp dụng cho trường hợp
          của bạn.
        </p>
        <p>
          Nếu cần thoả thuận xử lý dữ liệu (DPA), nơi lưu dữ liệu hoặc danh sách bên xử lý phụ cho một dự án cụ thể, hãy hỏi qua{" "}
          <Link href={href(routes.contact)} className={a}>biểu mẫu liên hệ</Link> hoặc{" "}
          <a href={`mailto:${siteConfig.contactEmail}`} className={a}>{siteConfig.contactEmail}</a>.
        </p>
      </Section>
      <Section title="7. Báo lỗ hổng bảo mật">
        <p>
          Phát hiện lỗ hổng trên aisys.vn? Viết cho <a href={`mailto:${siteConfig.contactEmail}`} className={a}>{siteConfig.contactEmail}</a>.
          Thông tin liên hệ cũng có trong <a href="/.well-known/security.txt" className={a}>security.txt</a>.
        </p>
      </Section>
    </div>
  );
}

export default async function SecurityPage() {
  const lang = await getLang();
  const t = T[lang];
  const href = (p: string) => localizePath(lang as Locale, p);
  return (
    <PageShell eyebrow={`${t.updated}: ${UPDATED}`} title={t.title} description={t.description} crumbs={[{ name: crumbNames.security[lang], path: routes.security }]}>
      {lang === "vi" ? <BodyVi href={href} /> : <BodyEn href={href} />}
    </PageShell>
  );
}
