"use client";

import { useEffect, useMemo, useState, type ComponentType, type ReactNode } from "react";
import { AnimatePresence, LayoutGroup, MotionConfig, motion } from "motion/react";

const cn = (...c: Array<string | false | null | undefined>) => c.filter(Boolean).join(" ");
// Fully round at any width. Set inline so Motion keeps it round while the tab resizes.
const TAB_RADIUS = 999;
const SPRING_SOFT = { type: "spring", stiffness: 240, damping: 30 } as const;
const SPRING_SETTLE = { type: "spring", stiffness: 420, damping: 41 } as const;

export interface TabLink {
  label: string;
  href: string;
  icon?: ComponentType<{ className?: string }>;
}

export interface ExpandingTabsNavbarProps {
  logo?: ReactNode;
  items: TabLink[];
  cta?: { label: string; href: string };
  className?: string;
}

// The label of the link whose section is in the middle band of the screen, or null above the first one.
function useActiveLabel(items: TabLink[]) {
  const ids = useMemo(() => items.map((item) => item.href.replace("#", "")), [items]);
  const [activeId, setActiveId] = useState<string | null>(null);
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting);
        if (visible) setActiveId(visible.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    ids.forEach((id) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });
    return () => observer.disconnect();
  }, [ids]);
  return items.find((item) => item.href === `#${activeId}`)?.label ?? null;
}

// One tab: just an icon until it's the one in focus; then it widens into a pill with its name.
function ExpandingTab({ item, isExpanded, isCurrent, onHover }: {
  item: TabLink;
  isExpanded: boolean;
  isCurrent: boolean;
  onHover: () => void;
}) {
  const Icon = item.icon;
  return (
    <motion.a
      layout
      href={item.href}
      onMouseEnter={onHover}
      onFocus={onHover}
      aria-label={item.label}
      aria-current={isCurrent ? "true" : undefined}
      transition={SPRING_SETTLE}
      style={{ borderRadius: TAB_RADIUS }}
      className={cn(
        "flex h-10 items-center gap-2 overflow-hidden px-2.5 text-sm font-medium sm:px-3 outline-none focus-visible:ring-2 focus-visible:ring-ring",
        isExpanded ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-muted hover:text-foreground",
      )}
    >
      <motion.span layout="position" className="grid size-4 shrink-0 place-items-center">
        {Icon ? <Icon className="size-4" /> : item.label.charAt(0)}
      </motion.span>
      <AnimatePresence initial={false} mode="popLayout">
        {isExpanded && (
          <motion.span
            key="label"
            initial={{ opacity: 0, filter: "blur(4px)" }}
            animate={{ opacity: 1, filter: "blur(0px)" }}
            exit={{ opacity: 0, filter: "blur(4px)" }}
            transition={{ duration: 0.2 }}
            className="whitespace-nowrap"
          >
            {item.label}
          </motion.span>
        )}
      </AnimatePresence>
    </motion.a>
  );
}

// A compact capsule of icon tabs, like an app's tab bar. The tab you hover, or the section you're reading,
// opens up to show its name and the others make room. Small enough for phones as it is.
export function ExpandingTabsNavbar({ logo, items, cta, className }: ExpandingTabsNavbarProps) {
  const activeLabel = useActiveLabel(items);
  const [hovered, setHovered] = useState<string | null>(null);
  const expanded = hovered ?? activeLabel ?? items[0]?.label;

  return (
    <MotionConfig reducedMotion="user">
      <header className={cn("fixed inset-x-0 top-4 z-50 flex justify-center px-3", className)}>
        <motion.nav
          layout
          aria-label="Main"
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={SPRING_SOFT}
          onMouseLeave={() => setHovered(null)}
          style={{ borderRadius: TAB_RADIUS }}
          className="flex max-w-[calc(100vw-1.5rem)] items-center gap-1 border border-border bg-background/90 p-1.5 text-foreground shadow-lg backdrop-blur-xl"
        >
          {logo && (
            <motion.a layout="position" href="#top" aria-label="Home" className="hidden px-3 sm:block">
              {logo}
            </motion.a>
          )}
          <LayoutGroup>
            {items.map((item) => (
              <ExpandingTab
                key={item.label}
                item={item}
                isExpanded={item.label === expanded}
                isCurrent={item.label === activeLabel}
                onHover={() => setHovered(item.label)}
              />
            ))}
          </LayoutGroup>
          {cta && (
            <motion.a
              layout="position"
              href={cta.href}
              style={{ borderRadius: TAB_RADIUS }}
              className="ml-1 hidden h-10 items-center bg-foreground px-4 text-sm font-medium text-background outline-none focus-visible:ring-2 focus-visible:ring-ring md:flex"
            >
              {cta.label}
            </motion.a>
          )}
        </motion.nav>
      </header>
    </MotionConfig>
  );
}
