import Link from "next/link";
import { ArrowDown, FileText, Mail } from "lucide-react";
import { SignalTrace } from "@/components/signal-trace";
import { profile } from "@/data/profile";

export function HomeIntro() {
  return (
    <header className="home-intro">
      <div className="home-intro__summary">
        <p className="home-intro__availability">{profile.jobSearch}</p>
        <div className="home-intro__identity">
          <h1>{profile.name}</h1>
          <p className="home-intro__name" lang="en">
            {profile.englishName}
          </p>
        </div>
        <p className="home-intro__goal">{profile.headline}</p>
        <p className="home-intro__role">{profile.role}</p>
        <div className="section-action">
          <Link className="button button--primary" href="#selected-work">
            查看我的作品 <ArrowDown size={16} aria-hidden="true" />
          </Link>
          <Link className="text-link" href="/contact">
            <Mail size={16} aria-hidden="true" /> 联系我
          </Link>
          <Link className="text-link" href="/resume">
            <FileText size={16} aria-hidden="true" /> 简历概览
          </Link>
        </div>
      </div>
      <SignalTrace />
    </header>
  );
}
