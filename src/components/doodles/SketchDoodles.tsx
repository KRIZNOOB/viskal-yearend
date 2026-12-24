import type { SVGProps } from "react";

export function ChalkRays({
  className = "w-7 h-7 text-sun-deep",
  ...props
}: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 44 44"
      fill="none"
      stroke="currentColor"
      strokeWidth="4"
      strokeLinecap="round"
      className={className}
      aria-hidden="true"
      {...props}
    >
      <g filter="url(#chalk-stroke)">
        <path d="M8 10L24 16" />
        <path d="M10 23L31 22" />
        <path d="M9 35L24 30" />
      </g>
    </svg>
  );
}

export function ChalkStar({
  className = "w-10 h-10 text-sun-deep",
  ...props
}: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 56 56"
      fill="none"
      stroke="currentColor"
      strokeWidth="3.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
      {...props}
    >
      <g filter="url(#chalk-stroke)">
        <path d="M28 6L33.4 20.6L49 21.5L36.8 31.3L40.6 46.8L28 38.2L15.4 46.8L19.2 31.3L7 21.5L22.6 20.6L28 6Z" />
        <path
          d="M28.5 8.5L33 20.5L46.5 22L36 31L39.5 45L28 37.5L16.5 45L20 31L9.5 22L23 20.5L28.5 8.5Z"
          strokeWidth="1.4"
          strokeOpacity="0.45"
        />
      </g>
    </svg>
  );
}

export function ChalkSparkle4({
  className = "w-9 h-9 text-sky-deep",
  ...props
}: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      stroke="currentColor"
      strokeWidth="3.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
      {...props}
    >
      <g filter="url(#chalk-stroke)">
        <path d="M24 5C25.5 16.5 31.5 22.5 43 24C31.5 25.5 25.5 31.5 24 43C22.5 31.5 16.5 25.5 5 24C16.5 22.5 22.5 16.5 24 5Z" />
      </g>
    </svg>
  );
}

export function ChalkUnderline({
  className = "w-full h-3.5 text-sky",
  ...props
}: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 260 18"
      fill="none"
      preserveAspectRatio="none"
      className={className}
      aria-hidden="true"
      {...props}
    >
      <g filter="url(#chalk-stroke)">
        <path
          d="M5 12C68 4.5 186 4 255 11"
          stroke="currentColor"
          strokeWidth="5.2"
          strokeLinecap="round"
        />
        <path
          d="M18 14C86 7.5 178 7 244 13"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeOpacity="0.45"
        />
      </g>
    </svg>
  );
}

export function ChalkSmiley({
  className = "inline-block w-8 h-8 text-sun-deep align-middle",
  ...props
}: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 44 44"
      fill="none"
      stroke="currentColor"
      strokeWidth="3.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
      {...props}
    >
      <g filter="url(#chalk-stroke)">
        <path d="M22 6C31.5 5.8 38.2 13 38 22.2C37.8 31.4 30.8 38.2 21.6 38C12.4 37.8 5.8 30.5 6 21.5C6.2 12.8 13.2 6.2 22 6Z" />
        <circle cx="16.5" cy="17.5" r="1.5" fill="currentColor" />
        <circle cx="27.5" cy="17.5" r="1.5" fill="currentColor" />
        <path d="M14.5 25C17 29.8 26.8 29.8 29.5 24.8" />
      </g>
    </svg>
  );
}

