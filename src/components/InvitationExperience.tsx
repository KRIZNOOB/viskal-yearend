"use client";

import { useEffect, useRef, useState } from "react";
import {
  AlertTriangle,
  Ban,
  Calendar,
  ClipboardList,
  Clock,
  Gift,
  MapPin,
  ReceiptText,
  Shirt,
  Sparkles,
} from "lucide-react";
import {
  ChalkArc,
  ChalkBalloon,
  ChalkBunting,
  ChalkCalendarIcon,
  ChalkChampagne,
  ChalkCheckCircleIcon,
  ChalkConfettiPiece,
  ChalkDivider,
  ChalkGiftBox,
  ChalkHeroDecor,
  ChalkMegaphone,
  ChalkMoonStars,
  ChalkPartyHat,
  ChalkRays,
  ChalkRibbonBottomLeft,
  ChalkRibbonBottomRight,
  ChalkRibbonLeft,
  ChalkSmiley,
  ChalkSparkle4,
  ChalkStar,
  ChalkUnderline,
} from "@/components/doodles/SketchDoodles";
import { SiteNavbar } from "@/components/layout/SiteNavbar";
import { RsvpForm } from "@/components/rsvp/RsvpForm";
import { EVENT_CONFIG } from "@/data/event";

const SECTION_IDS = [
  "cover",
  "details",
  "rundown",
  "gift-exchange",
  "penalties",
  "rsvp",
] as const;

