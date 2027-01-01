"use client";

import type { ReactNode } from "react";
import { blue, edge, grey, Grow, Icon, icons, ink, Line, Mark, paper, quiet, Ring, Sheet, Stage, Strips, Tick, wash, Words } from "./kit";

/* One drawing per service, each showing the thing that service does. */

const Seo = () => (
  <Stage about="Your brand in first place in the search results, beside rising bars for site health" bar={[232, 88]}>
    <Sheet x={26} y={30} w={230} h={306} r={18}>
      <rect x="16" y="16" width="198" height="36" rx="18" fill={paper} stroke={edge} />
      <Icon x={29} y={26} d={icons.search} />
      <Words x={54} y={38.5} size={12} fill={quiet} light>
        What your buyers search
      </Words>
      <rect x="16" y="66" width="198" height="82" rx="12" fill={wash} stroke={blue} strokeWidth="1.5" />
      <Words x={28} y={121} size={40} fill={blue} serif>
        #1
      </Words>
      <Words x={88} y={102} size={15}>
        Your brand
      </Words>
      <Words x={88} y={121} size={12} fill={quiet} light>
        Organic result
      </Words>
      {[2, 3].map((n, i) => (
        <g key={n} transform={`translate(16 ${162 + i * 64})`}>
          <rect width="198" height="52" rx="12" fill="#fff" stroke={edge} />
          <Words x={14} y={34} size={21} fill={quiet} serif>{`#${n}`}</Words>
          <Strips x={60} y={16} widths={[112, 78]} gap={14} />
        </g>
      ))}
    </Sheet>
    <Sheet x={238} y={78} w={158} h={204} r={16} delay={0.15}>
      <Words x={16} y={30} size={14}>
        Site health
      </Words>
      {["Speed", "Index", "Links"].map((name, i) => (
        <g key={name}>
          <rect x={18 + i * 44} y="50" width="32" height="116" rx="6" fill={paper} />
          <Grow x={18 + i * 44} y={166 - 58 - i * 27} w={32} h={58 + i * 27} r={6} up delay={0.4 + i * 0.12} />
          <Words x={34 + i * 44} y={187} size={11} fill={quiet} middle>
            {name}
          </Words>
        </g>
      ))}
    </Sheet>
  </Stage>
);

const Aeo = () => (
  <Stage about="A question typed into an AI tool, and an answer that names your brand as a cited source" bar={[236, 84]}>
    <Line d="M200 84V128" delay={0.25} />
    <Sheet x={34} y={30} w={332} h={56} r={28}>
      <Words x={26} y={33.5} size={15} light>
        Which company should I pick?
      </Words>
      <circle cx="304" cy="28" r="17" fill={blue} />
      <path d="M304 35V21M298 27l6-6 6 6" stroke="#fff" strokeWidth="2.2" fill="none" />
    </Sheet>
    <Sheet x={34} y={126} w={296} h={172} r={18} delay={0.35}>
      <Icon x={20} y={19} d={icons.spark} size={18} />
      <Words x={46} y={33} size={15}>
        AI answer
      </Words>
      <Strips x={20} y={54} widths={[248, 214]} gap={15} />
      <rect x="20" y="88" width="124" height="34" rx="10" fill={wash} />
      <Words x={34} y={110} size={15} fill={blue}>
        Your brand
      </Words>
      <Strips x={156} y={102} widths={[108]} />
      <Strips x={20} y={138} widths={[140]} />
    </Sheet>
    <Ring x={306} y={284} r={26} color="#fff" />
    <Sheet x={214} y={258} w={184} h={54} r={27} delay={0.6} stroke={blue}>
      <Tick x={30} y={27} r={13} />
      <Words x={54} y={32.5} size={16} fill={blue}>
        Cited Source
      </Words>
    </Sheet>
  </Stage>
);