export function ChalkMegaphone({
  className = "w-32 h-32",
  ...props
}: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 180 165"
      fill="none"
      className={className}
      aria-hidden="true"
      {...props}
    >
      {/* Yellow chalk band on megaphone body */}
      <g filter="url(#chalk-fill)">
        <path
          d="M36 74L50 67L61 104L47 109L36 74Z"
          fill="#ffd866"
          fillOpacity="0.92"
        />
      </g>

      {/* Navy chalk outline of megaphone */}
      <g
        filter="url(#chalk-stroke)"
        stroke="#2c4a74"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {/* Back cone / mouthpiece */}
        <path d="M20 82L37 74L48 109L31 114C24 115 16 90 20 82Z" />
        {/* Main horn cone */}
        <path d="M49 68L108 26L134 111L60 104" />
        {/* Elliptical front mouth */}
        <ellipse
          cx="121"
          cy="68.5"
          rx="14"
          ry="44"
          transform="rotate(-17 121 68.5)"
          fill="#fffefa"
          fillOpacity="0.85"
        />
        {/* Inner mouth detail */}
        <path d="M112 56C118 62 120 74 117 82" strokeWidth="2.6" />
        {/* Handle */}
        <path d="M47 109L57 142C59 147 68 145 71 140L64 105" />
        {/* Sketchy shading lines inside cone */}
        <path d="M62 69L70 94" strokeWidth="2.2" strokeOpacity="0.55" />
      </g>

      {/* Yellow chalk sound bursts */}
      <g
        filter="url(#chalk-stroke)"
        stroke="#f5c33b"
        strokeWidth="5.2"
        strokeLinecap="round"
      >
        <path d="M138 36L153 20" />
        <path d="M148 56L168 50" />
        <path d="M150 77L168 82" />
      </g>
    </svg>
  );
}

export function ChalkChampagne({
  className = "w-36 h-40",
  ...props
}: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 185 200"
      fill="none"
      className={className}
      aria-hidden="true"
      {...props}
    >
      {/* Clink lines at top */}
      <g
        filter="url(#chalk-stroke)"
        stroke="#36557e"
        strokeWidth="3.2"
        strokeLinecap="round"
      >
        <path d="M90 12L94 31" />
        <path d="M68 18L80 34" />
        <path d="M118 19L107 35" />
      </g>

      {/* Yellow chalk liquid fill inside both flutes */}
      <g filter="url(#chalk-fill)">
        {/* Left glass champagne */}
        <path
          d="M54 62C65 60 77 65 86 69L75 103C71 116 58 122 48 117C38 112 37 99 42 86L54 62Z"
          fill="#ffe072"
          fillOpacity="0.92"
        />
        {/* Right glass champagne */}
        <path
          d="M107 74C118 71 130 69 140 73L146 105C148 118 139 127 128 128C117 129 109 121 107 107L107 74Z"
          fill="#ffe072"
          fillOpacity="0.92"
        />
      </g>

      {/* Navy chalk outlines for both glasses */}
      <g
        filter="url(#chalk-stroke)"
        stroke="#2c4a74"
        strokeWidth="3.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {/* Left flute */}
        <path d="M60 44L93 56L75 106C70 119 57 124 47 119C37 114 36 100 42 87L60 44Z" />
        <ellipse
          cx="76.5"
          cy="50"
          rx="17.5"
          ry="4.2"
          transform="rotate(20 76.5 50)"
        />
        <path d="M51 121L35 164" />
        <ellipse
          cx="33"
          cy="168"
          rx="18"
          ry="5.5"
          transform="rotate(19 33 168)"
        />

        {/* Right flute */}
        <path d="M102 58L137 54L146 106C149 120 140 129 129 130C118 131 109 122 107 109L102 58Z" />
        <ellipse
          cx="119.5"
          cy="56"
          rx="17.5"
          ry="4.2"
          transform="rotate(-7 119.5 56)"
        />
        <path d="M131 131L139 177" />
        <ellipse
          cx="140"
          cy="181"
          rx="18"
          ry="5.5"
          transform="rotate(-7 140 181)"
        />
      </g>

      {/* Tiny chalk bubbles */}
      <g filter="url(#chalk-stroke)" fill="#fffefa" fillOpacity="0.9">
        <circle cx="63" cy="84" r="2.2" />
        <circle cx="57" cy="96" r="1.7" />
        <circle cx="124" cy="92" r="2.2" />
        <circle cx="131" cy="104" r="1.8" />
      </g>
    </svg>
  );
}

export function ChalkCalendarIcon({
  className = "w-6 h-6 text-ink",
  ...props
}: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
      {...props}
    >
      <g filter="url(#chalk-stroke)">
        <rect x="4" y="7" width="24" height="20" rx="4" />
        <path d="M4 13H28" />
        <path d="M10 4V9" />
        <path d="M22 4V9" />
        <circle cx="10.5" cy="18" r="1.1" fill="currentColor" />
        <circle cx="16" cy="18" r="1.1" fill="currentColor" />
        <circle cx="21.5" cy="18" r="1.1" fill="currentColor" />
        <circle cx="10.5" cy="22.5" r="1.1" fill="currentColor" />
        <circle cx="16" cy="22.5" r="1.1" fill="currentColor" />
        <circle cx="21.5" cy="22.5" r="1.1" fill="currentColor" />
      </g>
    </svg>
  );
}

