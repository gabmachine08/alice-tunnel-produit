import { useState } from "react";
import type { ComponentType } from "react";
import { HugeiconsIcon, type IconSvgElement } from "@hugeicons/react";
import {
  Alert02Icon,
  ArrowDown01Icon,
  Book02Icon,
  Brain02Icon,
  CheckmarkCircle02Icon,
  Download04Icon,
  HelpCircleIcon,
  Mail01Icon,
  ShieldKeyIcon,
  ShoppingBag01Icon,
  Shield01Icon,
  StarIcon,
  Timer02Icon,
  Tick02Icon,
  UserCircleIcon,
} from "@hugeicons/core-free-icons";
import Provably from "@/components/ui/provably";
import type { ProvablyCredential } from "@/components/ui/provably";
import { ExpandingTabsNavbar } from "@/components/ui/expanding-icon-tabs-navbar";
import { PbAiButton } from "@/components/ui/pb-ai-button";
import { ChariowWidget } from "@/components/payment/chariow-widget";
import { CONFIG } from "@/config";

/* ---------------------------------------------------------------------------
 * Petits composants d'icônes (Hugeicons)
 * ------------------------------------------------------------------------- */
type IconProps = { className?: string; size?: number; color?: string };

// Enveloppe une icône Hugeicons pour qu'elle accepte className (requis par la barre de navigation)
const hi = (icon: IconSvgElement): ComponentType<IconProps> =>
  function Wrapped({ className, size = 20, color }: IconProps) {
    return (
      <span className={className} style={{ display: "inline-flex", color }}>
        <HugeiconsIcon icon={icon} size={size} strokeWidth={1.6} />
      </span>
    );
  };

const IconAlert = hi(Alert02Icon);
const IconBook = hi(Book02Icon);
const IconAuthor = hi(UserCircleIcon);
const IconStar = hi(StarIcon);
const IconShop = hi(ShoppingBag01Icon);
const IconHelp = hi(HelpCircleIcon);

/* ---------------------------------------------------------------------------
 * Navigation (barre à onglets à icônes)
 * ------------------------------------------------------------------------- */
const NAV_ITEMS = [
  { label: "Problème", href: "#probleme", icon: IconAlert },
  { label: "Le livre", href: "#livre", icon: IconBook },
  { label: "L'autrice", href: "#auteure", icon: IconAuthor },
  { label: "Avis", href: "#avis", icon: IconStar },
  { label: "Offre", href: "#offre", icon: IconShop },
  { label: "FAQ", href: "#faq", icon: IconHelp },
];

/* ---------------------------------------------------------------------------
 * Contenu
 * ------------------------------------------------------------------------- */
const CREDENTIALS: ProvablyCredential[] = [
  {
    title: "Limites claires",
    recipient: "Clarisse M.",
    accent: "#9E1B32",
    icon: "pen",
    skills: ["Dire non", "Respect de soi"],
  },
  {
    title: "Drapeaux rouges",
    recipient: "Sarah T.",
    accent: "#C5A059",
    icon: "chart",
    skills: ["Discernement", "Red flags"],
  },
  {
    title: "Confiance en soi",
    recipient: "Nadège K.",
    accent: "#4A0E1C",
    icon: "type",
    skills: ["Estime de soi", "Valeur personnelle"],
  },
];

const PROBLEMS = [
  {
    icon: Timer02Icon,
    title: "Tu donnes toujours plus que tu ne reçois",
    text: "Et tu finis épuisée émotionnellement à force d'attendre des efforts qui ne viennent jamais.",
  },
  {
    icon: Shield01Icon,
    title: "Tu as peur de dire non",
    text: "Ou de poser des limites claires, de crainte d'être abandonnée ou jugée trop exigeante.",
  },
  {
    icon: Mail01Icon,
    title: "Tu restes dans des relations floues",
    text: "Les « situationships », en espérant que l'autre finira par changer et te choisir vraiment.",
  },
  {
    icon: Brain02Icon,
    title: "Tu doutes de ta propre valeur",
    text: "Après chaque déception amoureuse ou chaque manque de respect, la confiance s'effrite.",
  },
];

const BENEFITS = [
  "Comprendre instantanément les drapeaux rouges (red flags) avant de t'attacher.",
  "Apprendre à t'éloigner avec grâce et dignité, sans supplier ni perdre ton énergie.",
  "Maîtriser l'art de poser des limites fermes tout en restant féminine et sereine.",
  "Briser définitivement le cycle de la dépendance affective et de l'attente.",
  "Reconnaître la différence entre un homme qui t'aime et un homme qui profite de ta disponibilité.",
  "Bâtir une confiance en soi inébranlable pour ne plus jamais te contenter du minimum.",
];

