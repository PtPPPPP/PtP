import Link from "next/link";
import { Container } from "@/components/container";
import { navigation } from "@/data/navigation";
import { profile } from "@/data/profile";

export function Footer() {
  return (
    <footer className="site-footer">
      <Container>
        <div className="site-footer__bottom">
          <p>
            © {new Date().getFullYear()} {profile.name}
          </p>
          <nav aria-label="页脚导航">
            {navigation.map((item) => (
              <Link href={item.href} key={item.href}>
                {item.label}
              </Link>
            ))}
            <Link href="/experience">经历</Link>
            <Link href="/resume">简历</Link>
          </nav>
        </div>
      </Container>
    </footer>
  );
}
