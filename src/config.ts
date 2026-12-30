// ==========================================================================
// CONFIGURATION — modifiez ici les prix et les textes clés de la page
// ==========================================================================
export const CONFIG = {
  // Prix affichés (le paiement réel se fait via le widget Chariow, voir src/components/payment/chariow-widget.tsx)
  prixBarre: "19 500 FCFA",
  prixActuel: "1 500 FCFA",
  // Économie calculée : (19 500 − 1 500) / 19 500 ≈ 92 %
  reduction: "-92%",
  economie: "18 000 FCFA",
  // Lien de l'ebook / mentions (à compléter)
  mentions: {
    cgv: "#",
    confidentialite: "#",
    contact: "#",
  },
} as const;
