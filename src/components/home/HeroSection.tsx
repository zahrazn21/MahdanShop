import Image from "next/image";
import Link from "next/link";
import { Fragment } from "react";
import HeroDecor from "./HeroDecor";
import BackgroundStars from "@/src/shared/ui/BackgroundStars";
import MobileHero from "./MobileHero";

const W = 1400;
const H = 600;
const x = (v: number) => `${((v - 90) / W) * 100}%`;
const y = (v: number) => `${(v / H) * 100}%`;
const w = (v: number) => `${(v / W) * 100}%`;

const steps = [
  {
    src: "/images/item3.webp",
    left: 620,
    top: 80,
    size: 228,
    label: "لوازم تحریر",
    title: "۱. شروع روز با یادداشت‌های قشنگ 🌸",
    titleX: 733,
    titleY: 40,
  },
  {
    src: "/images/item2.webp",
    left: 918,
    top: 55,
    size: 220,
    label: "آرایشی و مراقبت پوستی",
    title: "۲. روتین زیبایی و خوددوستی 💄",
    titleX: 1028,
    titleY: 14,
  },
  {
    src: "/images/item7.webp",
    left: 935,
    top: 330,
    size: 232,
    label: "اکسسوری",
    title: "۳. اکسسوری و جزئیات کیوت 🎀",
    titleX: 815,
    titleY: 530,
  },
  {
    src: "/images/item4.webp",
    left: 1180,
    top: 115,
    size: 285,
    label: "کیوتی جات",
    title: "۴. حس خوب و دوست‌های بغلی 🧸",
    titleX: 1322,
    titleY: 76,
  },
];

const roads = [
  "M846 185 C875 185 885 165 908 165",
  "M955 250 C930 310 835 320 838 390 C842 455 885 455 920 455",
  "M1132 200 C1175 245 1140 300 1100 332",
  "M1162 420 C1190 418 1200 395 1215 378",
  "M1308 425 C1305 490 1325 500 1350 500",
];

const roadStars: [number, number, number][] = [
  [884, 105, 34],
  [898, 252, 26],
  [800, 405, 34],
  [860, 480, 30],
  [1165, 175, 28],
  [1160, 350, 28],
];

const whiteBorder =
  "filter-[drop-shadow(3px_0_0_white)_drop-shadow(-3px_0_0_white)_drop-shadow(0_3px_0_white)_drop-shadow(0_-3px_0_white)]";

const shape =
  "mask-[url(/images/hero1.webp)] mask-contain mask-center mask-no-repeat";

const maskClass = `object-cover bg-white ${shape}`;

const background = {
  backgroundImage: [
    "radial-gradient(circle, rgba(244,114,182,0.28) 2px, transparent 2.5px)",
    "radial-gradient(ellipse 35% 55% at 20% 45%, rgba(255,255,255,0.95), transparent)",
    "radial-gradient(ellipse 30% 50% at 62% 20%, rgba(255,255,255,0.8), transparent)",
    "radial-gradient(ellipse 30% 45% at 85% 85%, rgba(255,255,255,0.75), transparent)",
    "linear-gradient(135deg, #fde7f1 0%, #fbd3e6 50%, #fde4ef 100%)",
  ].join(","),
  backgroundSize: "18px 18px, 100% 100%, 100% 100%, 100% 100%, 100% 100%",
};
// // پس‌زمینه‌ی چهارخانه فقط برای هیرو
const checker =
  "bg-white/50 bg-[conic-gradient(#fbd5e7_25%,transparent_0_50%,#fbd5e7_0_75%,transparent_0)] bg-size-[156px_156px]";

  const stars = [
  [18, 22, 18],
  [30, 12, 12],
  [72, 16, 22],
  [84, 34, 14],
  [12, 48, 14],
  [88, 58, 20],
  [20, 76, 22],
  [36, 88, 14],
  [66, 86, 18],
  [80, 74, 12],
  [50, 8, 16],
  [10, 62, 10],
  [62, 26, 10],
  [28, 34, 10],
];

