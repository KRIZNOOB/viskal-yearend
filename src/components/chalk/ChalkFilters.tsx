export function ChalkFilters() {
  return (
    <svg
      aria-hidden="true"
      className="pointer-events-none fixed h-0 w-0 overflow-hidden"
      focusable="false"
    >
      <defs>
        {/* Grainy dry-chalk / crayon stroke for borders, underlines & doodles */}
        <filter
          id="chalk-stroke"
          x="-25%"
          y="-80%"
          width="150%"
          height="260%"
          colorInterpolationFilters="sRGB"
        >
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.04"
            numOctaves="3"
            seed="4"
            result="wobbleNoise"
          />
          <feDisplacementMap
            in="SourceGraphic"
            in2="wobbleNoise"
            scale="2.6"
            xChannelSelector="R"
            yChannelSelector="G"
            result="wobbled"
          />
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.6"
            numOctaves="3"
            seed="12"
            result="grainNoise"
          />
          <feColorMatrix
            in="grainNoise"
            type="matrix"
            values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  3.4 0 0 0 -0.75"
            result="grainMask"
          />
          <feComposite in="wobbled" in2="grainMask" operator="in" />
        </filter>

        {/* Horizontal dry-brush chalk swipe for highlighter & wide strokes */}
        <filter
          id="chalk-brush"
          x="-12%"
          y="-35%"
          width="124%"
          height="170%"
          colorInterpolationFilters="sRGB"
        >
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.03 0.24"
            numOctaves="3"
            seed="7"
            result="edgeNoise"
          />
          <feDisplacementMap
            in="SourceGraphic"
            in2="edgeNoise"
            scale="6.5"
            xChannelSelector="R"
            yChannelSelector="G"
            result="brushed"
          />
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.12 0.85"
            numOctaves="3"
            seed="19"
            result="streakNoise"
          />
          <feColorMatrix
            in="streakNoise"
            type="matrix"
            values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  3.0 0 0 0 -0.55"
            result="streakMask"
          />
          <feComposite in="brushed" in2="streakMask" operator="in" />
        </filter>

        {/* Powdery chalk fill for yellow buttons, sky pills & champagne */}
        <filter
          id="chalk-fill"
          x="-10%"
          y="-20%"
          width="120%"
          height="140%"
          colorInterpolationFilters="sRGB"
        >
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.04"
            numOctaves="2"
            seed="3"
            result="softWobble"
          />
          <feDisplacementMap
            in="SourceGraphic"
            in2="softWobble"
            scale="2"
            xChannelSelector="R"
            yChannelSelector="G"
            result="shaped"
          />
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.68"
            numOctaves="3"
            seed="21"
            result="powder"
          />
          <feColorMatrix
            in="powder"
            type="matrix"
            values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  2.6 0 0 0 -0.2"
            result="powderMask"
          />
          <feComposite in="shaped" in2="powderMask" operator="in" />
        </filter>

        {/* Rich chalk-lettered texture for display headings, titles & numbers */}
        <filter
          id="chalk-text"
          x="-8%"
          y="-18%"
          width="116%"
          height="136%"
          colorInterpolationFilters="sRGB"
        >
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.055"
            numOctaves="2"
            seed="9"
            result="textWobble"
          />
          <feDisplacementMap
            in="SourceGraphic"
            in2="textWobble"
            scale="1.55"
            xChannelSelector="R"
            yChannelSelector="G"
            result="textShaped"
          />
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.72"
            numOctaves="3"
            seed="31"
            result="textGrain"
          />
          <feColorMatrix
            in="textGrain"
            type="matrix"
            values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  3.6 0 0 0 -0.82"
            result="textMask"
          />
          <feComposite in="textShaped" in2="textMask" operator="in" />
        </filter>

        {/* Fast, clearly chalky tooth for body copy, pills, labels & buttons */}
        <filter
          id="chalk-text-soft"
          x="-5%"
          y="-12%"
          width="110%"
          height="124%"
          colorInterpolationFilters="sRGB"
        >
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.06"
            numOctaves="1"
            seed="15"
            result="softTextWobble"
          />
          <feDisplacementMap
            in="SourceGraphic"
            in2="softTextWobble"
            scale="0.85"
            xChannelSelector="R"
            yChannelSelector="G"
            result="softTextShaped"
          />
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.78"
            numOctaves="1"
            seed="42"
            result="softTextGrain"
          />
          <feColorMatrix
            in="softTextGrain"
            type="matrix"
            values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  3.4 0 0 0 -0.62"
            result="softTextMask"
          />
          <feComposite in="softTextShaped" in2="softTextMask" operator="in" />
        </filter>
      </defs>
    </svg>
  );
}
