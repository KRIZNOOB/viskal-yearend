"use client";

import type { RefObject } from "react";
import { ChalkRays, ChalkUnderline } from "@/components/doodles/SketchDoodles";
import { EVENT_CONFIG, NAV_ITEMS } from "@/data/event";

interface SiteNavbarProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
  headerRef?: RefObject<HTMLElement | null>;
}

export function SiteNavbar({
  activeSection,
  onNavigate,
  headerRef,
}: SiteNavbarProps) {
  return (
    <header
      ref={headerRef}
      className="fixed inset-x-0 top-0 z-30 bg-paper/95 py-3.5 backdrop-blur-xs"
    >
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 sm:px-8">
        <a
          href="#cover"
          onClick={(e) => {
            e.preventDefault();
            onNavigate("cover");
          }}
          className="group relative inline-block -rotate-3 font-display text-2xl font-extrabold tracking-tight text-ink sm:text-3xl"
        >
          <span className="chalk-text">{EVENT_CONFIG.brand}</span>
          <ChalkUnderline className="absolute -bottom-2 left-0 h-2.5 w-full text-sun-deep transition-transform duration-150 group-hover:scale-x-105" />
        </a>

        <div className="mx-auto flex items-center gap-2 sm:gap-3">
          <ChalkRays className="hidden h-7 w-7 rotate-180 text-sun-deep sm:block" />

          <nav
            aria-label="Primary navigation"
            className="chalk-pill flex flex-wrap items-center justify-center gap-1 px-2.5 py-1.5 sm:gap-2.5 sm:px-3.5"
          >
            {NAV_ITEMS.map((item) => {
              const targetId = item.href.replace("#", "");
              const isActive = activeSection === targetId;

              if (item.highlight === "sun") {
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(targetId);
                    }}
                    className={`chalk-pill chalk-pill-sun px-4 py-1 font-display text-xs font-extrabold text-ink transition-transform hover:-translate-y-0.5 sm:text-sm ${
                      isActive ? "scale-105" : ""
                    }`}
                  >
                    <span className="chalk-body">{item.label}</span>
                  </a>
                );
              }

              if (isActive) {
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(targetId);
                    }}
                    className="chalk-pill chalk-pill-sky px-4 py-1 font-display text-xs font-bold text-ink transition-transform hover:-translate-y-0.5 sm:text-sm"
                  >
                    <span className="chalk-body">{item.label}</span>
                  </a>
                );
              }

              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(targetId);
                  }}
                  className="chalk-body rounded-full px-2.5 py-1 font-display text-xs font-semibold text-ink/85 transition-colors hover:bg-sky-soft/45 hover:text-ink sm:text-sm"
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          <ChalkRays className="hidden h-7 w-7 text-sun-deep sm:block" />
        </div>

        {/* Optical balance spacer on desktop */}
        <div className="hidden w-24 lg:block" aria-hidden="true" />
      </div>
    </header>
  );
}