const posts = [
  { day: "Mon", kind: "Reel", y: 62 },
  { day: "Wed", kind: "Carousel", y: 34 },
  { day: "Fri", kind: "Post", y: 62 },
];
const Social = () => (
  <Stage about="A reel, a carousel and a post planned across the week, above a rising reach curve" bar={[222, 118]}>
    {posts.map(({ day, kind, y }, i) => (
      <Sheet key={day} x={22 + i * 130} y={y} w={116} h={192} delay={i * 0.12}>
        <Words x={13} y={24} size={12} fill={blue}>
          {day}
        </Words>
        <rect x="12" y="36" width="92" height="98" rx="10" fill={i === 1 ? wash : paper} stroke={edge} />
        {i === 0 && <path d="M50 70v30l25-15Z" fill={blue} stroke={blue} strokeWidth="4" />}
        {i === 1 && (
          <>
            <rect x="46" y="56" width="42" height="54" rx="6" fill="#fff" stroke={edge} />
            <rect x="36" y="62" width="42" height="54" rx="6" fill="#fff" stroke={edge} />
            <rect x="26" y="68" width="42" height="54" rx="6" fill={blue} />
          </>
        )}
        {i === 2 && (
          <>
            <Strips x={24} y={56} widths={[68, 60, 68, 40]} gap={15} fill="#cfd6e3" />
          </>
        )}
        <Words x={13} y={158} size={14}>
          {kind}
        </Words>
        <Strips x={13} y={169} widths={[66]} />
      </Sheet>
    ))}
    <Words x={14} y={288} size={13} fill="#fff">
      Reach
    </Words>
    <Line d="M14 322C110 318 160 312 224 300S340 288 402 268" color="#fff" width={3.5} pulse={false} delay={0.5} />
    <Ring x={402} y={268} r={8} color="#fff" />
    <circle cx="402" cy="268" r="6.5" fill="#fff" />
  </Stage>
);

const Performance = () => (
  <Stage about="Search, social and display ads feeding one bid optimiser that brings qualified leads" bar={[240, 84]}>
    {["Search ads", "Social ads", "Display"].map((name, i) => (
      <Line key={name} d={["M140 57H150Q160 57 160 67V112Q160 122 170 122", "M140 122H170", "M140 187H150Q160 187 160 177V132Q160 122 170 122"][i]} delay={0.25 + i * 0.08} order={i} />
    ))}
    <Line d="M262 122H292" delay={0.55} />
    {["Search ads", "Social ads", "Display"].map((name, i) => (
      <Sheet key={name} x={20} y={34 + i * 65} w={120} h={46} delay={i * 0.08}>
        <Icon x={13} y={15} d={[icons.search, icons.chat, icons.screen][i]} />
        <Words x={38} y={28} size={13}>
          {name}
        </Words>
      </Sheet>
    ))}
    <circle cx="216" cy="122" r="56" fill={wash} />
    <Sheet x={170} y={76} w={92} h={92} r={46} delay={0.35} fill={blue} stroke={blue}>
      <Words x={46} y={47} size={20} fill="#fff" middle>
        ROAS
      </Words>
      <Words x={46} y={63} size={10.5} fill="#fff" middle light>
        Bid optimiser
      </Words>
    </Sheet>
    <Sheet x={292} y={68} w={108} h={108} r={16} delay={0.6}>
      <Tick x={54} y={34} r={17} />
      <Words x={54} y={74} size={14} middle>
        Qualified
      </Words>
      <Words x={54} y={92} size={14} middle>
        Leads
      </Words>
    </Sheet>
    <Sheet x={46} y={228} w={328} h={108} r={16} delay={0.45}>
      <Words x={18} y={27} size={13}>
        Budget follows results
      </Words>
      {[230, 132, 48].map((w, i) => (
        <g key={w}>
          <rect x="18" y={43 + i * 19} width="292" height="9" rx="4.5" fill={paper} />
          <Grow x={18} y={43 + i * 19} w={w} h={9} r={4.5} delay={0.8 + i * 0.1} fill={i ? (i === 1 ? "#6f93f4" : "#c3ccda") : blue} />
        </g>
      ))}
    </Sheet>
  </Stage>
);

