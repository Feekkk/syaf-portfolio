import { SECTIONS, scrollToSection } from "@/lib/scrollToPanel";
import { cn } from "@/lib/utils";

type SectionProgressProps = {
  activeIndex: number;
  progress: number;
};

const SectionProgress = ({ activeIndex, progress }: SectionProgressProps) => {
  const section = SECTIONS[activeIndex] ?? SECTIONS[0];
  const label = String(activeIndex + 1).padStart(2, "0");
  const total = String(SECTIONS.length).padStart(2, "0");
  const pct = Math.round(Math.min(1, Math.max(0, progress)) * 100);

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-0 z-40">
      <div
        className="h-0.5 bg-foreground/15"
        role="progressbar"
        aria-valuenow={pct}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label="Section progress"
      >
        <div
          className="h-full bg-foreground transition-[width] duration-150 ease-out"
          style={{ width: `${pct}%` }}
        />
      </div>

      <div className="pointer-events-auto flex items-end justify-between gap-6 px-5 md:px-20 py-4 md:py-5 bg-gradient-to-t from-background via-background/90 to-transparent">
        <div className="min-w-0">
          <p className="uppercase text-[11px] md:text-xs font-bold tracking-widest opacity-50">
            {label} / {total}
          </p>
          <p className="text-base md:text-lg font-extrabold tracking-tight truncate">
            {section.title}
          </p>
        </div>

        <div className="flex items-center gap-2 md:gap-3 pb-1" role="tablist" aria-label="Sections">
          {SECTIONS.map((item, index) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={index === activeIndex}
              aria-label={item.title}
              onClick={() => scrollToSection(index)}
              className={cn(
                "h-2 rounded-full transition-all duration-300",
                index === activeIndex
                  ? "w-8 bg-foreground"
                  : "w-2 bg-foreground/30 hover:bg-foreground/60",
              )}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default SectionProgress;