const ringColors =
  "bg-[conic-gradient(#ffffff,#ec4899,#ffffff,#f472b6,#ffffff,#ec4899,#ffffff)]";

function MainPhoto({ src }: { src: string }) {
  return (
    <div className="relative size-full">
      <div className={`absolute -inset-[3%] ${shape}`}>
        <div className="size-full overflow-hidden mask-[conic-gradient(from_180deg,black_var(--sweep),transparent_0)] transition-[--sweep] duration-2500 ease-in-out group-hover:[--sweep:360deg]">
          <div
            className={`size-full scale-150 animate-spin [animation-duration:8s] ${ringColors}`}
          />
        </div>
      </div>
      <div className={`relative size-full ${whiteBorder}`}>
        <Image
          src={src}
          alt="Mahdan Shop"
          fill
          priority
          sizes="46vw"
          className={maskClass}
        />
      </div>
      <div
        className={`pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100 ${shape}`}
      >
        {stars.map(([left, top, size], i) => (
          <span
            key={i}
            className="absolute animate-twinkle text-white [text-shadow:0_0_4px_#fff,0_0_10px_#fff,0_0_18px_#ec4899]"
            style={{
              left: `${left}%`,
              top: `${top}%`,
              fontSize: size,
              animationDelay: `${-i * 0.23}s`,
            }}
          >
            ✦
          </span>
        ))}
      </div>

      <Link
        href="/products"
        className="group/btn absolute left-1/2 top-[77%] h-[12%] w-[48%] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-full p-1 shadow-lg shadow-pink-400/50 transition-shadow duration-300 hover:shadow-[0_0_25px_#ec4899]"
      >
        <span
          className={`absolute left-1/2 top-1/2 aspect-square w-[110%] -translate-x-1/2 -translate-y-1/2 animate-spin [animation-duration:4s] ${ringColors}`}
        />

        <span
          dir="rtl"
          className="relative flex size-full items-center justify-center gap-2 overflow-hidden rounded-full bg-pink-500 text-[clamp(14px,1.3vw,22px)] font-black text-white transition-colors duration-300 group-hover/btn:bg-pink-600"
        >
          مشاهده محصولات
          <span className="transition-transform duration-300 group-hover/btn:-translate-x-2">
            ←
          </span>
          <span className="absolute inset-0 -translate-x-full bg-linear-to-r from-transparent via-white/60 to-transparent group-hover/btn:translate-x-full group-hover/btn:transition-transform group-hover/btn:duration-700" />
        </span>
      </Link>
    </div>
  );
}

function Roads() {
  return (
    <svg
      aria-hidden
      viewBox={`90 0 ${W} ${H}`}
      className="pointer-events-none absolute inset-0 size-full overflow-visible"
      fill="none"
      strokeLinecap="round"
    >
      <defs>
        <linearGradient
          id="road"
          gradientUnits="userSpaceOnUse"
          x1="820"
          y1="100"
          x2="1400"
          y2="500"
        >
          <stop offset="0" stopColor="#bfdbfe" />
          <stop offset="0.5" stopColor="#c4b5fd" />
          <stop offset="1" stopColor="#f9a8d4" />
        </linearGradient>
        <marker
          id="arrow"
          markerUnits="userSpaceOnUse"
          markerWidth="34"
          markerHeight="34"
          refX="8"
          refY="17"
          orient="auto"
        >
          <path d="M4 3 L32 17 L4 31 Z" fill="#c4b5fd" />
        </marker>
      </defs>

      <path
        d="M905 300 C830 325 778 400 815 455 C835 485 870 482 900 472"
        stroke="#f472b6"
        strokeWidth="2.5"
        strokeDasharray="8 9"
      />

      {roads.map((d) => (
        <g key={d}>
          <path
            d={d}
            stroke="url(#road)"
            strokeWidth="15"
            markerEnd="url(#arrow)"
          />
          <path d={d} stroke="white" strokeWidth="2.5" strokeDasharray="9 11" />
        </g>
      ))}
    </svg>
  );
}

