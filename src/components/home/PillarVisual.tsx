"use client";

import Image from "next/image";
import { useState, type ReactNode } from "react";
import type { GtmGroupKey } from "@/lib/gtm-services";

/*
 * One bold diagram per GTM pillar. All share the same stage: a white card with a solid cobalt bar across its lower
 * third, and shapes that rise out of the bar. Drawn on a 420 by 440 sheet, so every size looks the same.
 */

const ink = "var(--color-ink)";
const blue = "var(--color-accent)";
const pale = "var(--color-accent-wash)";
const line = "var(--color-line)";
const grey = "var(--color-sand)";
const serif = "font-serif";

/** A white sheet with a crisp edge and a shadow, standing in front of the bar. */
function Sheet({ x, y, w, h, r = 16, fill = "#fff", children }: { x: number; y: number; w: number; h: number; r?: number; fill?: string; children?: ReactNode }) {
  return (
    <g transform={`translate(${x} ${y})`} className="drop-shadow-[0_12px_18px_rgb(15_23_42/0.16)]">
      <rect width={w} height={h} rx={r} fill={fill} stroke={fill === "#fff" ? line : "none"} />
      {children}
    </g>
  );
}

/** Grey strips that stand in for text. */
const Strips = ({ x, y, widths, fill = grey }: { x: number; y: number; widths: number[]; fill?: string }) =>
  widths.map((w, i) => <rect key={i} x={x} y={y + i * 16} width={w} height="7" rx="3.5" fill={fill} />);

const Tick = ({ x, y, r = 11, on = blue, mark = "#fff" }: { x: number; y: number; r?: number; on?: string; mark?: string }) => (
  <g transform={`translate(${x} ${y}) scale(${r / 11})`}>
    <circle r="11" fill={on} />
    <path d="m-4.5 .5 3 3 6-6.5" stroke={mark} strokeWidth="2.6" fill="none" strokeLinecap="round" strokeLinejoin="round" />
  </g>
);

const Visibility = () => (
  <>
    <circle cx="286" cy="110" r="68" fill={pale} stroke={ink} strokeWidth="13" />
    <path d="M338 162 386 208" stroke={ink} strokeWidth="24" strokeLinecap="round" />
    <Sheet x={38} y={84} w={176} h={244} r={20}>
      <text x="22" y="98" fontSize="88" letterSpacing="-4" fill={blue} className={serif}>
        #1
      </text>
      <Strips x={24} y={128} widths={[128, 104, 116]} />
      <rect x="24" y="190" width="82" height="30" rx="15" fill={blue} />
      <text x="65" y="210" fontSize="13" fontWeight="600" textAnchor="middle" fill="#fff">
        Google
      </text>
    </Sheet>
    <Sheet x={186} y={212} w={190} h={164} r={20}>
      <path d="M33 18q3 12 15 15-12 3-15 15-3-12-15-15 12-3 15-15Z" fill={blue} />
      <text x="58" y="40" fontSize="19" fontWeight="600" fill={ink}>
        AI Answer
      </text>
      <Strips x={22} y={66} widths={[146, 118]} />
      <rect x="22" y="106" width="146" height="38" rx="12" fill={pale} />
      <Tick x={43} y={125} r={9} />
      <text x="60" y="130" fontSize="14" fontWeight="600" fill={blue}>
        Your brand
      </text>
    </Sheet>
  </>
);

const Growth = () => (
  <>
    {[20, 32, 46, 62, 80].map((h, i) => (
      <rect key={h} x={212 + i * 36} y={280 - h} width="24" height={h + 4} rx="4" fill={blue} />
    ))}
    <path d="M112 158C112 74 156 62 220 92" stroke={ink} strokeWidth="5" fill="none" strokeLinecap="round" />
    <path d="M206 73 223 93 197 99" stroke={ink} strokeWidth="5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    <circle cx="112" cy="158" r="8" fill={ink} />
    <Sheet x={34} y={164} w={160} h={178} r={20}>
      <rect x="16" y="16" width="128" height="66" rx="12" fill={pale} />
      <path d="M58 45v10l8 1 22 12V32L66 44Z" fill={blue} stroke={blue} strokeWidth="4" strokeLinejoin="round" />
      <path d="M97 42q6 8 0 16" stroke={blue} strokeWidth="4" fill="none" strokeLinecap="round" />
      <Strips x={18} y={98} widths={[124, 92]} />
      <rect x="18" y="134" width="82" height="28" rx="14" fill={ink} />
      <text x="59" y="153" fontSize="13" fontWeight="600" textAnchor="middle" fill="#fff">
        Let&apos;s talk
      </text>
    </Sheet>
    <Sheet x={232} y={36} w={154} h={156} r={20}>
      <path d="M0 38V20A20 20 0 0 1 20 0h114a20 20 0 0 1 20 20v18Z" fill={ink} />
      <path d="M44-8v18M110-8v18" stroke={blue} strokeWidth="7" strokeLinecap="round" />
      <Tick x={77} y={80} r={25} />
      <text x="77" y="134" fontSize="16" fontWeight="600" textAnchor="middle" fill={ink}>
        Call booked
      </text>
    </Sheet>
  </>
);