export function InvitationExperience() {
  const [isOpened, setIsOpened] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("cover");
  const headerRef = useRef<HTMLElement | null>(null);
  const pendingScrollRef = useRef<string | null>(null);
  const scrollRafRef = useRef<number | null>(null);

  function smoothScrollTo(targetY: number, duration = 620) {
    if (scrollRafRef.current !== null) {
      window.cancelAnimationFrame(scrollRafRef.current);
      scrollRafRef.current = null;
    }

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      window.scrollTo(0, targetY);
      return;
    }

    const startY = window.scrollY;
    const distance = targetY - startY;
    if (Math.abs(distance) < 2) return;

    const startTime = performance.now();

    const step = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(1, elapsed / duration);
      const eased =
        progress < 0.5
          ? 4 * progress * progress * progress
          : 1 - Math.pow(-2 * progress + 2, 3) / 2;

      window.scrollTo(0, startY + distance * eased);

      if (progress < 1) {
        scrollRafRef.current = window.requestAnimationFrame(step);
      } else {
        scrollRafRef.current = null;
      }
    };

    scrollRafRef.current = window.requestAnimationFrame(step);
  }

  function scrollToSection(sectionId: string) {
    if (sectionId === "cover") {
      smoothScrollTo(0);
      return;
    }

    const target = document.getElementById(sectionId);
    if (!target) return;

    const navHeight = headerRef.current?.offsetHeight ?? 76;
    const targetTop =
      target.getBoundingClientRect().top + window.scrollY - navHeight;

    smoothScrollTo(Math.max(0, targetTop));
  }

  // Trigger buttery smooth scroll once the unlocked sections have painted
  useEffect(() => {
    if (!isOpened || !pendingScrollRef.current) return;

    const sectionId = pendingScrollRef.current;
    pendingScrollRef.current = null;

    let raf2 = 0;
    const raf1 = window.requestAnimationFrame(() => {
      raf2 = window.requestAnimationFrame(() => {
        scrollToSection(sectionId);
      });
    });

    return () => {
      window.cancelAnimationFrame(raf1);
      window.cancelAnimationFrame(raf2);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpened]);

  useEffect(() => {
    return () => {
      if (scrollRafRef.current !== null) {
        window.cancelAnimationFrame(scrollRafRef.current);
      }
    };
  }, []);

  // Keep navbar active highlight synced while scrolling through sections
  useEffect(() => {
    if (!isOpened) return;

    const elements = SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => Boolean(el),
    );

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: "-20% 0px -55% 0px",
        threshold: [0.1, 0.35, 0.65],
      },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [isOpened]);

  function handleNavigate(sectionId: string) {
    setActiveSection(sectionId);

    if (sectionId === "cover") {
      scrollToSection("cover");
      return;
    }

    if (!isOpened) {
      pendingScrollRef.current = sectionId;
      setIsOpened(true);
      return;
    }

    scrollToSection(sectionId);
  }

  return (
    <div
      className={
        isOpened
          ? "relative min-h-screen overflow-x-hidden"
          : "relative h-dvh w-full overflow-y-auto md:overflow-hidden"
      }
    >
      {/* Fixed constant-height Chalk Navbar — prevents any layout shift when opening */}
      <SiteNavbar
        activeSection={activeSection}
        onNavigate={handleNavigate}
        headerRef={headerRef}
      />

      {/* =========================================================
          COVER / OPENING SCREEN (1 full screen, faithful to mockup)
         ========================================================= */}
      <section
        id="cover"
        className="relative flex min-h-dvh w-full flex-col items-center justify-center overflow-hidden px-4 pb-6 pt-[88px] sm:px-8 sm:pb-8 sm:pt-[92px]"
      >
        {/* Festive chalk doodles framing the cover */}
        <ChalkHeroDecor />

        <div className="relative z-10 mx-auto flex w-full max-w-[840px] items-center justify-center">
          <div className="chalk-box flex w-full flex-col justify-center rounded-[38px] px-6 py-8 sm:px-14 sm:py-12 lg:py-14">
            {/* Floating Tilted Chalk Badge */}
            <div className="mb-4 flex items-center justify-center sm:justify-start sm:pl-4">
              <div className="inline-flex -rotate-2 items-center gap-2">
                <span className="chalk-pill chalk-pill-outline-sun px-5 py-1.5 font-display text-sm font-bold text-ink sm:text-base">
                  <span className="chalk-body">{EVENT_CONFIG.title}</span>
                </span>
                <ChalkRays className="h-7 w-7 -rotate-6 text-sun-deep" />
              </div>
            </div>

            {/* Hero Headline */}
            <div className="text-center">
              <h1 className="font-display font-extrabold leading-[1.06] tracking-tight text-ink">
                <span className="chalk-text inline-flex -rotate-2 items-center justify-center gap-2 text-5xl sm:text-6xl lg:text-[4.5rem]">
                  Viskal Peeps!
                  <ChalkRays className="h-10 w-10 -translate-y-2 -rotate-12 text-sun-deep sm:h-12 sm:w-12" />
                </span>

                <span className="mt-2 block">
                  <span className="chalk-highlight">
                    <span className="chalk-text inline-block -rotate-1 text-4xl sm:text-5xl lg:text-[3.85rem]">
                      You&apos;re Invited!
                    </span>
                  </span>
                </span>
              </h1>

              {/* Sky-blue chalk underline beneath You're Invited! */}
              <div className="mx-auto mt-1.5 w-56 sm:w-80">
                <ChalkUnderline className="h-3.5 w-full text-sky-deep" />
              </div>

              {/* Clean, Playful Cover Copy */}
              <p className="chalk-body mx-auto mt-6 max-w-xl font-display text-lg font-medium italic leading-relaxed text-ink sm:text-xl lg:text-[22px]">
                Let&apos;s close the year together and celebrate another chapter
                of growth, teamwork, and good vibes at Viskal!{" "}
                <ChalkSmiley className="ml-0.5 inline-block h-7 w-7 -translate-y-0.5 text-sun-deep" />
              </p>

              <p className="chalk-body mx-auto mt-3 font-display text-lg font-semibold italic text-ink sm:text-xl lg:text-[22px]">
                Get ready for an unforgettable{" "}
                <span className="relative inline-block font-bold">
                  End Year Party!
                  <ChalkUnderline className="absolute -bottom-2 left-0 h-2.5 w-full text-blush" />
                </span>
              </p>

              {/* Sky-blue Chalk Prompt Pill */}
              <div className="mt-7 flex items-center justify-center gap-2.5 sm:gap-4">
                <ChalkRays className="h-6 w-6 rotate-180 text-sun-deep sm:h-7 sm:w-7" />
                <span className="chalk-pill chalk-pill-outline-sky px-6 py-2 font-display text-base font-semibold italic text-ink sm:px-10 sm:text-lg">
                  <span className="chalk-body">
                    Are you ready to join the celebration?
                  </span>
                </span>
                <ChalkRays className="h-6 w-6 text-sun-deep sm:h-7 sm:w-7" />
              </div>

              {/* Primary CTA Buttons */}
              <div className="mt-7 flex flex-wrap items-center justify-center gap-4 sm:mt-8 sm:gap-5">
                <button
                  type="button"
                  onClick={() => handleNavigate("details")}
                  className="chalk-btn chalk-btn-secondary min-w-[225px] px-7 py-3.5 text-base sm:text-lg"
                >
                  <ChalkCalendarIcon className="h-6 w-6 text-ink" />
                  <span className="chalk-body">View Event Details</span>
                </button>

                <button
                  type="button"
                  onClick={() => handleNavigate("rsvp")}
                  className="chalk-btn chalk-btn-primary min-w-[225px] px-7 py-3.5 text-base sm:text-lg"
                >
                  <ChalkCheckCircleIcon className="h-6 w-6 text-ink" />
                  <span className="chalk-body">RSVP Now!</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          SECTIONS REVEALED WHEN USER OPENS THE INVITATION
         ========================================================= */}
      {isOpened && (
        <main className="animate-section-reveal relative z-10 overflow-x-clip">
          {/* Festive chalk pennant bunting opening the content area */}
          <div className="px-4 pt-2">
            <ChalkBunting className="mx-auto h-14 w-full max-w-2xl sm:h-16" />
          </div>

          {/* SECTION 2: EVENT DETAILS */}
          <section
            id="details"
            className="relative w-full overflow-hidden py-12 sm:py-16"
          >
            {/* Full-bleed side chalk doodles (visible from md: so laptops always see them) */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 hidden md:block"
            >
              <ChalkMoonStars className="chalk-float-slow absolute left-2 top-14 h-24 w-24 -rotate-6 opacity-90 lg:left-6 lg:h-28 lg:w-28" />
              <ChalkConfettiPiece
                color="#7cb8e4"
                variant="hollow-rect"
                className="absolute left-6 top-[48%] h-5 w-6 rotate-45 opacity-85 lg:left-12"
              />
              <ChalkRibbonLeft className="absolute -left-2 bottom-10 h-24 w-24 text-sky-deep/75 lg:left-3" />
              <ChalkConfettiPiece
                color="#f5c33b"
                variant="dot"
                className="absolute left-10 top-[34%] h-4 w-4 opacity-85"
              />

              <ChalkBalloon
                color="#ffd866"
                className="chalk-float-reverse absolute right-2 top-16 h-28 w-20 rotate-6 opacity-90 lg:right-7"
              />
              <ChalkStar className="chalk-float-slow absolute right-5 top-[54%] h-11 w-11 rotate-12 text-sun-deep/90 lg:right-10" />
              <ChalkConfettiPiece
                color="#f28ba2"
                variant="triangle"
                className="absolute right-8 bottom-16 h-5 w-5 -rotate-12 opacity-85 lg:right-14"
              />
              <ChalkSparkle4 className="absolute right-4 bottom-32 h-8 w-8 text-sky-deep/80 lg:right-8" />
            </div>

            <div className="relative z-10 mx-auto max-w-5xl px-4 sm:px-8">
            <div className="mb-10 text-center">
              <div className="mb-3 inline-flex -rotate-1 items-center gap-2">
                <ChalkRays className="h-5 w-5 rotate-180 text-sun-deep" />
                <span className="chalk-pill chalk-pill-outline-sun px-4 py-1 font-display text-sm font-bold text-ink">
                  <span className="chalk-body">Hi Team! Save The Date</span>
                </span>
                <ChalkRays className="h-5 w-5 text-sun-deep" />
              </div>

              <h2 className="font-display text-4xl font-extrabold text-ink sm:text-5xl">
                <span className="chalk-text">Event </span>
                <span className="chalk-highlight">
                  <span className="chalk-text">Details</span>
                </span>
              </h2>
              <div className="mx-auto mt-1.5 w-44">
                <ChalkUnderline className="h-2.5 w-full text-sky-deep" />
              </div>
            </div>

            {/* Warm Opening Note */}
            <div className="chalk-box mb-8 rounded-[28px] p-6 text-center sm:p-8">
              <p className="chalk-body mx-auto max-w-2xl font-display text-lg font-medium italic leading-relaxed text-ink sm:text-xl">
                {EVENT_CONFIG.introParagraph1}
              </p>
              <p className="chalk-body mx-auto mt-2.5 max-w-xl font-display text-lg font-semibold italic text-ink sm:text-xl">
                {EVENT_CONFIG.introParagraph2}
              </p>
            </div>

            <div className="grid gap-6 sm:grid-cols-2">
              {/* Date */}
              <div className="chalk-box chalk-box-sun rounded-[28px] p-6 sm:p-7">
                <span className="chalk-pill chalk-pill-sun mb-4 px-3.5 py-1 font-display text-xs font-extrabold text-ink">
                  <Calendar className="mr-1.5 h-4 w-4" />
                  <span className="chalk-body">Date</span>
                </span>
                <h3 className="chalk-text font-display text-2xl font-extrabold text-ink sm:text-3xl">
                  {EVENT_CONFIG.dateLabel}
                </h3>
                <p className="chalk-body mt-2 font-display text-base italic text-ink/85">
                  Mark your calendar so you don&apos;t miss our year-end
                  celebration with the whole Viskal team!
                </p>
              </div>

              {/* Place */}
              <div className="chalk-box chalk-box-sky rounded-[28px] p-6 sm:p-7">
                <span className="chalk-pill chalk-pill-sky mb-4 px-3.5 py-1 font-display text-xs font-extrabold text-ink">
                  <MapPin className="mr-1.5 h-4 w-4" />
                  <span className="chalk-body">Place</span>
                </span>
                <h3 className="chalk-text font-display text-2xl font-extrabold text-ink sm:text-3xl">
                  {EVENT_CONFIG.placeLabel}
                </h3>
                <p className="chalk-body mt-2 font-display text-base italic text-ink/85">
                  Our home base is turning into the coziest celebration spot to
                  wrap up the year together.
                </p>
              </div>

              {/* Dresscode */}
              <div className="chalk-box chalk-box-blush relative overflow-hidden rounded-[28px] p-6 sm:p-7">
                <ChalkMoonStars className="pointer-events-none absolute -right-2 -top-2 h-20 w-20 rotate-6 opacity-80" />
                <span className="chalk-pill chalk-pill-blush mb-4 px-3.5 py-1 font-display text-xs font-extrabold text-ink">
                  <Shirt className="mr-1.5 h-4 w-4" />
                  <span className="chalk-body">Dress Code</span>
                </span>
                <h3 className="chalk-text font-display text-2xl font-extrabold text-ink sm:text-3xl">
                  {EVENT_CONFIG.dressCodeLabel}
                </h3>
                <p className="chalk-body mt-2 font-display text-base italic text-ink/85">
                  Come dressed in your comfiest, cutest, and most festive
                  pajamas or sleepwear!
                </p>
              </div>

              {/* Rundown */}
              <div className="chalk-box rounded-[28px] p-6 sm:p-7">
                <span className="chalk-pill chalk-pill-outline-sun mb-4 px-3.5 py-1 font-display text-xs font-extrabold text-ink">
                  <ClipboardList className="mr-1.5 h-4 w-4 text-sun-deep" />
                  <span className="chalk-body">Event Rundown</span>
                </span>
                <h3 className="chalk-text font-display text-2xl font-extrabold text-ink sm:text-3xl">
                  {EVENT_CONFIG.rundownLabel}
                </h3>
                <p className="chalk-body mt-2 font-display text-base italic text-ink/85">
                  Packed with team games, division sessions, gift exchange, and
                  makan-makan till drop!{" "}
                  <button
                    type="button"
                    onClick={() => handleNavigate("rundown")}
                    className="cursor-pointer font-bold text-ink underline decoration-sun-deep decoration-2 underline-offset-4 hover:text-ink-stroke"
                  >
                    See full schedule
                  </button>
                </p>
              </div>
            </div>
            </div>
          </section>

          <ChalkDivider />

          {/* SECTION 3: EVENT RUNDOWN */}
          <section
            id="rundown"
            className="relative w-full overflow-hidden py-14 sm:py-16"
          >
            {/* Full-bleed side chalk doodles */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 hidden md:block"
            >
              <ChalkPartyHat className="chalk-float-slow absolute right-3 top-14 h-24 w-24 rotate-12 opacity-90 lg:right-10 lg:h-28 lg:w-28" />
              <ChalkConfettiPiece
                color="#f28ba2"
                variant="rect"
                className="absolute right-8 top-[46%] h-4 w-5 rotate-30 opacity-85 lg:right-16"
              />
              <ChalkRibbonBottomRight className="absolute -right-2 bottom-6 h-28 w-32 text-sun-deep/75 lg:right-2" />
              <ChalkSparkle4 className="absolute right-12 bottom-36 h-8 w-8 text-sky-deep/85" />

              <ChalkBalloon
                color="#a7d5f7"
                className="chalk-float-reverse absolute left-3 top-20 h-28 w-20 -rotate-6 opacity-90 lg:left-10"
              />
              <ChalkStar className="chalk-float-slow absolute left-6 top-[56%] h-10 w-10 -rotate-12 text-sun-deep/85 lg:left-14" />
              <ChalkConfettiPiece
                color="#f5c33b"
                variant="hollow-rect"
                className="absolute left-12 bottom-20 h-5 w-6 -rotate-30 opacity-85 lg:left-20"
              />
              <ChalkArc className="absolute left-3 bottom-8 h-10 w-16 text-sky-deep/80 lg:left-8" />
            </div>

            <div className="relative z-10 mx-auto max-w-4xl px-4 sm:px-8">
            <div className="mb-10 text-center">
              <div className="mb-3 inline-flex rotate-1 items-center gap-2">
                <ChalkRays className="h-5 w-5 rotate-180 text-sun-deep" />
                <span className="chalk-pill chalk-pill-sky px-4 py-1 font-display text-sm font-extrabold text-ink">
                  <Clock className="mr-1.5 h-4 w-4" />
                  <span className="chalk-body">
                    Party Schedule · {EVENT_CONFIG.rundownLabel}
                  </span>
                </span>
                <ChalkRays className="h-5 w-5 text-sun-deep" />
              </div>

              <h2 className="font-display text-4xl font-extrabold text-ink sm:text-5xl">
                <span className="chalk-text">Event </span>
                <span className="chalk-highlight">
                  <span className="chalk-text">Rundown</span>
                </span>
              </h2>
              <div className="mx-auto mt-1.5 w-44">
                <ChalkUnderline className="h-2.5 w-full text-sky-deep" />
              </div>
              <p className="chalk-body mx-auto mt-3 max-w-xl font-display text-base italic text-ink/85 sm:text-lg">
                Here&apos;s what we have lined up to celebrate the end of the
                year together!
              </p>
            </div>

            <div className="space-y-4">
              {EVENT_CONFIG.rundown.map((slot, index) => {
                const pillClass =
                  slot.accent === "sun"
                    ? "chalk-pill-sun"
                    : slot.accent === "blush"
                      ? "chalk-pill-blush"
                      : "chalk-pill-sky";
                const boxAccentClass =
                  slot.accent === "sun"
                    ? "chalk-box-sun"
                    : slot.accent === "blush"
                      ? "chalk-box-blush"
                      : "chalk-box-sky";

                return (
                  <div key={slot.time} className="flex gap-4 sm:gap-5">
                    {/* Left Numbered Chalk Node & Dashed Line */}
                    <div className="flex flex-col items-center">
                      <span
                        className={`chalk-pill ${pillClass} h-10 w-10 shrink-0 font-display text-sm font-extrabold text-ink sm:h-11 sm:w-11 sm:text-base`}
                      >
                        <span className="chalk-text">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                      </span>
                      {index < EVENT_CONFIG.rundown.length - 1 && (
                        <div className="my-1 w-0.5 flex-1 border-l-2 border-dashed border-ink-stroke/45" />
                      )}
                    </div>

                    {/* Schedule Row Card */}
                    <div
                      className={`chalk-box ${boxAccentClass} flex flex-1 flex-col justify-between gap-2 rounded-[24px] px-5 py-4 sm:flex-row sm:items-center sm:px-6 sm:py-5`}
                    >
                      <h3 className="chalk-text font-display text-xl font-extrabold text-ink sm:text-2xl">
                        {slot.title}
                      </h3>
                      <span className="chalk-pill chalk-pill-outline-sun w-fit shrink-0 px-4 py-1 font-display text-sm font-extrabold text-ink">
                        <Clock className="mr-1.5 h-3.5 w-3.5 text-sun-deep" />
                        <span className="chalk-body">{slot.time}</span>
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
            </div>
          </section>

          <ChalkDivider />

          {/* SECTION 4: GIFT EXCHANGE CRITERIA & SUBMISSION NOTES */}
          <section
            id="gift-exchange"
            className="relative w-full overflow-hidden py-14 sm:py-16"
          >
            {/* Full-bleed side chalk doodles */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 hidden md:block"
            >
              <ChalkGiftBox className="chalk-float-slow absolute left-2 top-16 h-24 w-24 -rotate-6 opacity-90 lg:left-7 lg:h-28 lg:w-28" />
              <ChalkConfettiPiece
                color="#f28ba2"
                variant="rect"
                className="absolute left-8 top-[42%] h-4 w-5 rotate-35 opacity-85 lg:left-14"
              />
              <ChalkStar className="chalk-float-reverse absolute left-4 top-[64%] h-11 w-11 -rotate-12 text-sun-deep/85 lg:left-10" />
              <ChalkRibbonBottomLeft className="absolute -left-2 bottom-8 h-20 w-40 text-sun-deep/70" />

              <ChalkBalloon
                color="#f7b2c2"
                className="chalk-float-slow absolute right-2 top-24 h-28 w-20 rotate-6 opacity-90 lg:right-7"
              />
              <ChalkConfettiPiece
                color="#7cb8e4"
                variant="hollow-rect"
                className="absolute right-8 top-[48%] h-5 w-6 -rotate-35 opacity-85 lg:right-14"
              />
              <ChalkSparkle4 className="absolute right-5 top-[68%] h-9 w-9 text-sky-deep/85 lg:right-10" />
              <ChalkStar className="chalk-float-reverse absolute right-8 bottom-16 h-9 w-9 rotate-12 text-sun-deep/85 lg:right-14" />
            </div>

            <div className="relative z-10 mx-auto max-w-5xl px-4 sm:px-8">
            <div className="mb-10 text-center">
              <div className="mb-3 inline-flex rotate-1 items-center gap-2">
                <ChalkRays className="h-5 w-5 rotate-180 text-sun-deep" />
                <span className="chalk-pill chalk-pill-sun px-4 py-1 font-display text-sm font-extrabold text-ink">
                  <Gift className="mr-1.5 h-4 w-4" />
                  <span className="chalk-body">One More Thing!</span>
                </span>
                <ChalkRays className="h-5 w-5 text-sun-deep" />
              </div>

              <h2 className="font-display text-4xl font-extrabold text-ink sm:text-5xl">
                <span className="chalk-text">Gift </span>
                <span className="chalk-highlight">
                  <span className="chalk-text">Criteria!</span>
                </span>
              </h2>
              <div className="mx-auto mt-1.5 w-48">
                <ChalkUnderline className="h-2.5 w-full text-blush" />
              </div>
              <p className="chalk-body mx-auto mt-4 max-w-2xl font-display text-base italic text-ink/85 sm:text-lg">
                We&apos;ll also have a Gift Exchange session to make our
                celebration even more exciting! To make sure everyone gets
                something fun and useful, please follow these guidelines:
              </p>
            </div>

            {/* Highlighted Price Callout */}
            <div className="chalk-box chalk-box-sun relative mb-8 overflow-hidden rounded-[28px] p-6 text-center sm:p-8">
              <ChalkGiftBox className="pointer-events-none absolute -left-2 -bottom-2 hidden h-20 w-20 -rotate-12 opacity-85 sm:block" />
              <ChalkPartyHat className="pointer-events-none absolute -right-1 -top-2 hidden h-20 w-20 rotate-12 opacity-85 sm:block" />
              <div className="relative z-10 flex flex-wrap items-center justify-center gap-2">
                <ChalkStar className="h-8 w-8 text-sun-deep" />
                <p className="chalk-text font-display text-2xl font-extrabold text-ink sm:text-3xl">
                  {EVENT_CONFIG.giftExchange.priceRange}
                </p>
                <ChalkStar className="h-8 w-8 text-sun-deep" />
              </div>
              <p className="chalk-text relative z-10 mt-1 font-display text-base font-extrabold tracking-wide text-ink-stroke sm:text-lg">
                {EVENT_CONFIG.giftExchange.priceNote}
              </p>
            </div>

            {/* Criteria #1 - #6 Grid */}
            <div className="grid gap-5 sm:grid-cols-2">
              {EVENT_CONFIG.giftExchange.criteria.map((rule) => (
                <div
                  key={rule.number}
                  className="chalk-box flex gap-4 rounded-[26px] p-5 sm:p-6"
                >
                  <span className="chalk-pill chalk-pill-sky h-10 w-10 shrink-0 font-display text-base font-extrabold text-ink">
                    <span className="chalk-text">{rule.number}</span>
                  </span>
                  <div>
                    <h3 className="chalk-text font-display text-lg font-extrabold text-ink">
                      {rule.title}
                    </h3>
                    <p className="chalk-body mt-1 font-display text-sm italic leading-relaxed text-ink/85 sm:text-base">
                      {rule.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Criteria #7: Strictly Prohibited Items */}
            <div className="chalk-box chalk-box-blush mt-6 rounded-[28px] p-6 sm:p-8">
              <div className="mb-4 flex flex-wrap items-center gap-3">
                <span className="chalk-pill chalk-pill-blush h-10 w-10 shrink-0 font-display text-base font-extrabold text-ink">
                  <span className="chalk-text">7</span>
                </span>
                <div className="flex items-center gap-2">
                  <Ban className="h-5 w-5 text-blush" />
                  <h3 className="chalk-text font-display text-xl font-extrabold text-ink sm:text-2xl">
                    Strictly Prohibited Items
                  </h3>
                </div>
              </div>

              <ul className="grid gap-2.5 sm:grid-cols-2">
                {EVENT_CONFIG.giftExchange.prohibitedItems.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 rounded-xl bg-paper px-3.5 py-2.5 font-display text-sm font-semibold text-ink sm:text-base"
                  >
                    <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-blush" />
                    <span className="chalk-body">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Notes: Gift Submission Flow */}
            <div className="chalk-box chalk-box-sky mt-6 rounded-[28px] p-6 sm:p-8">
              <div className="mb-3 flex items-center gap-2.5">
                <span className="chalk-pill chalk-pill-sky px-3.5 py-1 font-display text-xs font-extrabold text-ink">
                  <ReceiptText className="mr-1.5 h-4 w-4" />
                  <span className="chalk-body">
                    Notes · Gift Submission Flow
                  </span>
                </span>
              </div>
              <ul className="space-y-2 font-display text-base font-semibold text-ink">
                {EVENT_CONFIG.giftExchange.submissionNotes.map((note) => (
                  <li key={note} className="flex items-start gap-2.5">
                    <Sparkles className="mt-1 h-4 w-4 shrink-0 text-sky-deep" />
                    <span className="chalk-body">{note}</span>
                  </li>
                ))}
              </ul>
            </div>
            </div>
          </section>

          <ChalkDivider />

          {/* SECTION 5: PENALTIES */}
          <section
            id="penalties"
            className="relative w-full overflow-hidden py-14 sm:py-16"
          >
            {/* Full-bleed side chalk doodles */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 hidden md:block"
            >
              <ChalkSparkle4 className="chalk-float-slow absolute right-4 top-16 h-10 w-10 text-blush/85 lg:right-10" />
              <ChalkConfettiPiece
                color="#f5c33b"
                variant="hollow-rect"
                className="absolute right-10 bottom-16 h-5 w-6 rotate-45 opacity-85 lg:right-16"
              />
              <ChalkStar className="chalk-float-reverse absolute left-4 top-16 h-10 w-10 -rotate-12 text-sun-deep/85 lg:left-10" />
              <ChalkConfettiPiece
                color="#f28ba2"
                variant="triangle"
                className="absolute left-10 top-[52%] h-5 w-5 rotate-12 opacity-85 lg:left-16"
              />
              <ChalkArc className="absolute left-3 bottom-10 h-10 w-16 -rotate-12 text-sky-deep/80 lg:left-8" />
            </div>

            <div className="relative z-10 mx-auto max-w-5xl px-4 sm:px-8">
            <div className="mb-10 text-center">
              <div className="mb-3 inline-flex -rotate-1 items-center gap-2">
                <span className="chalk-pill chalk-pill-blush px-4 py-1 font-display text-sm font-extrabold text-ink">
                  <AlertTriangle className="mr-1.5 h-4 w-4" />
                  <span className="chalk-body">Attention!</span>
                </span>
              </div>

              <h2 className="font-display text-3xl font-extrabold text-ink sm:text-5xl">
                <span className="chalk-text">Penalties Apply for </span>
                <span className="chalk-highlight">
                  <span className="chalk-text">Non-Compliance!</span>
                </span>
              </h2>
              <p className="chalk-body mx-auto mt-3 max-w-xl font-display text-base italic text-ink/85 sm:text-lg">
                Failure to follow the gift exchange rules will result in the
                following penalties:
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
              {EVENT_CONFIG.penalties.map((penalty) => (
                <div
                  key={penalty.label}
                  className={`chalk-box flex flex-col justify-between rounded-[28px] p-6 text-center ${
                    penalty.accent === "sun" ? "chalk-box-sun" : "chalk-box-blush"
                  }`}
                >
                  <div>
                    <span
                      className={`chalk-pill mb-4 px-3.5 py-1 font-display text-xs font-extrabold text-ink ${
                        penalty.accent === "sun"
                          ? "chalk-pill-sun"
                          : "chalk-pill-blush"
                      }`}
                    >
                      <span className="chalk-body">{penalty.label}</span>
                    </span>
                    <p className="chalk-text font-display text-3xl font-extrabold text-ink sm:text-4xl">
                      {penalty.amount}
                    </p>
                    <p className="chalk-body mt-3 font-display text-base italic leading-relaxed text-ink/85">
                      {penalty.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-7 text-center">
              <div className="chalk-pill chalk-pill-outline-sky inline-flex px-6 py-2.5 font-display text-sm font-bold italic text-ink sm:text-base">
                <span className="chalk-body">
                  {EVENT_CONFIG.penaltyFundNote}
                </span>
              </div>
            </div>
            </div>
          </section>

          <ChalkDivider />

          {/* SECTION 6: RSVP FORM & FOOTER SIGN-OFF */}
          <section
            id="rsvp"
            className="relative w-full overflow-hidden pb-20 pt-14 sm:pt-16"
          >
            {/* Full-bleed side chalk doodles */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 hidden md:block"
            >
              <ChalkMegaphone className="chalk-float-slow absolute left-2 top-24 h-28 w-28 -rotate-6 opacity-90 lg:left-8 lg:h-32 lg:w-32" />
              <ChalkStar className="absolute left-6 top-[60%] h-10 w-10 -rotate-12 text-sun-deep/85 lg:left-14" />
              <ChalkRibbonBottomLeft className="absolute -left-2 bottom-4 h-22 w-44 text-sun-deep/80" />
              <ChalkConfettiPiece
                color="#f28ba2"
                variant="rect"
                className="absolute left-12 top-14 h-4 w-5 rotate-30 opacity-85 lg:left-20"
              />

              <ChalkBalloon
                color="#ffd866"
                className="chalk-float-slow absolute right-4 top-16 h-28 w-20 rotate-6 opacity-90 lg:right-12"
              />
              <ChalkChampagne className="chalk-float-reverse absolute right-2 bottom-24 h-36 w-32 opacity-90 lg:right-8 lg:h-40 lg:w-36" />
              <ChalkConfettiPiece
                color="#7cb8e4"
                variant="hollow-rect"
                className="absolute right-10 top-[46%] h-5 w-6 rotate-40 opacity-85 lg:right-20"
              />
              <ChalkRibbonBottomRight className="absolute -right-2 bottom-2 h-28 w-32 text-sun-deep/80" />
            </div>

            <div className="relative z-10 mx-auto max-w-3xl px-4 sm:px-8">
            <div className="mb-8 text-center">
              <div className="mb-3 inline-flex items-center gap-2">
                <ChalkRays className="h-5 w-5 rotate-180 text-sun-deep" />
                <span className="chalk-pill chalk-pill-sun px-4 py-1 font-display text-sm font-extrabold text-ink">
                  <span className="chalk-body">RSVP Confirmation</span>
                </span>
                <ChalkRays className="h-5 w-5 text-sun-deep" />
              </div>

              <h2 className="font-display text-4xl font-extrabold text-ink sm:text-5xl">
                <span className="chalk-text">Confirm Your </span>
                <span className="chalk-highlight">
                  <span className="chalk-text">RSVP!</span>
                </span>
              </h2>
              <p className="chalk-body mx-auto mt-3 max-w-xl font-display text-base italic text-ink/85 sm:text-lg">
                Let us know if you&apos;re coming so we can prepare the best
                celebration for everyone!
              </p>
            </div>

            <RsvpForm />

            {/* Closing Sign-off */}
            <footer className="mt-14 text-center">
              <div className="inline-flex items-center gap-3">
                <ChalkRays className="h-6 w-6 rotate-180 text-sun-deep" />
                <p className="chalk-text font-display text-2xl font-extrabold italic text-ink sm:text-3xl">
                  {EVENT_CONFIG.signOff.closing}
                </p>
                <ChalkRays className="h-6 w-6 text-sun-deep" />
              </div>
              <p className="chalk-body mt-2 font-display text-base font-semibold text-ink-muted">
                Regards,{" "}
                <span className="font-extrabold text-ink">
                  {EVENT_CONFIG.signOff.sender}
                </span>{" "}
                · {EVENT_CONFIG.signOff.role}
              </p>
            </footer>
            </div>
          </section>
        </main>
      )}
    </div>
  );
}
