import { Container } from "@/components/container";
import { createPageMetadata } from "@/lib/metadata";
import { FarmDemo } from "./farm-demo";

export const metadata = createPageMetadata({
  title: "云寻智慧农业工作台 · 交互演示",
  description: "用两亩番茄地的示例数据，体验农事待办、采收记账与每茬收支核算。",
  pathname: "/demo/yunxun",
});

export default function YunxunDemoPage() {
  return (
    <Container>
      <FarmDemo />
    </Container>
  );
}
