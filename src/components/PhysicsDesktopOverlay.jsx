import React, { useEffect, useRef } from "react";
import Matter from "matter-js";
import { Orbit } from "lucide-react";

// Matter.js 2D Yerçekimi / Fizik Motoru Katmanı
const PhysicsDesktopOverlay = ({ items, initialRects, onExit, onOpenFolder }) => {
  const physicsSurfaceRef = useRef(null);
  const cardRefs = useRef([]);

  useEffect(() => {
    const surface = physicsSurfaceRef.current;
    if (!surface || initialRects.length === 0) return;

    const width = window.innerWidth;
    const height = window.innerHeight;

    const engine = Matter.Engine.create();
    engine.gravity.y = 0.78;

    const wallThickness = 120;
    const walls = [
      Matter.Bodies.rectangle(width / 2, height + wallThickness / 2 - 12, width * 2, wallThickness, {
        isStatic: true,
        restitution: 0.62,
      }),
      Matter.Bodies.rectangle(width / 2, -wallThickness / 2 + 42, width * 2, wallThickness, {
        isStatic: true,
      }),
      Matter.Bodies.rectangle(-wallThickness / 2, height / 2, wallThickness, height * 2, {
        isStatic: true,
        restitution: 0.62,
      }),
      Matter.Bodies.rectangle(width + wallThickness / 2, height / 2, wallThickness, height * 2, {
        isStatic: true,
        restitution: 0.62,
      }),
    ];

    const bodies = initialRects.map((rect) =>
      Matter.Bodies.rectangle(
        rect.left + rect.width / 2,
        rect.top + rect.height / 2,
        rect.width,
        rect.height,
        {
          restitution: 0.68,
          friction: 0.12,
          frictionAir: 0.008,
          chamfer: { radius: 22 },
        }
      )
    );

    const mouse = Matter.Mouse.create(surface);
    const mouseConstraint = Matter.MouseConstraint.create(engine, {
      mouse,
      constraint: {
        stiffness: 0.22,
        render: { visible: false },
      },
    });

    Matter.Composite.add(engine.world, [...walls, ...bodies, mouseConstraint]);

    let animId;
    const update = () => {
      Matter.Engine.update(engine, 1000 / 60);
      bodies.forEach((body, idx) => {
        const el = cardRefs.current[idx];
        const rect = initialRects[idx];
        if (el && rect) {
          const x = body.position.x - rect.width / 2;
          const y = body.position.y - rect.height / 2;
          el.style.transform = `translate3d(${x}px, ${y}px, 0) rotate(${body.angle}rad)`;
        }
      });
      animId = requestAnimationFrame(update);
    };

    animId = requestAnimationFrame(update);

    return () => {
      cancelAnimationFrame(animId);
      Matter.Composite.clear(engine.world, false);
      Matter.Engine.clear(engine);
    };
  }, [initialRects]);

  return (
    <>
      <div className="fixed top-14 left-1/2 z-[90] flex w-[92vw] max-w-md -translate-x-1/2 items-center justify-between gap-2 rounded-full border border-amber-300/60 bg-black/85 px-4 py-2 text-xs text-white shadow-2xl">
        <div className="flex items-center gap-2 min-w-0">
          <Orbit className="h-4 w-4 shrink-0 animate-spin text-amber-300" />
          <span className="truncate">2D Yerçekimi — Kartları tutup fırlat!</span>
        </div>
        <button
          type="button"
          onClick={onExit}
          className="shrink-0 rounded-full bg-amber-400 px-3.5 py-1.5 text-[11px] font-bold text-black transition hover:bg-amber-300 active:scale-95 cursor-pointer"
        >
          Toparla
        </button>
      </div>

      <div ref={physicsSurfaceRef} className="fixed inset-0 z-[25] touch-none overflow-hidden select-none">
        {items.map((item, idx) => {
          const Icon = item.icon;
          const rect = initialRects[idx] || { width: 120, height: 120 };
          return (
            <div
              key={`phys-${item.id}`}
              ref={(el) => (cardRefs.current[idx] = el)}
              onDoubleClick={() => {
                if (!item.isGravityAction) onOpenFolder(item);
              }}
              style={{
                width: rect.width,
                height: rect.height,
                left: 0,
                top: 0,
              }}
              className="real-folder real-folder-night glass-text absolute flex cursor-grab flex-col items-center justify-center rounded-3xl p-3 active:cursor-grabbing"
            >
              <div
                className={`flex h-11 w-11 sm:h-12 sm:w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${item.accent} border border-white/45`}
              >
                <Icon className={`h-6 w-6 ${item.iconColor}`} />
              </div>
              <span className="mt-2 text-center text-xs font-bold text-white">{item.title}</span>
            </div>
          );
        })}
      </div>
    </>
  );
};

export default PhysicsDesktopOverlay;
