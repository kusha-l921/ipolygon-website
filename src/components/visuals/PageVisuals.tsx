"use client";

import { blue, edge, ink, Line, Mark, paper, Ring, Sheet, Stage, Tick, wash, Words } from "./kit";

const channels = [
  { name: "SEO", x: 20, y: 34, tilt: -7 },
  { name: "Ads", x: 74, y: 88, tilt: 6 },
  { name: "Design", x: 18, y: 142, tilt: 5 },
  { name: "Web", x: 82, y: 196, tilt: -6 },
];

/** From separate channels in 2017 to one team with four connected parts today. */
export const TimelineVisual = () => (
  <Stage about="From separate channels in 2017 to one connected Go-To-Market engine with four pillars today" height={376} bar={[266, 74]}>
    {channels.map(({ name, x, y }, i) => (
      <Line key={name} d={`M${x + 88} ${y + 21}C205 ${y + 21} 190 146 226 146`} delay={0.3 + i * 0.08} order={i} />
    ))}
    {channels.map(({ name, x, y, tilt }, i) => (
      <Sheet key={name} x={x} y={y} w={88} h={42} tilt={tilt} delay={i * 0.08}>
        <Words x={44} y={26} size={14} middle>
          {name}
        </Words>
      </Sheet>
    ))}
    <Sheet x={226} y={28} w={172} h={218} r={18} delay={0.6}>
      <rect x="16" y="16" width="44" height="44" rx="12" fill={wash} />
      <Mark x={38} y={38} w={20} />
      <Words x={71} y={43} size={15}>
        One engine
      </Words>
      <path d="M16 74h140" stroke={edge} />
      {["Visibility", "Growth", "Studio", "Intelligence"].map((name, i) => (
        <g key={name}>
          <Words x={16} y={102 + i * 31} size={14}>
            {name}
          </Words>
          <Tick x={147} y={97 + i * 31} />
        </g>
      ))}
    </Sheet>
    <Words x={18} y={312} size={28} fill="#fff" serif>
      2017
    </Words>
    <path d="M96 303H308" stroke="#fff" strokeOpacity="0.4" strokeWidth="2" />
    <Line d="M96 303H308" color="#fff" pulse={false} delay={0.5} />
    <circle cx="96" cy="303" r="5" fill="#fff" />
    <Ring x={308} y={303} r={8} color="#fff" />
    <circle cx="308" cy="303" r="6" fill="#fff" />
    <Words x={332} y={312} size={28} fill="#fff" serif>
      Today
    </Words>
  </Stage>
);

/** City blocks in plain shapes, with a pin on ours. A picture of the idea, not a map to follow. */
export const PlaceVisual = () => (
  <Stage about="A pin on Bandra Kurla Complex, Mumbai" height={300}>
    <clipPath id="place-edge">
      <rect width="420" height="300" rx="22" />
    </clipPath>
    <g clipPath="url(#place-edge)">
      <g transform="rotate(-14 210 150)">
        {[-60, 30, 120, 210, 300].flatMap((y, row) =>
          [-80, 20, 120, 220, 320, 420].map((x, col) => {
            const ours = row === 2 && col === 2;
            return <rect key={`${x}${y}`} x={x + (row % 2) * 24} y={y} width={(row + col) % 3 ? 84 : 60} height="72" rx="10" fill={ours ? wash : paper} stroke={ours ? blue : edge} />;
          }),
        )}
      </g>
      <path d="M-10 262C90 208 130 236 214 214S350 120 440 128" stroke="#fff" strokeWidth="20" fill="none" />
      <path d="M-10 262C90 208 130 236 214 214S350 120 440 128" stroke={blue} strokeWidth="3" strokeDasharray="1 9" fill="none" />
    </g>
    <Ring x={178} y={174} r={20} />
    <Sheet x={148} y={80} w={60} h={60} r={30} fill={blue} stroke={blue}>
      <path d="M14 52 30 86 46 52Z" fill={blue} />
      <circle cx="30" cy="30" r="19" fill="#fff" />
      <Mark x={30} y={30} w={15} />
    </Sheet>
    <Sheet x={222} y={62} w={156} h={52} r={14} delay={0.2}>
      <Words x={16} y={23} size={14}>
        WeWork BKC
      </Words>
      <Words x={16} y={40} size={12} fill="var(--color-muted)" light>
        Mumbai 400051
      </Words>
    </Sheet>
  </Stage>
);

/** A beam that stops half way. */
export const LostVisual = () => (
  <Stage about="A line that breaks off before it reaches its page" height={300} bar={[196, 64]}>
    <Line d="M112 118H176" delay={0.2} />
    <path d="M244 118H308" stroke="#a9b6ca" strokeWidth="2.2" strokeDasharray="4 8" />
    <Sheet x={24} y={76} w={88} h={84} r={18}>
      <Mark x={44} y={42} w={32} />
    </Sheet>
    <circle cx="210" cy="118" r="24" fill="#fff" stroke={ink} strokeWidth="2" />
    <path d="m202 110 16 16M218 110l-16 16" stroke={ink} strokeWidth="2.6" />
    <Sheet x={308} y={56} w={88} h={124} delay={0.2}>
      <Words x={44} y={74} size={34} fill={blue} middle serif>
        404
      </Words>
    </Sheet>
  </Stage>
);