const slate = "var(--color-slate-light)";
const mark = "/images/ipolygon-mark.webp";

/** A small label above a part of the drawing. */
const Tag = ({ x, w, icon, children }: { x: number; w: number; icon: string; children: string }) => (
  <g transform={`translate(${x} 34)`}>
    <rect width={w} height="26" rx="8" fill="#fff" stroke={line} />
    <path d={icon} transform="translate(9 7)" stroke={ink} strokeWidth="1.4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    <text x="27" y="17" fontSize="11" fontWeight="600" fill={ink}>
      {children}
    </text>
  </g>
);

/** A brand kit becomes a website, and the website brings customers. */
const Studio = () => (
  <>
    <Tag x={22} w={112} icon="M6 0a3.2 3.2 0 1 0 .01 0M3 5a3.2 3.2 0 1 0 .01 0M9 5a3.2 3.2 0 1 0 .01 0">
      Brand System
    </Tag>
    <Tag x={158} w={132} icon="M0 1h12v8H0ZM4 12h4">
      Web Development
    </Tag>
    <Tag x={304} w={96} icon="M0 1h12L7.5 6.5V11l-3 1V6.5Z">
      Conversion
    </Tag>
    <path d="M134 130h5q6 0 6 6v128q0 6-6 6h-5M145 200h9M150 196l5 4-5 4" stroke={slate} strokeWidth="1.8" fill="none" strokeLinecap="round" strokeLinejoin="round" />

    <Sheet x={22} y={72} w={112} h={118} r={12}>
      <text x="12" y="20" fontSize="11" fontWeight="600" fill={ink}>
        Brand Identity
      </text>
      <path d="M30 26v86M82 26v86M20 34h72M20 104h72" stroke={line} />
      <image href={mark} x="35" y="40" width="42" height="58" />
      <rect x="30" y="34" width="52" height="70" fill="none" stroke={blue} strokeWidth="1.2" />
      {[30, 56, 82].flatMap((x) =>
        [34, 69, 104].map((y) => x + y !== 125 && <rect key={`${x}-${y}`} x={x - 2.5} y={y - 2.5} width="5" height="5" fill="#fff" stroke={blue} />),
      )}
    </Sheet>
    <Sheet x={22} y={202} w={112} h={152} r={12}>
      <text x="12" y="20" fontSize="11" fontWeight="600" fill={ink}>
        Typography
      </text>
      <text x="11" y="57" fontSize="35" letterSpacing="-1" fill={ink} className={serif}>
        Aa
      </text>
      <text x="61" y="56" fontSize="30" fontWeight="700" letterSpacing="-1" fill={ink}>
        Aa
      </text>
      <path d="M12 74h88" stroke={line} />
      <text x="12" y="94" fontSize="11" fontWeight="600" fill={ink}>
        Brand Guide
      </text>
      {[blue, slate, ink].map((fill, i) => (
        <rect key={fill} x={12 + i * 31} y="104" width="26" height="30" rx="6" fill={fill} />
      ))}
    </Sheet>

    <Sheet x={158} y={72} w={230} h={252} r={12}>
      <path d="M0 22h230M0 50h230" stroke={line} />
      {[12, 21, 30].map((x) => (
        <circle key={x} cx={x} cy="11" r="2.8" fill={slate} />
      ))}
      <rect x="62" y="7" width="106" height="8" rx="4" fill={grey} />
      <image href={mark} x="13" y="28" width="11" height="15" />
      <text x="28" y="40" fontSize="11" fontWeight="600" fill={ink}>
        iPolygon
      </text>
      {[96, 120, 144].map((x) => (
        <rect key={x} x={x} y="34" width="17" height="4" rx="2" fill={grey} />
      ))}
      <rect x="174" y="28" width="44" height="16" rx="8" fill={blue} />
      <text x="196" y="39.5" fontSize="8.5" fontWeight="600" textAnchor="middle" fill="#fff">
        Sign up
      </text>
      <rect x="0.5" y="50" width="229" height="118" fill="var(--color-paper)" />
      <path d="M136 58v104M214 58v104M126 72h98M126 150h98" stroke={slate} strokeDasharray="3 3" />
      <rect x="136" y="72" width="78" height="78" fill={grey} />
      <text x="14" y="82" fontSize="19.5" letterSpacing="-0.5" fill={ink} className={serif}>
        Look sharp.
      </text>
      <text x="14" y="104" fontSize="19.5" letterSpacing="-0.5" fill={ink} className={serif}>
        Convert better.
      </text>
      <rect x="14" y="115" width="106" height="4.5" rx="2" fill={slate} />
      <rect x="14" y="124" width="74" height="4.5" rx="2" fill={slate} />
      <rect x="14" y="138" width="64" height="19" rx="9.5" fill={blue} />
      <text x="46" y="151" fontSize="9.5" fontWeight="600" textAnchor="middle" fill="#fff">
        Get started
      </text>
      {[14, 88].map((x) => (
        <g key={x} transform={`translate(${x} 182)`}>
          <rect width="66" height="56" rx="7" fill="#fff" stroke={line} />
          <circle cx="13" cy="13" r="5" fill={pale} />
          <rect x="8" y="25" width="50" height="4.5" rx="2" fill={grey} />
          <rect x="8" y="34" width="36" height="4.5" rx="2" fill={grey} />
        </g>
      ))}
    </Sheet>

    <Sheet x={312} y={146} w={90} h={212} r={17}>
      <rect x="4" y="4" width="82" height="204" rx="13" fill="none" stroke={line} />
      <rect x="32" y="9" width="26" height="5" rx="2.5" fill={ink} />
      <image href={mark} x="13" y="21" width="10" height="14" />
      <path d="M66 24h11M66 28h11M66 32h11" stroke={ink} strokeWidth="1.5" strokeLinecap="round" />
      <rect x="5" y="42" width="80" height="58" fill={grey} />
      <path d="m5 42 80 58M85 42 5 100" stroke={slate} />
      <rect x="13" y="178" width="64" height="18" rx="9" fill={blue} />
      <text x="45" y="190.5" fontSize="9" fontWeight="600" textAnchor="middle" fill="#fff">
        Buy now
      </text>
    </Sheet>
    <path d="m281 178 24 11-10 4-4 10Z" fill={ink} stroke="#fff" strokeWidth="1.5" strokeLinejoin="round" />
    <Sheet x={254} y={260} w={118} h={36} r={10}>
      <text x="12" y="22.5" fontSize="12" fontWeight="600" fill={ink}>
        Conversion
      </text>
      <path d="m84 23 6-5 5 3 9-9M98 12h6v6" stroke={blue} strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </Sheet>
    <Sheet x={262} y={301} w={84} h={22} r={7}>
      <text x="42" y="15" fontSize="10" fontWeight="600" textAnchor="middle" fill="var(--color-muted)">
        A/B tested
      </text>
    </Sheet>
  </>
);