export function ChalkCheckCircleIcon({
  className = "w-6 h-6 text-ink",
  ...props
}: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
      {...props}
    >
      <g filter="url(#chalk-stroke)">
        <circle cx="16" cy="16" r="11.5" />
        <path d="M11 16.5L14.6 20L21.5 12.2" />
      </g>
    </svg>
  );
}

export function ChalkRibbonLeft({
  className = "w-28 h-28 text-sky-deep",
  ...props
}: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      stroke="currentColor"
      strokeWidth="3.6"
      strokeLinecap="round"
      className={className}
      aria-hidden="true"
      {...props}
    >
      <g filter="url(#chalk-stroke)">
        <path d="M6 12C22 10 38 22 33 42C28 62 8 64 14 78C20 92 48 92 60 72C68 58 52 54 48 68C44 82 68 106 106 96" />
      </g>
    </svg>
  );
}

export function ChalkRibbonBottomLeft({
  className = "w-44 h-24 text-sun-deep",
  ...props
}: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 210 100"
      fill="none"
      stroke="currentColor"
      strokeWidth="4"
      strokeLinecap="round"
      className={className}
      aria-hidden="true"
      {...props}
    >
      <g filter="url(#chalk-stroke)">
        <path d="M6 26C38 14 74 34 62 66C50 96 18 82 32 58C46 34 94 26 116 44C138 62 126 88 158 84C178 82 192 70 202 58" />
      </g>
    </svg>
  );
}

export function ChalkRibbonBottomRight({
  className = "w-36 h-32 text-sun-deep",
  ...props
}: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 160 140"
      fill="none"
      stroke="currentColor"
      strokeWidth="4"
      strokeLinecap="round"
      className={className}
      aria-hidden="true"
      {...props}
    >
      <g filter="url(#chalk-stroke)">
        <path d="M150 22C116 28 96 58 104 86C112 114 82 128 66 106C50 84 82 68 92 92C102 116 128 124 148 118" />
      </g>
    </svg>
  );
}

export function ChalkArc({
  className = "w-16 h-12 text-sky-deep",
  ...props
}: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 80 44"
      fill="none"
      stroke="currentColor"
      strokeWidth="3.8"
      strokeLinecap="round"
      className={className}
      aria-hidden="true"
      {...props}
    >
      <g filter="url(#chalk-stroke)">
        <path d="M8 34C22 14 50 8 72 16" />
      </g>
    </svg>
  );
}

export function ChalkConfettiPiece({
  color = "#f28ba2",
  variant = "rect",
  className = "w-6 h-6",
}: {
  color?: string;
  variant?: "rect" | "hollow-rect" | "pill" | "triangle" | "dot";
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      {variant === "rect" && (
        <rect
          x="6"
          y="10"
          width="20"
          height="11"
          rx="3"
          fill={color}
          filter="url(#chalk-fill)"
        />
      )}
      {variant === "hollow-rect" && (
        <rect
          x="5"
          y="9"
          width="22"
          height="12"
          rx="3.5"
          stroke={color}
          strokeWidth="3.4"
          filter="url(#chalk-stroke)"
        />
      )}
      {variant === "pill" && (
        <path
          d="M7 22L24 9"
          stroke={color}
          strokeWidth="6.5"
          strokeLinecap="round"
          filter="url(#chalk-stroke)"
        />
      )}
      {variant === "triangle" && (
        <path
          d="M16 5L27 25H5L16 5Z"
          stroke={color}
          strokeWidth="3.2"
          strokeLinejoin="round"
          filter="url(#chalk-stroke)"
        />
      )}
      {variant === "dot" && (
        <circle cx="16" cy="16" r="5.5" fill={color} filter="url(#chalk-fill)" />
      )}
    </svg>
  );
}

/**
 * Full-bleed decorative chalk doodle layer framing the invitation hero
 * (megaphone, clinking champagne, stars, ribbons, and scattered confetti).
 */
