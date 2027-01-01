import type { ReactNode } from "react";
import { gtmGroups } from "@/lib/gtm-services";
import type { MenuKey } from "./links";

const blue = "var(--color-accent)";
const soft = "var(--color-accent-soft)";
const faint = "rgb(255 255 255 / 0.16)";
const mark = "/images/ipolygon-mark-white.webp";

const Label = ({ x, y, children }: { x: number; y: number; children: ReactNode }) => (
  <text x={x} y={y} fontSize="14" fontWeight="600" fill="#fff" textAnchor="middle">
    {children}
  </text>
);
const Hub = ({ x, y, r = 40 }: { x: number; y: number; r?: number }) => (
  <>
    <circle cx={x} cy={y} r={r + 14} fill="none" stroke={soft} strokeDasharray="4 6" />
    <circle cx={x} cy={y} r={r} fill={blue} />
    <image href={mark} x={x - r * 0.4} y={y - r * 0.55} width={r * 0.8} height={r * 1.1} />
  </>
);

/** Four pillars around one centre. */
const Home = () => (
  <>
    {gtmGroups.map((g, i) => {
      const x = i % 2 ? 392 : 88;
      const y = i < 2 ? 66 : 194;
      return (
        <g key={g.key}>
          <path d={`M${x} ${y}H${i % 2 ? 300 : 180}L240 130`} stroke={soft} strokeWidth="2" fill="none" />
          <rect x={x - 62} y={y - 24} width="124" height="48" rx="14" fill="#1b2433" stroke={faint} />
          <Label x={x} y={y + 5}>
            {g.short}
          </Label>
        </g>
      );
    })}
    <Hub x={240} y={130} />
  </>
);

const About = () => (
  <>
    {[60, 107, 154, 201].map((y) => (
      <g key={y}>
        <path d={`M96 ${y}C190 ${y} 190 130 300 130`} stroke={soft} strokeWidth="2" fill="none" />
        <circle cx="96" cy={y} r="8" fill="#1b2433" stroke={soft} strokeWidth="2" />
      </g>
    ))}
    <Hub x={330} y={130} />
    <Label x={96} y={238}>
      2017
    </Label>
    <Label x={330} y={238}>
      Today
    </Label>
  </>
);

/** One column for each pillar, one tile for each of its services. */
const Services = () => (
  <>
    <rect x="28" y="206" width="424" height="8" rx="4" fill={blue} />
    {gtmGroups.map((g, i) => (
      <g key={g.key}>
        {g.services.map((s, n) => (
          <rect key={s.slug} x={44 + i * 104} y={158 - n * 50} width="80" height="40" rx="11" fill={n ? "#1b2433" : blue} stroke={n ? faint : blue} />
        ))}
        <Label x={84 + i * 104} y={238}>
          {g.short}
        </Label>
      </g>
    ))}
  </>
);

const Contact = () => (
  <>
    <path d="M190 130H300" stroke={soft} strokeWidth="2" strokeDasharray="2 8" />
    <rect x="66" y="82" width="130" height="96" rx="16" fill="#1b2433" stroke={faint} strokeWidth="1.5" />
    <path d="m84 102 47 36 47-36" stroke="#fff" strokeWidth="3" fill="none" />
    <Hub x={350} y={130} />
  </>
);

const drawings: Record<MenuKey, () => ReactNode> = { home: Home, about: About, services: Services, contact: Contact };

/** What the menu shows beside each page name. */
export function MenuVisual({ page }: { page: MenuKey }) {
  const Drawing = drawings[page];
  return (
    <svg viewBox="0 0 480 260" aria-hidden className="size-full font-sans" strokeLinecap="round" strokeLinejoin="round">
      <Drawing />
    </svg>
  );
}
