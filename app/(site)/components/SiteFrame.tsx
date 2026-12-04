"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLayoutEffect, useRef } from "react";
import ThemeToggle from "./ThemeToggle";

const pages = [
  { href: "/", title: "About" },
  { href: "/projects", title: "Projects" },
  { href: "/books", title: "Book reviews" },
  { href: "/movies", title: "Movie reviews" },
  { href: "/diary", title: "Blog" },
];

export default function SiteFrame({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const activePage = pages.find(
    (page) => pathname === page.href || pathname.startsWith(`${page.href}/`),
  );
  const navigation = useRef<HTMLElement>(null);

  function moveIndicator(href?: string, reveal = false) {
    const nav = navigation.current;
    if (!nav) return;
    const link = href
      ? nav.querySelector<HTMLAnchorElement>(`a[href="${href}"]`)
      : null;
    nav.style.setProperty("--indicator-opacity", link ? "1" : "0");
    if (!link) return;

    const left = link.offsetLeft;
    const width = link.getBoundingClientRect().width;
    nav.style.setProperty("--indicator-x", `${left}px`);
    nav.style.setProperty("--indicator-width", `${width}px`);

    const isOutsideViewport =
      left < nav.scrollLeft || left + width > nav.scrollLeft + nav.clientWidth;
    if (reveal && isOutsideViewport) {
      nav.scrollTo({ left: left - (nav.clientWidth - width) / 2 });
    }
  }

  useLayoutEffect(() => {
    const nav = navigation.current;
    if (!nav) return;
    const update = () => moveIndicator(activePage?.href);
    moveIndicator(activePage?.href, true);
    const observer = new ResizeObserver(update);
    observer.observe(nav);
    nav.querySelectorAll("a").forEach((link) => observer.observe(link));
    return () => observer.disconnect();
  }, [activePage?.href]);

  return (
    <main>
      <header className="site-head fade-in">
        <h1 className="site-title" lang="en">
          <Link href="/">Nyxel</Link>
        </h1>
        <ThemeToggle />
      </header>
      <nav className="contacts fade-in delay-1" aria-label="Navigation">
        <a href="https://x.com/nyxeli0n" target="_blank" rel="noreferrer">
          X
        </a>
        <a href="https://github.com/Nyxeli0n" target="_blank" rel="noreferrer">
          GitHub
        </a>
      </nav>
      <nav
        ref={navigation}
        className="contacts page-navigation fade-in delay-2"
        aria-label="Pages"
      >
        {pages.map((page) => (
          <Link
            key={page.href}
            href={page.href}
            aria-current={activePage?.href === page.href ? "page" : undefined}
            onNavigate={() => moveIndicator(page.href)}
          >
            {page.title}
          </Link>
        ))}
        <span className="page-indicator" aria-hidden="true" />
      </nav>
      <div key={pathname} className="page-content fade-in">
        {children}
      </div>
    </main>
  );
}