export function ChalkHeroDecor() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {/* LEFT SIDE DOODLES */}
      <div className="absolute left-3 top-[17%] -rotate-12 sm:left-8 lg:left-[8%]">
        <ChalkConfettiPiece color="#f28ba2" variant="hollow-rect" className="h-5 w-6 rotate-45" />
      </div>
      <div className="absolute left-2 top-[23%] hidden sm:block lg:left-[3%]">
        <ChalkConfettiPiece color="#7cb8e4" variant="triangle" className="h-5 w-5 -rotate-12" />
      </div>
      <div className="absolute left-[6%] top-[27%] hidden md:block">
        <ChalkConfettiPiece color="#f5c33b" variant="hollow-rect" className="h-5 w-6 rotate-[65deg]" />
      </div>

      {/* Megaphone */}
      <div className="chalk-float-slow absolute -left-4 top-[31%] hidden md:block lg:left-[2%] xl:left-[4%]">
        <ChalkMegaphone className="h-28 w-28 lg:h-36 lg:w-36" />
      </div>

      {/* Left lower confetti & star */}
      <div className="absolute left-[2.5%] top-[55%] hidden md:block">
        <ChalkConfettiPiece color="#f28ba2" variant="rect" className="h-5 w-5 rotate-35" />
      </div>
      <div className="absolute left-[11%] top-[53%] hidden lg:block">
        <ChalkConfettiPiece color="#7cb8e4" variant="hollow-rect" className="h-5 w-6 -rotate-30" />
      </div>
      <div className="chalk-float-reverse absolute left-3 top-[60%] sm:left-6 lg:left-[5.5%]">
        <ChalkStar className="h-10 w-10 -rotate-12 text-sun-deep sm:h-12 sm:w-12" />
      </div>
      <div className="absolute left-1 top-[72%] hidden sm:block lg:left-[1.5%]">
        <ChalkRibbonLeft className="h-24 w-24 text-sky-deep/85 lg:h-28 lg:w-28" />
      </div>
      <div className="absolute left-[11%] top-[74%] hidden lg:block">
        <ChalkConfettiPiece color="#f28ba2" variant="triangle" className="h-5 w-5 rotate-25" />
      </div>
      <div className="absolute -left-2 bottom-2 hidden sm:block lg:left-0">
        <ChalkRibbonBottomLeft className="h-20 w-40 text-sun-deep/85 lg:h-24 lg:w-48" />
      </div>
      <div className="absolute bottom-6 left-[16%] hidden lg:block">
        <ChalkConfettiPiece color="#7cb8e4" variant="rect" className="h-4 w-5 -rotate-45" />
      </div>

      {/* RIGHT SIDE DOODLES */}
      <div className="chalk-float-slow absolute right-4 top-[13%] sm:right-8 lg:right-[8%]">
        <ChalkStar className="h-10 w-10 rotate-12 text-sun-deep sm:h-12 sm:w-12" />
      </div>
      <div className="absolute right-3 top-[22%] hidden sm:block lg:right-[3.5%]">
        <ChalkConfettiPiece color="#7cb8e4" variant="hollow-rect" className="h-6 w-7 -rotate-40" />
      </div>
      <div className="absolute right-[12%] top-[28%] hidden lg:block">
        <ChalkConfettiPiece color="#f28ba2" variant="rect" className="h-4 w-5 rotate-30" />
      </div>

      {/* Clinking champagne glasses */}
      <div className="chalk-float-reverse absolute -right-2 top-[32%] hidden md:block lg:right-[2%] xl:right-[4%]">
        <ChalkChampagne className="h-36 w-32 lg:h-44 lg:w-40" />
      </div>

      {/* Right lower sparkle, arc, star & ribbon */}
      <div className="absolute right-[3%] top-[63%] hidden sm:block lg:right-[4%]">
        <ChalkSparkle4 className="h-9 w-9 rotate-6 text-sky-deep" />
      </div>
      <div className="absolute right-[12%] top-[67%] hidden lg:block">
        <ChalkConfettiPiece color="#f5c33b" variant="hollow-rect" className="h-5 w-6 rotate-55" />
      </div>
      <div className="absolute right-[5%] top-[76%] hidden md:block">
        <ChalkArc className="h-10 w-16 text-sky-deep/85" />
      </div>
      <div className="chalk-float-slow absolute bottom-8 right-[11%] hidden sm:block lg:right-[13%]">
        <ChalkStar className="h-9 w-9 -rotate-12 text-sun-deep" />
      </div>
      <div className="absolute bottom-2 -right-2 hidden sm:block">
        <ChalkRibbonBottomRight className="h-28 w-32 text-sun-deep/85 lg:h-32 lg:w-36" />
      </div>

      {/* Mobile accent doodles (top & bottom so mobile isn't empty either) */}
      <div className="absolute left-6 top-20 sm:hidden">
        <ChalkConfettiPiece color="#f5c33b" variant="dot" className="h-4 w-4" />
      </div>
      <div className="absolute right-8 top-24 sm:hidden">
        <ChalkSparkle4 className="h-6 w-6 text-sky-deep" />
      </div>
    </div>
  );
}

