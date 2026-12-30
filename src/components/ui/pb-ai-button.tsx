import type { AnchorHTMLAttributes, ReactNode } from "react";

// Bouton « pb-ai » (Uiverse, prikshit_1236) adapté à la charte Alice Nonis.
// Le style vit dans src/index.css (classe .pb-ai-button) pour garder le rendu exact du CSS d'origine.
export interface PbAiButtonProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  children: ReactNode;
  sparkle?: boolean;
}

export function PbAiButton({ children, sparkle = false, className, ...props }: PbAiButtonProps) {
  return (
    <a className={`pb-ai-button ${className ?? ""}`.trim()} {...props}>
      {sparkle && <span className="pb-ai-sparkle" aria-hidden>✦</span>}
      <span>{children}</span>
    </a>
  );
}
