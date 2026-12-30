import { useEffect } from "react";

// [LIEN_DE_PAIEMENT_OU_SCRIPT] — Widget de paiement Chariow.
// Pour changer de produit ou de boutique, modifiez uniquement les valeurs ci-dessous.
export const CHARIOW_CONFIG = {
  productId: "prd_6762u7ab",
  storeDomain: "lekreatif243.mychariow.shop",
  style: "tap",
  borderStyle: "rounded",
  ctaWidth: "xs",
  ctaAnimation: "shine",
  locale: "en",
  primaryColor: "#9E1B32", // couleur de la charte (carmin), était #0047AB
  backgroundColor: "#FFFFFF",
} as const;

const SCRIPT_SRC = "https://js.chariowcdn.com/v1/widget.min.js";
const STYLE_HREF = "https://js.chariowcdn.com/v1/widget.min.css";

// Charge le script et la feuille de style Chariow une seule fois, puis laisse le widget se monter.
function loadChariowAssets() {
  if (!document.querySelector(`script[src="${SCRIPT_SRC}"]`)) {
    const script = document.createElement("script");
    script.src = SCRIPT_SRC;
    script.async = true;
    document.head.appendChild(script);
  }

  if (!document.querySelector(`link[href="${STYLE_HREF}"]`)) {
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = STYLE_HREF;
    document.head.appendChild(link);
  }
}

export function ChariowWidget() {
  useEffect(() => {
    loadChariowAssets();
  }, []);

  const c = CHARIOW_CONFIG;

  return (
    <div
      id="chariow-widget"
      data-product-id={c.productId}
      data-store-domain={c.storeDomain}
      data-style={c.style}
      data-border-style={c.borderStyle}
      data-cta-width={c.ctaWidth}
      data-cta-animation={c.ctaAnimation}
      data-locale={c.locale}
      data-primary-color={c.primaryColor}
      data-background-color={c.backgroundColor}
      className="flex w-full justify-center"
    />
  );
}