/** Cute crescent moon & mini stars — matches the Pajamas / Sleepwear dress code */
export function ChalkMoonStars({
  className = "w-24 h-24",
  ...props
}: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      className={className}
      aria-hidden="true"
      {...props}
    >
      <g filter="url(#chalk-fill)">
        <path
          d="M62 18C41 21 26 39 28 61C30 83 49 99 71 97C82 96 91 90 97 82C86 84 74 80 67 70C57 57 57 38 66 24C65 22 63 20 62 18Z"
          fill="#ffe27a"
          fillOpacity="0.88"
        />
      </g>
      <g
        filter="url(#chalk-stroke)"
        stroke="#2c4a74"
        strokeWidth="3.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M62 18C41 21 26 39 28 61C30 83 49 99 71 97C82 96 91 90 97 82C85 84 73 79 66 69C57 56 58 37 66 23C65 21 63 19 62 18Z" />
      </g>
      <g
        filter="url(#chalk-stroke)"
        stroke="#78b4e3"
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M88 22V36M81 29H95" />
        <path d="M98 48V56M94 52H102" stroke="#f28ba2" />
      </g>
    </svg>
  );
}

/** Wrapped chalk gift box with bow — matches the Gift Exchange section */
export function ChalkGiftBox({
  className = "w-24 h-24",
  ...props
}: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 130 130"
      fill="none"
      className={className}
      aria-hidden="true"
      {...props}
    >
      <g filter="url(#chalk-fill)">
        <rect
          x="22"
          y="54"
          width="86"
          height="58"
          rx="10"
          fill="#d5ecfc"
          fillOpacity="0.85"
        />
        <rect
          x="16"
          y="38"
          width="98"
          height="19"
          rx="7"
          fill="#ffe27a"
          fillOpacity="0.92"
        />
        <rect x="57" y="38" width="16" height="74" fill="#f28ba2" fillOpacity="0.72" />
      </g>
      <g
        filter="url(#chalk-stroke)"
        stroke="#2c4a74"
        strokeWidth="3.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect x="22" y="54" width="86" height="58" rx="10" />
        <rect x="16" y="38" width="98" height="19" rx="7" />
        <path d="M65 38V112" />
        {/* Ribbon bow */}
        <path d="M65 38C56 20 35 16 36 29C37 38 54 38 65 38Z" stroke="#e57a93" />
        <path d="M65 38C74 20 95 16 94 29C93 38 76 38 65 38Z" stroke="#e57a93" />
      </g>
    </svg>
  );
}

/** Festive chalk party hat — matches the Event Rundown section */
export function ChalkPartyHat({
  className = "w-24 h-24",
  ...props
}: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 120 128"
      fill="none"
      className={className}
      aria-hidden="true"
      {...props}
    >
      <g filter="url(#chalk-fill)">
        <path
          d="M58 22L94 102C72 110 44 110 24 102L58 22Z"
          fill="#fde2e8"
          fillOpacity="0.9"
        />
        <path
          d="M44 56C56 59 68 58 76 54L82 68C68 72 52 72 38 68L44 56Z"
          fill="#ffd866"
          fillOpacity="0.9"
        />
      </g>
      <g
        filter="url(#chalk-stroke)"
        stroke="#2c4a74"
        strokeWidth="3.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M58 22L94 102C72 110 44 110 24 102L58 22Z" />
        <path d="M36 74C52 79 68 79 84 74" strokeWidth="2.6" />
        {/* Pom-pom & sparkles at tip */}
        <circle cx="58" cy="17" r="6" fill="#ffd866" stroke="#cfa02f" />
        <path d="M40 14L46 18" stroke="#f5c33b" strokeWidth="3.2" />
        <path d="M76 14L70 18" stroke="#f5c33b" strokeWidth="3.2" />
        <path d="M58 4V9" stroke="#f5c33b" strokeWidth="3.2" />
      </g>
    </svg>
  );
}

