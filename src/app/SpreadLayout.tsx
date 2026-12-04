import { useEffect, useRef, useState } from "react";
import type { Locale } from "./copy";

type Position = { x: number; y: number; rotation?: number };
type Spread = {
  id: string;
  name: string;
  cardCount: number;
  labels: string[];
  layout?: { type: "flex" | "absolute"; positions: Position[] | null };
};

type IconCard = { x: number; y: number; w: number; h: number; rotate?: number };

function cardsFor(spread: Spread): IconCard[] {
  if (spread.layout?.type === "absolute" && spread.layout.positions?.length) {
    const positions = spread.layout.positions;
    const xs = positions.map(({ x }) => x);
    const ys = positions.map(({ y }) => y);
    const minX = Math.min(...xs);
    const maxX = Math.max(...xs);
    const minY = Math.min(...ys);
    const maxY = Math.max(...ys);
    const pad = 2.5;
    const width = 24 - pad * 2;
    const height = 24 - pad * 2;
    const w = 3.8;
    const h = 5.8;

    return positions.map((position) => {
      const cx = pad + ((position.x - minX) / (maxX - minX || 1)) * width;
      const cy = pad + ((position.y - minY) / (maxY - minY || 1)) * height;
      return { x: cx - w / 2, y: cy - h / 2, w, h, rotate: position.rotation };
    });
  }

  const count = spread.cardCount;
  const w = count <= 1 ? 5 : count <= 4 ? 4 : count <= 7 ? 3 : 2.4;
  const gap = count >= 10 ? 0.6 : 1;
  const h = Math.min(8, Math.max(4.5, w * 1.55));
  const startX = (24 - (count * w + Math.max(0, count - 1) * gap)) / 2;
  const y = (24 - h) / 2;
  return Array.from({ length: count }, (_, index) => ({ x: startX + index * (w + gap), y, w, h }));
}

function positionLabel(label: string, index: number) {
  return label.replace(new RegExp(`^${index + 1}\\.\\s*`), "");
}

// Each numbered card reveals its position label on hover, keyboard focus or tap.
// The label is an absolutely positioned overlay, so it never shifts the layout.
function SpreadDiagram({ spread, locale }: { spread: Spread; locale: Locale }) {
  const cards = cardsFor(spread);
  const [active, setActive] = useState<number | null>(null);
  const press = useRef<{ pointerType: string; wasActive: boolean } | null>(null);
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (active === null) return;
    const dismiss = (event: PointerEvent) => {
      if (!root.current?.contains(event.target as Node)) setActive(null);
    };
    document.addEventListener("pointerdown", dismiss);
    return () => document.removeEventListener("pointerdown", dismiss);
  }, [active]);

  const card = active === null ? null : cards[active];
  const cx = card ? ((card.x + card.w / 2) / 24) * 100 : 0;
  const top = card ? (card.y / 24) * 100 : 0;
  const bottom = card ? ((card.y + card.h) / 24) * 100 : 0;
  const below = top < 30;
  const align = cx < 30 ? "left" : cx > 70 ? "right" : "center";

  return (
    <div ref={root} className="relative mx-auto my-6 size-36">
      <svg viewBox="0 0 24 24" role="list" aria-label={locale === "zh-CN" ? `${spread.name}：按抽牌顺序排列的位置` : `${spread.name} positions in draw order`} className="size-full overflow-visible transition-[filter] duration-500 group-hover:drop-shadow-[0_0_10px_rgba(255,255,255,0.18)]">
        {cards.map((item, index) => {
          const label = positionLabel(spread.labels[index] ?? "", index);
          return (
            <g
              key={index}
              role="listitem"
              tabIndex={0}
              aria-label={`${index + 1}. ${label}`}
              className="cursor-pointer outline-none"
              onPointerEnter={(event) => { if (event.pointerType === "mouse") setActive(index); }}
              onPointerLeave={(event) => {
                if (event.pointerType === "mouse" && document.activeElement !== event.currentTarget) setActive((value) => (value === index ? null : value));
              }}
              onPointerDown={(event) => { press.current = { pointerType: event.pointerType, wasActive: active === index }; }}
              onClick={() => {
                const current = press.current;
                press.current = null;
                if (current && current.pointerType !== "mouse") setActive(current.wasActive ? null : index);
                else setActive(index);
              }}
              onFocus={() => setActive(index)}
              onBlur={() => setActive((value) => (value === index ? null : value))}
              onKeyDown={(event) => { if (event.key === "Escape") setActive(null); }}
            >
              <rect x={item.x} y={item.y} width={item.w} height={item.h} rx="0.9" ry="0.9" transform={item.rotate ? `rotate(${item.rotate} ${item.x + item.w / 2} ${item.y + item.h / 2})` : undefined} strokeWidth="0.35" className={active === index ? "fill-white stroke-white" : "fill-white/70 stroke-transparent transition-[fill] duration-500 group-hover:fill-white/95"} />
              <text x={item.x + item.w / 2} y={item.y + item.h / 2 + .65} textAnchor="middle" fill="#030308" fontFamily="Jost, ui-sans-serif, sans-serif" fontWeight="500" fontSize="1.8" className="pointer-events-none select-none">{index + 1}</text>
            </g>
          );
        })}
      </svg>
      {card && active !== null && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute z-20 w-max max-w-[min(11rem,calc(100vw-3rem))] border border-white/20 bg-[#030308]/95 px-2.5 py-1.5 text-[12px] font-light leading-4 text-white shadow-[0_8px_24px_rgba(0,0,0,0.6)]"
          style={{
            left: `${cx}%`,
            ...(below ? { top: `calc(${bottom}% + 6px)` } : { bottom: `calc(${100 - top}% + 6px)` }),
            transform: align === "left" ? "translateX(-14px)" : align === "right" ? "translateX(calc(-100% + 14px))" : "translateX(-50%)",
          }}
        >
          <span className="mr-1.5 font-mono text-[10px] text-white/50">{String(active + 1).padStart(2, "0")}</span>
          {positionLabel(spread.labels[active] ?? "", active)}
        </div>
      )}
    </div>
  );
}

export default function SpreadLayout({ spread, locale }: { spread: Spread; locale: Locale }) {
  return (
    <article className="group flex flex-col border border-white/10 p-4 transition-colors duration-500 hover:border-white/30 sm:p-5">
      <div className="flex items-baseline justify-between gap-3">
        <h3 className="font-cinzel text-[14px] tracking-[0.08em] text-white/90">{spread.name}</h3>
        <span className="shrink-0 text-[12px] font-light tracking-wide text-neutral-400">{spread.cardCount} {locale === "zh-CN" ? "张牌" : spread.cardCount === 1 ? "card" : "cards"}</span>
      </div>
      <SpreadDiagram spread={spread} locale={locale} />
    </article>
  );
}

export type { Spread };