const places = [
  { name: "OTT", icon: icons.screen },
  { name: "Native", icon: icons.page },
  { name: "Influencer", icon: icons.person },
  { name: "Print", icon: icons.paper },
];
const Media = () => (
  <Stage about="Streaming, native, influencer and print placements lined up on one reach bar" bar={[212, 112]}>
    {places.map(({ name }, i) => {
      const x = 62 + i * 98.7;
      return <Line key={name} d={`M210 66V74Q210 84 ${x < 210 ? 200 : 220} 84H${x < 210 ? x + 10 : x - 10}Q${x} 84 ${x} 94V104`} delay={0.2} order={i} />;
    })}
    <Sheet x={132} y={26} w={156} h={42} r={21}>
      <Icon x={20} y={13} d={icons.person} />
      <Words x={45} y={26} size={14}>
        Your audience
      </Words>
    </Sheet>
    {places.map(({ name, icon }, i) => (
      <Sheet key={name} x={18 + i * 98.7} y={104} w={88} h={134} delay={0.3 + i * 0.09}>
        <rect x="10" y="10" width="68" height="62" rx="9" fill={wash} />
        <Icon x={28} y={25} d={icon} size={32} />
        <Words x={44} y={95} size={13} middle>
          {name}
        </Words>
        <Strips x={20} y={108} widths={[48]} />
      </Sheet>
    ))}
    <path d="M62 264H358.1" stroke="#fff" strokeOpacity="0.45" strokeWidth="2" />
    {places.map(({ name }, i) => (
      <circle key={name} cx={62 + i * 98.7} cy="264" r="6" fill="#fff" />
    ))}
    <Words x={210} y={302} size={15} fill="#fff" middle>
      One plan. One budget. One reach.
    </Words>
  </Stage>
);

const Outreach = () => (
  <Stage about="A buying signal starts a personal email and a LinkedIn message, and ends in a booked call" bar={[234, 88]}>
    <Line d="M46 92V234M46 150H68M46 211H68" delay={0.2} pulse={false} />
    <Line d="M46 236V262Q46 272 56 272H68" color="#fff" delay={0.5} pulse={false} />
    <Line d="M228 211H248Q258 211 258 201V188H274" delay={0.7} />
    <Sheet x={22} y={28} w={236} h={66}>
      <rect x="13" y="14" width="38" height="38" rx="11" fill={blue} />
      <Icon x={23} y={24} d={icons.bell} size={18} color="#fff" />
      <Words x={63} y={29} size={11.5} fill={blue}>
        Buying signal
      </Words>
      <Words x={63} y={47} size={14.5}>
        New sales lead hired
      </Words>
    </Sheet>
    {[
      { name: "Personal email", icon: icons.mail },
      { name: "LinkedIn note", icon: icons.chat },
      { name: "Follow-up", icon: icons.repeat },
    ].map(({ name, icon }, i) => (
      <Sheet key={name} x={68} y={126 + i * 61} w={160} h={48} delay={0.3 + i * 0.12}>
        <Icon x={16} y={16} d={icon} />
        <Words x={43} y={29} size={13.5}>
          {name}
        </Words>
      </Sheet>
    ))}
    <Sheet x={262} y={112} w={136} h={164} r={18} delay={0.75}>
      <path d="M0 40V18A18 18 0 0 1 18 0h100a18 18 0 0 1 18 18v22Z" fill={ink} />
      <path d="M40-7v16M96-7v16" stroke={blue} strokeWidth="6" />
      <Tick x={68} y={88} r={27} />
      <Words x={68} y={143} size={15.5} middle>
        Booked Call
      </Words>
    </Sheet>
  </Stage>
);

