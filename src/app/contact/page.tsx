import type { Metadata } from "next";
import { ContactLinks } from "@/components/contact-links";
import { Container } from "@/components/container";
import { PageIntro } from "@/components/page-intro";
import { createPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = createPageMetadata({
  title: "联系",
  description: "联系黄柏霖，交流测试开发与产品经理全职机会，预计 2027 年毕业。",
  pathname: "/contact",
});

export default function ContactPage() {
  return (
    <Container className="page-shell contact-page">
      <PageIntro
        title="联系我"
        englishTitle="Contact"
        description="预计 2027 年毕业，正在寻找测试开发与产品经理全职机会。欢迎通过邮件联系，交流岗位要求与项目细节。"
      />
      <ContactLinks />
    </Container>
  );
}