const TESTIMONIALS = [
  {
    quote:
      "La règle n°24 m'a littéralement ouvert les yeux. J'ai arrêté de courir après un homme qui ne me donnait que des miettes. En deux semaines, ma paix intérieure est revenue. Merci Alice !",
    name: "Clarisse M.",
  },
  {
    quote:
      "Ce livre se lit comme une conversation avec une grande sœur honnête et protectrice. Chaque règle est courte, directe et frappe juste. Je le relis dès que j'ai un moment de doute.",
    name: "Nadège K.",
  },
  {
    quote:
      "Je n'osais jamais poser mes limites par peur de perdre l'autre. Aujourd'hui, je sais exactement ce que je vaux et je refuse de négocier mon respect.",
    name: "Sarah T.",
  },
];

const FAQ = [
  {
    q: "Comment vais-je recevoir mon ebook après le paiement ?",
    a: "Dès la validation de votre paiement, vous êtes redirigé(e) instantanément vers la page de téléchargement. Un lien vous est également envoyé par e-mail pour y accéder à tout moment.",
  },
  {
    q: "Sur quel appareil puis-je lire le livre ?",
    a: "L'ebook est au format PDF haute qualité. Vous pouvez le lire facilement sur votre smartphone (Android ou iPhone), votre tablette ou votre ordinateur, même sans connexion internet une fois téléchargé.",
  },
  {
    q: "Est-ce que ce livre convient si je suis célibataire ou en couple ?",
    a: "Absolument. Si vous êtes célibataire, il vous évitera de tomber dans des relations toxiques. Si vous êtes en couple, il vous aidera à rééquilibrer la dynamique, à vous faire respecter et à poser des limites saines.",
  },
  {
    q: "Quels moyens de paiement sont acceptés ?",
    a: "Le paiement est 100% sécurisé et accepte les cartes bancaires ainsi que les paiements mobiles disponibles dans votre région (ex : Mobile Money / Orange Money / M-Pesa / Wave selon votre lien).",
  },
];

/* ---------------------------------------------------------------------------
 * Blocs réutilisables
 * ------------------------------------------------------------------------- */
const Stars = () => (
  <div className="flex items-center justify-center gap-0.5" aria-label="5 étoiles sur 5">
    {Array.from({ length: 5 }).map((_, i) => (
      <HugeiconsIcon key={i} icon={StarIcon} size={18} color="#C5A059" fill="#C5A059" strokeWidth={1.2} />
    ))}
  </div>
);

const SectionEyebrow = ({ children }: { children: string }) => (
  <span className="mx-auto inline-flex rounded-full border border-or/60 bg-or/10 px-4 py-1.5 text-[11px] font-semibold tracking-[0.2em] text-[#8a6a2c] uppercase">
    {children}
  </span>
);

/* ---------------------------------------------------------------------------
 * Page
 * ------------------------------------------------------------------------- */