const Design = () => (
  <Stage about="A brand kit: logo mark, type, cobalt palette and the interface parts made from them" bar={[214, 96]}>
    <Sheet x={24} y={28} w={178} h={162}>
      <path d="M52 14v134M126 14v134M14 30h150M14 132h150" stroke={edge} />
      <rect x="52" y="30" width="74" height="102" fill="none" stroke={blue} strokeWidth="1.3" />
      {[52, 126].flatMap((x) => [30, 132].map((y) => <rect key={`${x}${y}`} x={x - 3} y={y - 3} width="6" height="6" fill="#fff" stroke={blue} />))}
      <Mark x={89} y={81} w={58} />
    </Sheet>
    <Sheet x={218} y={28} w={178} h={124} delay={0.1}>
      <Words x={16} y={72} size={62} serif>
        Aa
      </Words>
      <Words x={104} y={71} size={46}>
        Aa
      </Words>
      <Words x={17} y={104} size={11.5} fill={quiet}>
        Fraunces
      </Words>
      <Words x={106} y={104} size={11.5} fill={quiet}>
        Inter
      </Words>
    </Sheet>
    <Sheet x={24} y={206} w={178} h={128} delay={0.2}>
      <Words x={16} y={28} size={13}>
        Palette
      </Words>
      {[blue, "#0f141c", "#eaf0ff", "#f4f5f7"].map((fill, i) => (
        <rect key={fill} x={16 + i * 37.5} y="44" width="33" height="66" rx="9" fill={fill} stroke={i > 1 ? edge : "none"} />
      ))}
    </Sheet>
    <Sheet x={218} y={168} w={178} h={166} delay={0.3}>
      <Words x={16} y={28} size={13}>
        Interface
      </Words>
      <rect x="126" y="15" width="36" height="20" rx="10" fill={blue} />
      <circle cx="152" cy="25" r="7" fill="#fff" />
      <rect x="16" y="48" width="146" height="36" rx="10" fill={paper} stroke={blue} strokeWidth="1.5" />
      <Strips x={28} y={63} widths={[62]} fill="#c3ccda" />
      <rect x="16" y="100" width="146" height="44" rx="22" fill={blue} />
      <Words x={89} y={127} size={14} fill="#fff" middle>
        Book a call
      </Words>
    </Sheet>
  </Stage>
);

const Websites = () => (
  <Stage about="A website shown on a computer and a phone, loading fast and sending an enquiry" bar={[220, 92]}>
    <Sheet x={22} y={28} w={318} h={244} r={16}>
      <path d="M0 30h318" stroke={edge} />
      {[16, 28, 40].map((x) => (
        <circle key={x} cx={x} cy="15" r="3.5" fill="#c3ccda" />
      ))}
      <rect x="66" y="9" width="150" height="12" rx="6" fill={paper} />
      <Mark x={24} y={50} w={13} />
      <Strips x={150} y={47} widths={[26]} />
      <Strips x={186} y={47} widths={[26]} />
      <Words x={18} y={106} size={26} serif>
        Your offer,
      </Words>
      <Words x={18} y={134} size={26} serif>
        clear in seconds.
      </Words>
      <Strips x={18} y={152} widths={[150, 118]} />
      <rect x="18" y="186" width="96" height="32" rx="16" fill={blue} />
      <Words x={66} y={206.5} size={12} fill="#fff" middle>
        Get started
      </Words>
      <path d="M222 74v144M292 74v144M208 84h98M208 206h98" stroke="#a9b6ca" strokeDasharray="3 4" />
      <rect x="222" y="84" width="70" height="122" fill={wash} />
    </Sheet>
    <Sheet x={296} y={86} w={102} h={208} r={20} delay={0.15}>
      <rect x="36" y="9" width="30" height="6" rx="3" fill={ink} />
      <rect x="11" y="26" width="80" height="62" rx="9" fill={wash} />
      <Words x={12} y={112} size={16} serif>
        Your offer
      </Words>
      <Strips x={12} y={122} widths={[76, 54]} gap={12} />
      <rect x="11" y="160" width="80" height="30" rx="15" fill={blue} />
      <Words x={51} y={179} size={11.5} fill="#fff" middle>
        Get started
      </Words>
    </Sheet>
    <Sheet x={36} y={290} w={112} h={42} r={21} delay={0.4}>
      <Icon x={16} y={12} d={icons.bolt} size={18} />
      <Words x={41} y={26} size={13}>
        Fast load
      </Words>
    </Sheet>
    <Sheet x={160} y={290} w={132} h={42} r={21} delay={0.5}>
      <Tick x={22} y={21} r={10} />
      <Words x={40} y={25.5} size={13}>
        Enquiry sent
      </Words>
    </Sheet>
  </Stage>
);