/** Subtle hand-drawn chalk wave & star divider between content sections */
export function ChalkDivider({
  className = "mx-auto my-2 w-full max-w-md",
}: {
  className?: string;
}) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none flex items-center justify-center gap-3 opacity-75 ${className}`}
    >
      <svg viewBox="0 0 120 14" fill="none" className="h-3 w-28 text-sky-deep/70">
        <path
          d="M4 8C24 2 44 12 64 7C84 2 100 10 116 6"
          stroke="currentColor"
          strokeWidth="2.8"
          strokeLinecap="round"
          filter="url(#chalk-stroke)"
        />
      </svg>
      <ChalkStar className="h-5 w-5 text-sun-deep" />
      <svg viewBox="0 0 120 14" fill="none" className="h-3 w-28 text-sky-deep/70">
        <path
          d="M4 6C20 10 36 2 56 7C76 12 96 2 116 8"
          stroke="currentColor"
          strokeWidth="2.8"
          strokeLinecap="round"
          filter="url(#chalk-stroke)"
        />
      </svg>
    </div>
  );
}

/** Playful chalk party bunting / pennant flags */
export function ChalkBunting({
  className = "w-full max-w-2xl h-14 mx-auto",
  ...props
}: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 560 72"
      fill="none"
      className={className}
      aria-hidden="true"
      {...props}
    >
      {/* Draped chalk string */}
      <path
        d="M12 10C155 46 405 46 548 10"
        stroke="#4c729c"
        strokeWidth="3"
        strokeLinecap="round"
        filter="url(#chalk-stroke)"
      />
      {/* Colored chalk pennant flags */}
      <g filter="url(#chalk-fill)">
        <path d="M56 20L98 27L72 56Z" fill="#ffd866" fillOpacity="0.9" />
        <path d="M126 31L170 35L145 64Z" fill="#a7d5f7" fillOpacity="0.9" />
        <path d="M198 37L244 39L220 68Z" fill="#f7b2c2" fillOpacity="0.9" />
        <path d="M270 39L316 37L294 68Z" fill="#ffd866" fillOpacity="0.9" />
        <path d="M342 35L388 31L367 64Z" fill="#a7d5f7" fillOpacity="0.9" />
        <path d="M416 27L460 20L444 56Z" fill="#f7b2c2" fillOpacity="0.9" />
      </g>
      <g
        filter="url(#chalk-stroke)"
        stroke="#2c4a74"
        strokeWidth="2.6"
        strokeLinejoin="round"
      >
        <path d="M56 20L98 27L72 56Z" />
        <path d="M126 31L170 35L145 64Z" />
        <path d="M198 37L244 39L220 68Z" />
        <path d="M270 39L316 37L294 68Z" />
        <path d="M342 35L388 31L367 64Z" />
        <path d="M416 27L460 20L444 56Z" />
      </g>
    </svg>
  );
}

/** Floating chalk party balloon */
export function ChalkBalloon({
  color = "#a7d5f7",
  className = "w-20 h-28",
  ...props
}: SVGProps<SVGSVGElement> & { color?: string }) {
  return (
    <svg
      viewBox="0 0 96 140"
      fill="none"
      className={className}
      aria-hidden="true"
      {...props}
    >
      <g filter="url(#chalk-fill)">
        <ellipse cx="48" cy="46" rx="28" ry="34" fill={color} fillOpacity="0.88" />
      </g>
      <g
        filter="url(#chalk-stroke)"
        stroke="#2c4a74"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <ellipse cx="48" cy="46" rx="28" ry="34" />
        <path d="M44 80L48 86L52 80" />
        <path d="M48 86C42 100 56 112 46 132" strokeWidth="2.4" />
        <path d="M34 32C35 24 41 20 46 19" stroke="#ffffff" strokeWidth="3" />
      </g>
    </svg>
  );
}
