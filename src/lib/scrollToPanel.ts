type GotoFn = (index: number) => void;

let gotoImpl: GotoFn | null = null;

export const SECTIONS = [
  { id: "hero", title: "Intro" },
  { id: "about", title: "About" },
  { id: "experience", title: "Experience" },
  { id: "projects", title: "Projects" },
  { id: "contact", title: "Contact" },
] as const;

export const PANEL_INDEX: Record<string, number> = {
  hero: 0,
  about: 1,
  experience: 2,
  projects: 3,
  contact: 4,
};

export const PANEL_COUNT = SECTIONS.length;

export function registerSectionGoto(fn: GotoFn | null) {
  gotoImpl = fn;
}

export function scrollToSection(index: number) {
  const clamped = Math.max(0, Math.min(PANEL_COUNT - 1, index));
  if (gotoImpl) {
    gotoImpl(clamped);
    return;
  }
  const id = SECTIONS[clamped]?.id;
  if (id) document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
}

export function scrollToPanel(panel: string | number) {
  const index = typeof panel === "number" ? panel : PANEL_INDEX[panel];
  if (index == null) return;
  scrollToSection(index);
}
