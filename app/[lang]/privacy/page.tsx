import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";
import { alternatesFor } from "@/lib/i18n";
import { getLang } from "@/lib/i18n/server";
import { crumbNames } from "@/lib/jsonld";
import { pageMeta } from "@/lib/seo";
import { routes, siteConfig } from "@/lib/site";

const UPDATED = "28/12/2026";

const T = {
  en: {
    title: "Privacy policy",
    updated: "Updated",
    description:
      "This page describes exactly what aisys.vn does with your data — no more, no less. If anything is unclear, write to us at the address at the bottom of the page.",
  },
  vi: {
    title: "Chính sách bảo mật",
    updated: "Cập nhật",
    description:
      "Trang này mô tả đúng những gì website aisys.vn làm với dữ liệu của bạn, không nhiều hơn, không ít hơn. Chỗ nào chưa rõ, bạn viết cho chúng tôi theo địa chỉ ở cuối trang.",
  },
};

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getLang();
  return { title: { absolute: pageMeta.privacy.title[lang] }, description: pageMeta.privacy.description[lang], alternates: alternatesFor(lang, routes.privacy) };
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
          <strong>Chat.</strong> The chat button opens a chat window served by <strong>ringo.dxvn.tech</strong>. The window is loaded
          from that service on every page, so your browser connects to it even if you never open the chat. If you write in it, your
          messages are sent to that service so we can reply.
        </p>
        <p>
          <strong>Browser storage.</strong> The site keeps one value in your browser: your analytics choice (
          <code className="font-mono text-sm">aisys-consent</code>). It never leaves your device.
        </p>
        <p>
          <strong>Analytics.</strong> We use Google Analytics 4 to see which pages people read, in aggregate. If you are in
          Vietnam, the EU/EEA, the UK or Switzerland, it stays off until you press &ldquo;Allow&rdquo; on the banner: until then the
          Google Analytics script is not loaded at all, no analytics cookie is set and nothing is sent to Google. Elsewhere it is on
          by default and no banner is shown. When it is on, Google sets cookies (<code className="font-mono text-sm">_ga</code>) to count visits. To know which
          case applies, our server reads your country from your IP address and keeps only the two-letter country code in a cookie (
          <code className="font-mono text-sm">aisys-geo</code>); your IP address is not stored. Advertising signals are always off;
          the site runs no ads. Wherever you are, you can turn analytics on or off any time with &ldquo;Cookie settings&rdquo; in the
          footer. Fonts are served from our own server, so your browser makes no requests to
          Google Fonts.
        </p>
      </Section>

      <Section title="2. Why we need it">
        <p>Form data is used only to answer your request. Nothing else, and never passed to a third party.</p>
        <p>Analytics data, when analytics is on, is used only to see which pages are useful and improve the site.</p>
        <p>Chat messages are used only to answer you.</p>
      </Section>

      <Section title="3. Who else sees it">
        <p>Four parties, each only as far as it needs to:</p>
        <ul>
          <li>
            <strong>Vercel</strong>: where the site runs; it handles the request when you submit the form.
          </li>
          <li>
            <strong>Resend</strong>: the email service; it receives the form contents to deliver them to our mailbox.
          </li>
          <li>
            <strong>Google</strong>: Google Analytics, only when analytics is on; it receives page views and device information.
          </li>
          <li>
            <strong>ringo.dxvn.tech</strong>: the chat service; it loads the chat window and receives the messages you send in it.
          </li>
        </ul>
        <p>Vercel, Resend and Google may process data outside Vietnam. We don&apos;t sell, trade or share your data with anyone else.</p>
      </Section>

      <Section title="4. How long we keep it">
        <p>Contact emails stay in our mailbox until you ask us to delete them. Analytics data is kept by Google for 14 months.</p>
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
          aisys.vn is operated by {siteConfig.name}, a brand of {siteConfig.legalName} ({siteConfig.address.display.en}), which is responsible for the personal data
          described on this page.
        </p>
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
            <strong>Chat.</strong> Nút chat mở cửa sổ chat do <strong>ringo.dxvn.tech</strong> cung cấp. Cửa sổ này được tải từ dịch vụ
            đó trên mọi trang, nên trình duyệt của bạn kết nối tới dịch vụ kể cả khi bạn không mở chat. Nếu bạn nhắn tin, nội dung tin
            nhắn được gửi tới dịch vụ đó để chúng tôi trả lời.
          </p>
          <p>
            <strong>Lưu trữ trong trình duyệt.</strong> Trang lưu một giá trị trong trình duyệt của bạn: lựa chọn về analytics (
            <code className="font-mono text-sm">aisys-consent</code>). Giá trị này không rời khỏi máy bạn.
          </p>
          <p>
            <strong>Analytics.</strong> Chúng tôi dùng Google Analytics 4 để biết tổng quan trang nào được đọc. Nếu bạn ở Việt Nam,
            EU/EEA, Anh hoặc Thuỵ Sĩ, công cụ này tắt cho tới khi bạn bấm &ldquo;Cho phép&rdquo; trên banner: trước đó mã Google
            Analytics không được tải, không cookie analytics nào được đặt và không có dữ liệu nào gửi tới Google. Ở nơi khác, analytics bật sẵn và không hiện
            banner. Khi bật, Google đặt cookie (<code className="font-mono text-sm">_ga</code>) để đếm lượt truy cập. Để biết bạn
            thuộc trường hợp nào, máy chủ của chúng tôi đọc quốc gia từ địa chỉ IP và chỉ giữ mã quốc gia hai chữ cái trong một
            cookie (<code className="font-mono text-sm">aisys-geo</code>); địa chỉ IP không được lưu. Tín hiệu quảng cáo luôn tắt,
            website không chạy quảng cáo. Dù ở đâu, bạn cũng có thể bật hoặc tắt analytics bất cứ lúc nào qua &ldquo;Cài đặt
            cookie&rdquo; ở chân trang. Phông chữ được phục vụ từ máy
            chủ của chúng tôi, nên trình duyệt không gửi yêu cầu tới Google Fonts.
          </p>
        </Section>

        <Section title="2. Vì sao chúng tôi cần">
          <p>Dữ liệu từ biểu mẫu chỉ dùng để trả lời yêu cầu của bạn. Không dùng vào việc gì khác, không gửi cho bên thứ ba.</p>
          <p>Dữ liệu analytics, khi analytics được bật, chỉ dùng để biết trang nào hữu ích và cải thiện website.</p>
          <p>Tin nhắn chat chỉ dùng để trả lời bạn.</p>
        </Section>

        <Section title="3. Ai khác nhìn thấy">
          <p>Bốn bên, mỗi bên chỉ trong phạm vi cần thiết:</p>
          <ul>
            <li>
              <strong>Vercel</strong>: nơi website chạy, xử lý yêu cầu khi bạn gửi biểu mẫu.
            </li>
            <li>
              <strong>Resend</strong>: dịch vụ email, nhận nội dung biểu mẫu để chuyển tới hộp thư của chúng tôi.
            </li>
            <li>
              <strong>Google</strong>: Google Analytics, chỉ khi analytics được bật; nhận lượt xem trang và thông tin thiết bị.
            </li>
            <li>
              <strong>ringo.dxvn.tech</strong>: dịch vụ chat; tải cửa sổ chat và nhận tin nhắn bạn gửi trong đó.
            </li>
          </ul>
          <p>Vercel, Resend và Google có thể xử lý dữ liệu ngoài Việt Nam. Chúng tôi không bán, trao đổi hay chia sẻ dữ liệu của bạn với ai khác.</p>
        </Section>

        <Section title="4. Lưu trong bao lâu">
          <p>Email liên hệ được giữ trong hộp thư của chúng tôi cho tới khi bạn yêu cầu xoá. Dữ liệu analytics được Google lưu 14 tháng.</p>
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
            Website aisys.vn do {siteConfig.name}, thương hiệu của {siteConfig.legalName} ({siteConfig.address.display.vi}), vận hành và chịu trách nhiệm về dữ liệu cá nhân
            nêu trong trang này.
          </p>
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
    <PageShell eyebrow={`${t.updated}: ${UPDATED}`} title={t.title} description={t.description} crumbs={[{ name: crumbNames.privacy[lang], path: routes.privacy }]}>
      {lang === "vi" ? <BodyVi /> : <BodyEn />}
    </PageShell>
  );
}