function CornerCloud({ className }: { className: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 300 180"
      className={`pointer-events-none absolute bottom-0 w-[22%] blur-[1px] mask-[linear-gradient(to_bottom,black_45%,transparent)] ${className}`}
    >
      <g className="fill-white opacity-60">
        <circle cx="10" cy="75" r="55" />
        <circle cx="90" cy="115" r="50" />
        <circle cx="165" cy="140" r="45" />
        <circle cx="235" cy="165" r="38" />
      </g>
      <g className="fill-white">
        <circle cx="0" cy="120" r="55" />
        <circle cx="62" cy="135" r="42" />
        <circle cx="118" cy="160" r="46" />
        <circle cx="185" cy="178" r="34" />
        <rect x="0" y="130" width="185" height="50" />
      </g>
    </svg>
  );
}
export default function HeroSection() {
  return (
    <section className="relative isolate overflow-x-clip px-4 pb-16 pt-2 md:pt-4">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 mask-[linear-gradient(to_bottom,black_65%,transparent)]"
        style={background}
      />
      <BackgroundStars />
      <HeroDecor />

      <CornerCloud className="left-0" />
      <CornerCloud className="right-0 -scale-x-100" />
      <MobileHero main={<MainPhoto src="/images/Mahdan4.webp" />} />
      <div className="@container relative mx-auto hidden aspect-1400/600 w-[min(100%,86rem)] md:block">
        {" "}
        <Roads />
        <div
          className="group absolute aspect-square animate-float"
          style={{ left: x(104), top: y(50), width: w(485) }}
        >
          <MainPhoto src="/images/Mahdan4.webp" />
        </div>
        {steps.map(
          ({ src, left, top, size, label, title, titleX, titleY }, index) => (
            <Fragment key={src}>
              <p
                dir="rtl"
                className="absolute -translate-x-1/2 whitespace-nowrap text-[1.25cqw] font-black text-[#6b2d45]"
                style={{ left: x(titleX), top: y(titleY) }}
              >
                {title}
              </p>

              <div
                className="group absolute aspect-square animate-float hover:z-10"
                style={{
                  left: x(left),
                  top: y(top),
                  width: w(size),
                  animationDelay: `${-index * 0.8}s`,
                  animationDuration: `${5 + (index % 3)}s`,
                }}
              >
                <div
                  className={`relative size-full transition-[translate] duration-300 group-hover:-translate-y-2 ${whiteBorder}`}
                >
                  <Image
                    src={src}
                    alt={label}
                    fill
                    sizes="20vw"
                    className={maskClass}
                  />
                </div>
                <span
                  dir="rtl"
                  className="absolute -bottom-[4%] left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border-2 border-white bg-pink-500 px-[1cqw] py-[0.25cqw] text-[1.1cqw] font-bold text-white shadow-lg shadow-pink-300"
                >
                  {label}
                </span>
              </div>
            </Fragment>
          ),
        )}
        {roadStars.map(([px, py, size], i) => (
          <span
            key={i}
            aria-hidden
            className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 animate-twinkle text-amber-300 [text-shadow:0_0_6px_white]"
            style={{
              left: x(px),
              top: y(py),
              fontSize: `${(size / W) * 100}cqw`,
              animationDelay: `${-i * 0.3}s`,
            }}
          >
            ★
          </span>
        ))}
        <div
          dir="rtl"
          className="absolute flex -translate-x-1/2 flex-col items-center whitespace-nowrap font-black text-[#6b2d45]"
          style={{ left: x(1410), top: y(452) }}
        >
          <Image
            alt="جعبه‌ی کادو"
            src="/images/gift.webp"
            width={70}
            height={70}
            className="animate-float w-[6.5cqw] h-auto rotate-6 leading-none"
          />
          <span className="mt-[0.5cqw] text-[1.15cqw]">
            پک رویاییت رو بساز ✨
          </span>
        </div>
      </div>
    </section>
  );
}