export default function App() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="bg-background text-foreground">
      {/* ===== BARRE D'ANNONCE ===== */}
      <div className="bg-bordeaux px-4 py-2.5 text-center text-[13px] leading-snug text-white">
        🔥 Offre de lancement spéciale : l'ebook à{" "}
        <strong className="text-or">{CONFIG.prixActuel}</strong> au lieu de {CONFIG.prixBarre}{" "}
        <strong className="text-or">({CONFIG.reduction})</strong> + accès immédiat.
      </div>

      {/* ===== NAVIGATION : onglets à icônes ===== */}
      <ExpandingTabsNavbar
        logo={
          /* [LOGO_ALICE_NONIS] — remplacez public/assets/logo-alice-nonis.png (format 1:1) */
          <img src="/assets/logo-alice-nonis.png" alt="Alice Nonis" className="size-8" />
        }
        items={NAV_ITEMS}
        cta={{ label: "Obtenir l'ebook", href: "#offre" }}
      />

      {/* ===== 1. HERO (composant Provably, textes et couleurs Alice Nonis) ===== */}
      <Provably
        className="provably-no-nav"
        brand={{ name: "Alice Nonis", href: "#top" }}
        navLinks={[]}
        copy={{
          eyebrow: "Par Alice Nonis — Coach & Entrepreneure Relationnelle",
          lines: ["100 règles pour ne plus", "souffrir en"],
          lastWord: "amour.",
          subtext:
            "Arrête de courir derrière ceux qui ne reconnaissent pas ta valeur ! Reprends le contrôle de ta vie amoureuse, pose tes limites et attire enfin le respect et l'amour que tu mérites.",
        }}
        links={{
          explore: { label: "Je veux mon exemplaire", href: "#offre" },
          howItWorks: { label: "Voir le contenu", href: "#probleme" },
        }}
        toggle={{
          label: "Activer la méthode",
          hint: { pointer: "Clique pour activer", touch: "Touche pour activer" },
        }}
        stats={{
          value: 100,
          suffix: "",
          word: "Règles",
          states: { off: "à découvrir", on: "à appliquer" },
          note: "Des principes courts, directs et concrets.",
        }}
        certificate={{
          kicker: "Règle",
          type: "Principe relationnel",
          sampleLabel: "Exemple",
          demoNote: "Illustration de la méthode",
          recipientLabel: "Témoignage de",
          recipientNote: "lectrice",
          status: { on: "Appliquée", off: "À appliquer" },
          statusDetail: {
            on: "Cette règle a été mise en pratique.",
            off: "Active l'interrupteur pour voir la règle appliquée.",
          },
          hover: "Lire la règle",
          share: { idle: "Copier le lien", done: "Lien copié", locked: "Active l'interrupteur" },
          tilt: { rest: 9, verified: 4, hover: 0 },
        }}
        credentials={CREDENTIALS}
        statusBadge={{
          off: "À APPLIQUER",
          on: "MÉTHODE ACTIVÉE",
          tail: "ALICE NONIS · COACH",
          stampTilt: -6,
          hint: "Voir le sceau",
          back: {
            title: "Méthode 100 règles",
            text: "Des principes courts pour poser tes limites et ne plus souffrir.",
            action: "Retour",
          },
        }}
        trust={{ label: "Paiement sécurisé · Accès immédiat · Lecture sur tous appareils", logos: [] }}
      />

      {/* ===== 2. LE PROBLÈME ===== */}
      <section id="probleme" className="scroll-mt-28 bg-white px-5 py-20 md:py-28">
        <div className="mx-auto max-w-6xl">
          <div className="text-center">
            <SectionEyebrow>Identification</SectionEyebrow>
            <h2 className="mt-5 text-3xl leading-tight font-bold text-bordeaux md:text-5xl">
              Te reconnais-tu dans l'une de ces situations ?
            </h2>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {PROBLEMS.map((item) => (
              <article
                key={item.title}
                className="rounded-2xl border border-or/25 bg-ivoire p-7 shadow-[0_8px_30px_-12px_rgba(26,22,23,0.12)]"
              >
                <span className="grid size-13 place-items-center rounded-2xl bg-carmin/8 text-carmin">
                  <HugeiconsIcon icon={item.icon} size={26} strokeWidth={1.6} />
                </span>
                <h3 className="mt-5 text-lg font-bold text-bordeaux">{item.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-[#5b4f52]">{item.text}</p>
              </article>
            ))}
          </div>

          <p className="mx-auto mt-14 max-w-3xl border-y border-or/60 py-6 text-center font-serif text-xl leading-snug font-bold text-bordeaux md:text-2xl">
            Ce n'est pas que tu en demandes trop. C'est simplement que tu n'avais pas encore les bonnes règles.
          </p>
        </div>
      </section>

      {/* ===== 3. LE LIVRE : mockup 1:1 + bénéfices ===== */}
      <section id="livre" className="scroll-mt-28 bg-ivoire px-5 py-20 md:py-28">
        <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* [IMAGE_MOCKUP_EBOOK] — remplacez public/assets/ebook-mockup.jpeg (format 1:1, sans retouche) */}
          <div className="mx-auto w-full max-w-[460px]">
            <img
              src="/assets/ebook-mockup.jpeg"
              alt="Couverture de l'ebook 100 Règles pour ne plus souffrir en amour d'Alice Nonis"
              width={1024}
              height={1024}
              className="aspect-square w-full rounded-2xl object-cover shadow-[0_24px_50px_-28px_rgba(74,14,28,0.45)]"
            />
          </div>

          <div>
            <SectionEyebrow>La solution</SectionEyebrow>
            <h2 className="mt-5 text-3xl leading-tight font-bold text-bordeaux md:text-4xl">
              Ce que ces 100 règles vont transformer dans ta vie
            </h2>

            <ul className="mt-8 grid gap-4 sm:grid-cols-2">
              {BENEFITS.map((benefit) => (
                <li key={benefit} className="flex gap-3 rounded-xl bg-white p-4 shadow-[0_6px_20px_-14px_rgba(26,22,23,0.2)]">
                  <span className="mt-0.5 shrink-0">
                    <HugeiconsIcon icon={CheckmarkCircle02Icon} size={22} color="#C5A059" strokeWidth={1.8} />
                  </span>
                  <span className="text-[15px] leading-snug">{benefit}</span>
                </li>
              ))}
            </ul>

            <div className="mt-10 flex flex-col items-start gap-3">
              <PbAiButton href="#offre" className="w-full sm:w-auto">
                Je veux mon exemplaire maintenant
              </PbAiButton>
              <p className="text-[13px] text-muted-foreground">
                Téléchargement immédiat au format PDF • Paiement 100% sécurisé
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ===== 4. L'AUTRICE ===== */}
      <section id="auteure" className="scroll-mt-28 bg-white px-5 py-20 md:py-28">
        <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          {/* [PHOTO_AUTEUR_ALICE] — déposez votre portrait dans public/assets/photo-auteur-alice.jpg (4:5) */}
          <div className="relative mx-auto aspect-[4/5] w-full max-w-[420px] overflow-hidden rounded-2xl border border-or/40 bg-bordeaux/5">
            <img
              src="/assets/photo-auteur-alice.jpg"
              alt="Alice Nonis, coach relationnelle"
              className="absolute inset-0 size-full object-cover"
              onError={(e) => {
                e.currentTarget.remove();
              }}
            />
            <span className="absolute inset-0 grid place-items-center font-serif text-6xl text-or/70" aria-hidden>
              AN
            </span>
          </div>

          <div>
            <SectionEyebrow>À propos de l'autrice</SectionEyebrow>
            <h2 className="mt-5 text-3xl leading-tight font-bold text-bordeaux md:text-4xl">Alice Nonis</h2>
            <p className="mt-6 text-[17px] leading-relaxed text-[#5b4f52]">
              Coach et entrepreneure relationnelle, Alice Nonis accompagne au quotidien les femmes à sortir des schémas
              amoureux toxiques et à retrouver leur souveraineté émotionnelle.
            </p>
            <p className="mt-4 text-[17px] leading-relaxed text-[#5b4f52]">
              À travers une approche directe, bienveillante et sans tabou, elle partage dans cet ouvrage les 100 principes
              essentiels qu'elle aurait aimé connaître plus tôt, pour ne plus jamais sacrifier sa paix intérieure par amour.
            </p>
            <p className="mt-6 font-serif text-xl text-carmin italic">— Alice Nonis</p>
          </div>
        </div>
      </section>

      {/* ===== 5. TÉMOIGNAGES ===== */}
      <section id="avis" className="scroll-mt-28 bg-ivoire px-5 py-20 md:py-28">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-center text-3xl leading-tight font-bold text-bordeaux md:text-5xl">
            Elles ont appliqué ces règles et tout a changé
          </h2>
          <div className="mt-6">
            <Stars />
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {TESTIMONIALS.map((t) => (
              <figure key={t.name} className="flex flex-col gap-5 rounded-2xl bg-white p-8 shadow-[0_8px_30px_-14px_rgba(26,22,23,0.15)]">
                <Stars />
                <blockquote className="flex-1 text-[15px] leading-relaxed text-charbon italic">« {t.quote} »</blockquote>
                <figcaption className="text-sm font-bold text-bordeaux">— {t.name}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* ===== 6. OFFRE & PAIEMENT (widget Chariow) ===== */}
      <section id="offre" className="scroll-mt-28 bg-white px-5 py-20 md:py-28">
        <div className="mx-auto max-w-xl">
          <div className="text-center">
            <SectionEyebrow>Offre de lancement</SectionEyebrow>
            <h2 className="mt-5 text-3xl leading-tight font-bold text-bordeaux md:text-4xl">
              Une seule décision, une vie plus douce
            </h2>
          </div>

          <div className="mt-10 rounded-3xl border-2 border-or bg-white p-6 shadow-[0_30px_60px_-30px_rgba(74,14,28,0.3)] sm:p-10">
            {/* [IMAGE_MOCKUP_EBOOK] — offre (format 1:1, taille moyenne) */}
            <img
              src="/assets/ebook-mockup.jpeg"
              alt="Mockup de l'ebook 100 Règles pour ne plus souffrir en amour"
              width={1024}
              height={1024}
              className="mx-auto aspect-square w-full max-w-[260px] rounded-xl object-cover shadow-[0_20px_40px_-22px_rgba(74,14,28,0.45)]"
            />

            <h3 className="mt-7 text-center text-2xl font-bold text-bordeaux">Accès immédiat à l'ebook complet</h3>

            <ul className="mx-auto mt-6 grid max-w-sm gap-3">
              {[
                "L'ebook « 100 RÈGLES POUR NE PLUS SOUFFRIR EN AMOUR » (format PDF HD)",
                "Lisible sur téléphone, tablette et ordinateur",
                "Accès à vie, téléchargeable immédiatement après paiement",
              ].map((line) => (
                <li key={line} className="flex items-start gap-3 text-[15px] leading-snug">
                  <span className="mt-0.5 shrink-0">
                    <HugeiconsIcon icon={Tick02Icon} size={20} color="#C5A059" strokeWidth={2.2} />
                  </span>
                  {line}
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-col items-center gap-1">
              <span className="text-base text-[#9a8f91] line-through">{CONFIG.prixBarre}</span>
              <span className="font-serif text-4xl font-bold text-carmin">{CONFIG.prixActuel}</span>
              <span className="mt-2 rounded-full bg-or/15 px-3 py-1 text-xs font-bold text-[#8a6a2c]">
                Vous économisez {CONFIG.economie} ({CONFIG.reduction})
              </span>
            </div>

            {/* [LIEN_DE_PAIEMENT_OU_SCRIPT] — widget Chariow : voir src/components/payment/chariow-widget.tsx */}
            <div className="mt-7">
              <ChariowWidget />
            </div>

            <div className="mt-6 flex flex-wrap justify-center gap-x-5 gap-y-2 text-[13px] text-muted-foreground">
              <span className="inline-flex items-center gap-1.5">
                <HugeiconsIcon icon={ShieldKeyIcon} size={16} color="#C5A059" strokeWidth={1.8} />
                Paiement sécurisé
              </span>
              <span className="inline-flex items-center gap-1.5">
                <HugeiconsIcon icon={Download04Icon} size={16} color="#C5A059" strokeWidth={1.8} />
                Livraison instantanée
              </span>
              <span className="inline-flex items-center gap-1.5">
                <HugeiconsIcon icon={Shield01Icon} size={16} color="#C5A059" strokeWidth={1.8} />
                Confidentialité garantie
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* ===== 7. FAQ (accordéon) ===== */}
      <section id="faq" className="scroll-mt-28 bg-ivoire px-5 py-20 md:py-28">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-center text-3xl leading-tight font-bold text-bordeaux md:text-4xl">Questions fréquentes</h2>

          <div className="mt-10 grid gap-3">
            {FAQ.map((item, index) => {
              const isOpen = openFaq === index;
              return (
                <div
                  key={item.q}
                  className="overflow-hidden rounded-2xl border border-or/25 bg-white shadow-[0_6px_20px_-14px_rgba(26,22,23,0.2)]"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${index}`}
                    onClick={() => setOpenFaq(isOpen ? null : index)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-[15px] font-bold text-bordeaux"
                  >
                    {item.q}
                    <span
                      className="shrink-0 text-or transition-transform duration-300"
                      style={{ transform: isOpen ? "rotate(180deg)" : "rotate(0deg)" }}
                    >
                      <HugeiconsIcon icon={ArrowDown01Icon} size={20} strokeWidth={1.8} />
                    </span>
                  </button>
                  {isOpen && (
                    <div id={`faq-panel-${index}`} className="px-5 pb-5 text-[15px] leading-relaxed text-[#5b4f52]">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ===== 8. CTA FINAL ===== */}
      <section className="bg-bordeaux px-5 py-20 text-center text-ivoire md:py-24">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-3xl leading-tight font-bold text-white italic md:text-5xl">
            Ne remets plus ton bonheur et ton respect à demain.
          </h2>
          <div className="mt-10 flex justify-center">
            <PbAiButton href="#offre" className="w-full sm:w-auto">
              Oui, je télécharge mon ebook maintenant
            </PbAiButton>
          </div>
        </div>
      </section>

      {/* ===== FOOTER ===== */}
      <footer className="bg-charbon px-5 py-12 text-center text-sm text-white/70">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-5">
          {/* [LOGO_ALICE_NONIS] — footer */}
          <img src="/assets/logo-alice-nonis.png" alt="Alice Nonis" className="size-20" />
          <nav className="flex flex-wrap justify-center gap-x-6 gap-y-2">
            <a className="hover:text-or" href={CONFIG.mentions.cgv}>Conditions générales</a>
            <a className="hover:text-or" href={CONFIG.mentions.confidentialite}>Politique de confidentialité</a>
            <a className="hover:text-or" href={CONFIG.mentions.contact}>Contact</a>
          </nav>
          <small className="text-xs opacity-70">© 2026 Alice Nonis. Tous droits réservés.</small>
        </div>
      </footer>
    </div>
  );
}