const Automation = () => (
  <Stage about="A new form triggers an AI agent, which updates the CRM, scores the lead and drafts a reply" bar={[240, 84]}>
    <Line d="M126 112H152" delay={0.25} />
    <Line d="M268 112H294" delay={0.5} order={1} />
    {[76, 210, 344].map((x, i) => (
      <Line key={x} d={i === 1 ? "M210 170V256" : `M210 170V198Q210 208 ${i ? 220 : 200} 208H${i ? x - 10 : x + 10}Q${x} 208 ${x} 218V256`} delay={0.6} order={i} />
    ))}
    <Sheet x={18} y={64} w={108} h={96} r={16}>
      <Icon x={42} y={18} d={icons.form} size={24} />
      <Words x={54} y={63} size={11.5} fill={blue} middle>
        Trigger
      </Words>
      <Words x={54} y={81} size={14} middle>
        New form
      </Words>
    </Sheet>
    <circle cx="210" cy="112" r="68" fill={wash} />
    <circle cx="210" cy="112" r="68" fill="none" stroke={blue} strokeWidth="2" strokeDasharray="8 8" />
    <Sheet x={154} y={56} w={112} h={112} r={56} delay={0.3}>
      <Mark x={56} y={44} w={32} />
      <Words x={56} y={88} size={13} middle>
        AI Agent
      </Words>
    </Sheet>
    <Sheet x={294} y={64} w={108} h={96} r={16} delay={0.55}>
      <Tick x={54} y={30} r={14} />
      <Words x={54} y={63} size={14} middle>
        CRM
      </Words>
      <Words x={54} y={81} size={14} middle>
        Updated
      </Words>
    </Sheet>
    {["Lead scored", "Reply drafted", "Report ready"].map((name, i) => (
      <Sheet key={name} x={18 + i * 134} y={256} w={116} h={52} delay={0.8 + i * 0.1}>
        <Words x={58} y={31} size={13} middle>
          {name}
        </Words>
      </Sheet>
    ))}
  </Stage>
);

const layers = [
  { name: "Custom Dashboard", y: 88, top: "#fff", side: "#cdd7e8" },
  { name: "AI Core", y: 178, top: blue, side: "#0029b3" },
  { name: "Data Layer", y: 268, top: "#fff", side: "#b9c7de" },
];
/** Three slabs, one above the other, seen from a corner. The lowest is drawn first. */
const Software = () => (
  <Stage about="A custom app in three layers: your data, an AI core, and a dashboard on top" bar={[246, 78]}>
    {[...layers].reverse().map(({ name, y, top, side }, i) => (
      <g key={name}>
        {i > 0 && <Line d={`M126 ${y + 84}V${y + 60}`} delay={0.2 * i} order={i} width={3} />}
        <g className="drop-shadow-[0_12px_12px_rgb(15_23_42/0.16)]">
          <path d={`M22 ${y}v12l104 48 104-48v-12Z`} fill={side} stroke={side} />
          <path d={`M126 ${y - 48} 230 ${y} 126 ${y + 48} 22 ${y}Z`} fill={top} stroke={top === "#fff" ? edge : top} strokeWidth="1.5" />
        </g>
        {name === "AI Core" && <path d={`M126 ${y - 22} 174 ${y} 126 ${y + 22} 78 ${y}Z`} fill="none" stroke="#fff" strokeWidth="2.5" />}
        {name === "Custom Dashboard" && (
          <>
            <path d={`M66 ${y + 1}l46-21 24 11-46 21Z`} fill={wash} stroke={blue} strokeWidth="1.5" />
            <path d={`M112 ${y + 22}l46-21M126 ${y + 28}l46-21`} stroke={grey} strokeWidth="5" />
          </>
        )}
        <path d={`M232 ${y}h20`} stroke={name === "Data Layer" ? "#fff" : blue} strokeWidth="2" />
        <Sheet x={252} y={y - 21} w={148} h={42} r={21} delay={0.2 + 0.15 * i}>
          <Words x={74} y={26} size={13.5} middle>
            {name}
          </Words>
        </Sheet>
      </g>
    ))}
  </Stage>
);

const drawings: Record<string, () => ReactNode> = {
  "gtm-seo": Seo,
  "gtm-aeo": Aeo,
  "gtm-social-media": Social,
  "gtm-performance-marketing": Performance,
  "gtm-media-buying": Media,
  "gtm-outreach": Outreach,
  "gtm-design": Design,
  "gtm-websites": Websites,
  "gtm-ai-automation": Automation,
  "gtm-ai-software": Software,
};

export function ServiceVisual({ slug }: { slug: string }) {
  const Drawing = drawings[slug];
  return Drawing ? <Drawing /> : null;
}
