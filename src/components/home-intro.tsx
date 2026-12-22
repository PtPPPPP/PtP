import Link from "next/link";
import { ArrowDown, FileText, Mail } from "lucide-react";
import { profile } from "@/data/profile";

// A static signal trace, rendered on the server without a canvas or animation.
function SignalTrace() {
  return (
    <svg className="signal-trace" viewBox="0 0 480 280" aria-hidden="true">
      <defs>
        <pattern id="dots" width="16" height="16" patternUnits="userSpaceOnUse">
          <circle cx="8" cy="8" r="1" fill="currentColor" opacity=".22" />
        </pattern>
        <linearGradient id="signal" x1="0%" x2="100%">
          <stop stopColor="currentColor" stopOpacity="0" />
          <stop offset=".25" stopColor="currentColor" stopOpacity=".55" />
          <stop offset=".58" stopColor="currentColor" />
          <stop offset=".82" stopColor="currentColor" stopOpacity=".65" />
          <stop offset="1" stopColor="currentColor" stopOpacity="0" />
        </linearGradient>
      </defs>
      <rect width="480" height="280" fill="url(#dots)" />
      <g fill="none" stroke="url(#signal)" strokeWidth="1.2">
        {Array.from({ length: 36 }, (_, i) => (
          <path
            key={i}
            d={`M0 140 C90 140 95 ${60 + 4 * i} 155 ${106 + 3 * i}
              S${230 - i} ${305 - 7 * i} ${270 - i} ${140 - 3 * i}
              S${355 - i} ${40 + 6 * i} 383 ${112 + 2 * i} S450 140 480 140`}
          />
        ))}
      </g>
    </svg>
  );
}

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