const Intelligence = () => (
  <>
    {[80, 210, 340].map((x) => (
      <g key={x} fill="none" strokeWidth="4" strokeLinecap="round">
        <path d={`M${x} 84C${x} 130 210 110 210 180`} stroke={ink} />
        <path d={`M210 180C210 262 ${x} 230 ${x} 300`} stroke={x === 210 ? blue : ink} />
      </g>
    ))}
    {["Leads", "Tasks", "Reports"].map((label, i) => (
      <Sheet key={label} x={32 + i * 130} y={42} w={96} h={48} r={14}>
        <text x="48" y="30" fontSize="16" fontWeight="600" textAnchor="middle" fill={ink}>
          {label}
        </text>
      </Sheet>
    ))}
    <circle cx="210" cy="184" r="74" fill={pale} />
    <circle cx="210" cy="184" r="74" fill="none" stroke={blue} strokeWidth="3" strokeDasharray="14 10" />
    <Sheet x={154} y={128} w={112} h={112} r={56}>
      <image href={mark} x="35" y="27" width="42" height="58" />
    </Sheet>
    {[80, 210, 340].map((x) => (
      <Sheet key={x} x={x - 46} y={290} w={92} h={62} r={16}>
        <Tick x={46} y={31} r={16} />
      </Sheet>
    ))}
  </>
);

const diagrams: Record<GtmGroupKey, { draw: () => ReactNode; about: string }> = {
  visibility: { draw: Visibility, about: "A search lens behind a number one Google result and an AI answer naming your brand" },
  growth: { draw: Growth, about: "An advert leading to a booked call, above rising bars" },
  studio: { draw: Studio, about: "A brand kit with logo, type and colours turning into a website and phone page that convert" },
  intelligence: { draw: Intelligence, about: "Leads, tasks and reports going through iPolygon and coming out done" },
};

/** Only pictures kept in public/media can be used, such as /media/person.png. */
const isCutout = (src: string) => /^\/media\/[\w-]+\.(png|webp|avif)$/i.test(src);

export function PillarVisual({ pillar, cutout }: { pillar: GtmGroupKey; cutout: string }) {
  const [broken, setBroken] = useState("");
  const { draw: Draw, about } = diagrams[pillar];
  const hasCutout = isCutout(cutout) && broken !== cutout;
  return (
    <div className="relative aspect-[420/440] h-full w-full round-24 border border-line bg-card shadow-[0_24px_64px_-28px_rgb(15_23_42/0.2)]">
      <svg
        viewBox="0 0 420 440"
        role={hasCutout ? undefined : "img"}
        aria-hidden={hasCutout || undefined}
        aria-label={hasCutout ? undefined : about}
        className="absolute inset-0 size-full overflow-visible font-sans"
      >
        <rect x="-12" y="272" width="444" height="116" rx="12" fill={blue} />
        {!hasCutout && <Draw />}
      </svg>
      {hasCutout && (
        <div className="absolute inset-x-[4%] top-[4%] bottom-[11.8%]">
          <Image src={cutout} alt="" fill sizes="420px" onError={() => setBroken(cutout)} className="object-contain object-bottom" />
        </div>
      )}
    </div>
  );
}
