import { useEffect, useState } from "react";
import {
  ArrowRight,
  BookOpen,
  Calendar,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clock,
  Compass,
  ExternalLink,
  Flame,
  Leaf,
  MapPin,
  Mic,
  ShoppingBag,
  Sparkles,
  Target,
  X,
} from "lucide-react";
import {
  ADHYAYAS,
  DAILY_LESSONS,
  GITA_EDITIONS,
  TAB4_ACTIVITIES,
  type DailyLesson,
  type YogaStream,
} from "./data/page1Data";
import hkmLogo from "./assets/hkm-logo.png";
import rasysLogo from "./assets/rasys-logo.png";
import heroBanner from "./assets/hero-banner.jpg";

/* Crisp custom Lotus SVG matching your Adhyaya card reference */
function LotusIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 28 20"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M14 1.5C12.1 5 11.4 8.5 14 13.2C16.6 8.5 15.9 5 14 1.5Z" />
      <path
        d="M8.5 4.2C7.8 8 8.8 11.4 12.8 14.3C11.9 10.1 10.7 6.7 8.5 4.2Z"
        opacity="0.92"
      />
      <path
        d="M19.5 4.2C20.2 8 19.2 11.4 15.2 14.3C16.1 10.1 17.3 6.7 19.5 4.2Z"
        opacity="0.92"
      />
      <path
        d="M3.2 9.4C4.8 13.1 7.6 15.3 12 16C9.4 13.2 6.8 10.9 3.2 9.4Z"
        opacity="0.8"
      />
      <path
        d="M24.8 9.4C23.2 13.1 20.4 15.3 16 16C18.6 13.2 21.2 10.9 24.8 9.4Z"
        opacity="0.8"
      />
      <path
        d="M7.5 17.4C10.5 18.4 17.5 18.4 20.5 17.4C17.8 16.4 10.2 16.4 7.5 17.4Z"
        opacity="0.7"
      />
    </svg>
  );
}

/* Delicate ornamental golden divider matching your Adhyaya card reference */
function GoldLotusDivider() {
  return (
    <div className="my-4 flex items-center gap-2.5">
      <span className="h-[1px] flex-1 bg-gradient-to-r from-transparent via-[#E0B764] to-[#D49D38]" />
      <LotusIcon className="h-3.5 w-5 text-[#D49A2A]" />
      <span className="h-[1px] flex-1 bg-gradient-to-l from-transparent via-[#E0B764] to-[#D49D38]" />
    </div>
  );
}

/* Cycling 3-color card accents for View 1.1 (Terracotta -> Gold -> Tulsi Green, just like your reference image!) */
const ADHYAYA_CARD_PALETTES = [
  {
    lotusText: "text-[#A83E0E]",
    pillClass: "pill-terracotta",
    boxBg: "bg-[#FBEFD9]/85 border-[#F2D9B1]",
  },
  {
    lotusText: "text-[#A26808]",
    pillClass: "pill-gold",
    boxBg: "bg-[#FCF1D6]/85 border-[#EED7A2]",
  },
  {
    lotusText: "text-[#3C5C16]",
    pillClass: "pill-tulsi",
    boxBg: "bg-[#F5F2DC]/85 border-[#DCE0B8]",
  },
] as const;

/* Color accents for View 2.1 horizontal mini-tabs & View 2.2 centered detail card */
const LESSON_STYLES: Record<
  DailyLesson["accent"],
  {
    hover: string;
    numBadge: string;
    leftBar: string;
    modalPill: string;
    modalBorder: string;
  }
> = {
  terracotta: {
    hover:
      "hover:border-[#D3561D] hover:bg-gradient-to-r hover:from-[#FFF6EE] hover:to-[#FFFDF9] hover:shadow-[0_16px_30px_-14px_rgba(211,86,29,0.34)]",
    numBadge:
      "bg-[#FFF0E3] text-[#B84310] border-[#F3C59F] group-hover:bg-[#D3561D] group-hover:text-white group-hover:border-[#D3561D]",
    leftBar: "bg-[#D3561D]",
    modalPill: "pill-terracotta",
    modalBorder: "border-[#E6A073]",
  },
  gold: {
    hover:
      "hover:border-[#C98B14] hover:bg-gradient-to-r hover:from-[#FFFBEF] hover:to-[#FFFDF9] hover:shadow-[0_16px_30px_-14px_rgba(201,139,20,0.34)]",
    numBadge:
      "bg-[#FFF6DB] text-[#966208] border-[#ECCE82] group-hover:bg-[#C98B14] group-hover:text-white group-hover:border-[#C98B14]",
    leftBar: "bg-[#D4971B]",
    modalPill: "pill-gold",
    modalBorder: "border-[#E6C472]",
  },
  tulsi: {
    hover:
      "hover:border-[#3E661A] hover:bg-gradient-to-r hover:from-[#F4FAF0] hover:to-[#FCFDFB] hover:shadow-[0_16px_30px_-14px_rgba(62,102,26,0.3)]",
    numBadge:
      "bg-[#EDF6E6] text-[#355A14] border-[#C4DCAC] group-hover:bg-[#3E661A] group-hover:text-white group-hover:border-[#3E661A]",
    leftBar: "bg-[#4A7420]",
    modalPill: "pill-tulsi",
    modalBorder: "border-[#A9C78D]",
  },
  amber: {
    hover:
      "hover:border-[#A8681E] hover:bg-gradient-to-r hover:from-[#FCF5EA] hover:to-[#FFFDF9] hover:shadow-[0_16px_30px_-14px_rgba(168,104,30,0.32)]",
    numBadge:
      "bg-[#F9ECDA] text-[#885012] border-[#E4C293] group-hover:bg-[#A8681E] group-hover:text-white group-hover:border-[#A8681E]",
    leftBar: "bg-[#B27022]",
    modalPill: "pill-gold",
    modalBorder: "border-[#DEC08D]",
  },
};

const ORGANIZER_WHATSAPP_NUMBER = "919205953723";

const WHATSAPP_JOIN_DETAILS: Record<string, string> = {
  "Har Ghar Gita Pooja & Aarti (20 Dec, 7–10 PM)":
    "I would like to join Har Ghar Gita Pooja & Aarti on 20 December 2026 (7:00 PM – 10:00 PM) as part of Bhagvad Gita Festival 2026, Navi Mumbai.",
  "Gita Knowledge Sessions & Four Sundays Online":
    "I would like to register for the Gita Knowledge Sessions and the Free Four Sundays Online Learning journey.",
  "Shloka Recitation & Group Recitals":
    "I would like to join the Shloka Recitation & Group Recitals programme for Bhagvad Gita Festival 2026.",
  "Join or Host a Gita Circle (8–12 People)":
    "I would like to join or host a Gita Circle (8–12 people) in Navi Mumbai or online.",
  "Culture, Art & Storytelling Showcase":
    "I would like to contribute a creative entry (music, art, theatre, poetry, photography, or video) to Bhagvad Gita Festival 2026.",
  "Volunteer & Creator Collective":
    "I would like to join the BGF 2026 Volunteer & Creator Collective to support outreach, events, design, or book seva.",
  "Four Sundays Online Learning Journey (Free)":
    "I would like to register for the Free Four Sundays Online Bhagavad Gita Learning sessions (1 hour each Sunday, with free study notes).",
  "Join a Gita Circle (Online / Navi Mumbai)":
    "I would like to find and join a Gita Circle near me (online or in Navi Mumbai).",
  "Host a Gita Circle (8–12 People)":
    "I would like to host a Gita Circle (8–12 people) at my home, housing society, or campus. Please share the Host Guide.",
  "Gita Circles — Join or Host":
    "I would like to join or host a Gita Circle for Bhagvad Gita Festival 2026.",
  "Gita Knowledge Sessions":
    "I would like to attend the Bhagavad Gita Knowledge Sessions in Navi Mumbai.",
  "Shloka & Recitation Programme":
    "I would like to participate in the Shloka & Recitation Programme at Bhagvad Gita Festival 2026.",
  "Gita Circles Experience":
    "I would like to join a small-group Gita Circle gathering in Navi Mumbai.",
  "Become a BGF 2026 Volunteer":
    "I would like to volunteer for Bhagvad Gita Festival 2026 (event coordination, book stalls, registrations, or outreach).",
  "Contribute Your Skill — Creator Collective":
    "I would like to contribute my skills (design, video, photography, writing, tech, music, or facilitation) for Bhagvad Gita Festival 2026.",
  "Invite Your Community / Campus / Society":
    "I would like to invite my residential society, college campus, workplace, or community group to participate in Bhagvad Gita Festival 2026.",
  "Festival Sponsorship & Partnership Inquiry":
    "I would like to connect regarding Festival Sponsorship & Partnership opportunities for Bhagvad Gita Festival 2026.",
};

export function App() {
  // View 1.1: Full-screen 18 Adhyayas overlay
  const [isView11Open, setIsView11Open] = useState(false);
  const [streamFilter, setStreamFilter] = useState<"All" | YogaStream>("All");

  // View 2.1: Full-screen Important Lessons horizontal mini-tabs overlay
  const [isView21Open, setIsView21Open] = useState(false);

  // View 2.2: Centered detailed lesson modal over blurred View 2.1
  const [activeLessonIndex, setActiveLessonIndex] = useState<number | null>(
    null
  );

  // Tab 4: Active inline-expanded accordion bar
  const [openActivityId, setOpenActivityId] = useState<string | null>(
    "book-festival"
  );

  const shareOnWhatsApp = () => {
    const text = encodeURIComponent(
      "🪔 Bhagvad Gita Festival 2026 — Navi Mumbai (20 Nov – 20 Dec 2026)\nJoin Har Ghar Gita Pooja & Aarti on Gita Jayanti, 20 December 2026 (7:00 PM – 10:00 PM).\nOne Gita. One prayer. A thousand homes lit with wisdom."
    );
    window.open(`https://wa.me/?text=${text}`, "_blank", "noopener,noreferrer");
  };

  // Lock background scroll & support ESC step-back navigation
  useEffect(() => {
    const anyOverlayOpen = isView11Open || isView21Open;
    document.body.style.overflow = anyOverlayOpen ? "hidden" : "";

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (activeLessonIndex !== null) {
          setActiveLessonIndex(null);
        } else if (isView21Open) {
          setIsView21Open(false);
        } else if (isView11Open) {
          setIsView11Open(false);
        }
      }
    };

    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKey);
    };
  }, [isView11Open, isView21Open, activeLessonIndex]);

  const redirectToWhatsAppJoin = (topic: string) => {
    const detail =
      WHATSAPP_JOIN_DETAILS[topic] ??
      `I would like to participate in "${topic}" for Bhagvad Gita Festival 2026 (Navi Mumbai).`;
    const message = [
      "Hare Krishna! 🙏",
      "",
      detail,
      "",
      `Selected Programme: ${topic}`,
      "My Name: ",
      "Navi Mumbai Node / Area: ",
      "",
      "Please share the next details & schedule.",
    ].join("\n");
    window.open(
      `https://wa.me/${ORGANIZER_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  const filteredAdhyayas =
    streamFilter === "All"
      ? ADHYAYAS
      : ADHYAYAS.filter((item) => item.stream === streamFilter);

  const activeLesson =
    activeLessonIndex !== null ? DAILY_LESSONS[activeLessonIndex] : null;

  return (
    <div className="sacred-cream-page min-h-screen text-[#351A0D]">
      {/* ================= STICKY CREAMY-WHITE HEADER ================= */}
      <header className="sticky top-0 z-30 border-b border-[#EAE0CE]/80 bg-white/85 backdrop-blur-md">
        <div className="mx-auto flex w-full max-w-[1260px] items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8">
          <a href="#top" className="group flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#E5C686] bg-gradient-to-br from-[#FFF8E6] to-[#F7DFA8] font-devanagari text-lg font-bold text-[#C84A16] shadow-sm transition-transform duration-300 group-hover:scale-105">
              ॐ
            </span>
            <div>
              <p className="font-royal text-base font-bold tracking-[0.06em] text-[#351A0D] sm:text-lg">
                BGF NAVI MUMBAI 2026
              </p>
              <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#9E6D2B]">
                Shrimad Bhagavad Gita Festival
              </p>
            </div>
          </a>

          <nav className="hidden items-center gap-6 text-sm font-semibold text-[#5C3D2B] md:flex">
            <button
              type="button"
              onClick={() => setIsView11Open(true)}
              className="transition-colors hover:text-[#D9541E]"
            >
              18 Adhyayas
            </button>
            <button
              type="button"
              onClick={() => setIsView21Open(true)}
              className="transition-colors hover:text-[#D9541E]"
            >
              Important Lessons
            </button>
            <a
              href="#tab-4-activities"
              className="transition-colors hover:text-[#D9541E]"
            >
              Activities
            </a>
            <a
              href="#tab-5-buy-gita"
              className="transition-colors hover:text-[#D9541E]"
            >
              Buy Gita
            </a>
            <a
              href="#tab-6-donate"
              className="transition-colors hover:text-[#D9541E]"
            >
              Donate
            </a>
          </nav>

          <button
            type="button"
            onClick={() =>
              redirectToWhatsAppJoin("Har Ghar Gita Pooja & Aarti (20 Dec, 7–10 PM)")
            }
            className="inline-flex items-center gap-2 rounded-full border border-[#D9541E] bg-gradient-to-r from-[#D9541E] to-[#E57322] px-4 py-2 text-xs font-bold tracking-wide text-white shadow-[0_8px_20px_-8px_rgba(217,84,30,0.65)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_12px_24px_-8px_rgba(217,84,30,0.8)] sm:px-5 sm:text-sm"
          >
            <Flame className="h-4 w-4 text-[#FFE5A8]" />
            <span>Join Festival</span>
          </button>
        </div>
      </header>

      {/* ================= PAGE 1 CANVAS (Balanced Container Width) ================= */}
      <main id="top" className="mx-auto w-full max-w-[1260px] space-y-6 px-4 py-6 sm:space-y-7 sm:px-6 sm:py-8 lg:px-8">
        {/* ===================================================================
            BAND 0 — FULL-WIDTH HERO BANNER IMAGE (ZERO GAPS + CLICKABLE CTA)
        =================================================================== */}
        <section
          aria-label="Bhagwad Gita Jayanti Banner"
          className="group relative w-full overflow-hidden rounded-[26px] border-[1.5px] border-[#E3C180] bg-[#FAF0DF] shadow-[0_24px_55px_-26px_rgba(145,86,18,0.3)] transition-all duration-500 hover:border-[#D49A2A] hover:shadow-[0_30px_65px_-24px_rgba(168,100,18,0.38)]"
        >
          {/* Subtle top golden hairline glow */}
          <div className="pointer-events-none absolute inset-x-0 top-0 z-20 h-[2px] bg-gradient-to-r from-transparent via-[#F0B94A] to-transparent opacity-80" />

          <img
            src={heroBanner}
            alt="Bhagwad Gita Jayanti — BGF Navi Mumbai 2026 (20 Nov – 20 Dec 2026)"
            className="block h-auto w-full select-none"
          />
          <button
            type="button"
            onClick={() => setIsView11Open(true)}
            aria-label="Begin Exploring 18 Adhyayas"
            style={{
              left: "29%",
              top: "70%",
              width: "15%",
              height: "14%",
            }}
            className="absolute z-10 cursor-pointer rounded-full transition-all duration-300 hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D96A1C]"
          />
        </section>

        {/* ===================================================================
            MIDDLE ROW — SIDE-BY-SIDE TAB 1 (18 ADHYAYAS) & TAB 2 (IMPORTANT LESSONS)
            Matches z01.JPG exact 2-column horizontal split!
        =================================================================== */}
        <section className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {/* ---------------- TAB 1: 18 ADHYAYAS (Click -> Opens View 1.1) ---------------- */}
          <button
            type="button"
            onClick={() => setIsView11Open(true)}
            className="group relative flex min-h-[250px] flex-col justify-between overflow-hidden rounded-[26px] border-[1.5px] border-[#EAC69A] bg-gradient-to-br from-[#FFF9F0] via-[#FFFDF8] to-[#FCEBD7] p-7 text-left shadow-[0_16px_38px_-22px_rgba(184,76,18,0.28)] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#D3541A] hover:from-[#FFF4E6] hover:via-[#FFFBF5] hover:to-[#FADDC0] hover:shadow-[0_26px_50px_-20px_rgba(211,84,26,0.42)] sm:p-8"
          >
            {/* Top Saffron-Gold Shimmer Accent */}
            <span className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-[#C8450E] via-[#EC9A2B] to-[#F3C65D] opacity-85 transition-opacity duration-300 group-hover:opacity-100" />

            {/* Subtle Decorative Lotus Watermark */}
            <LotusIcon className="pointer-events-none absolute -bottom-3 -right-3 h-28 w-36 text-[#D96A1C]/[0.07] transition-transform duration-500 group-hover:scale-110 group-hover:text-[#D96A1C]/[0.12]" />

            <div className="relative z-10 space-y-3.5">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-2 rounded-full border border-[#F0C59B] bg-white/95 px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#B84310] shadow-sm transition-colors duration-300 group-hover:border-[#D3541A] group-hover:bg-[#D3541A] group-hover:text-white">
                  <BookOpen className="h-3.5 w-3.5" />
                  <span>Sacred Chapters</span>
                </span>
                <span className="font-royal text-2xl font-extrabold text-[#D3541A]/35 transition-colors duration-300 group-hover:text-[#D3541A]">
                  18
                </span>
              </div>

              <div>
                <h2 className="font-royal text-2xl font-extrabold tracking-[0.03em] text-[#351A0D] sm:text-[1.9rem]">
                  18 Adhyayas
                </h2>
                <p className="mt-1 font-editorial text-lg font-bold italic text-[#A83E0E]">
                  Eighteen Invitations to Live Wisely
                </p>
                <p className="mt-2 max-w-md text-sm leading-relaxed text-[#5E4130]">
                  Open the full-screen chapter sanctuary to explore all 18
                  chapters with Core Insights and practical Take It Into Life
                  wisdom.
                </p>
              </div>
            </div>

            <div className="relative z-10 mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#EED6B8] pt-4">
              <div className="flex flex-wrap gap-1.5 text-[11px] font-bold">
                <span className="rounded-full border border-[#F2C7A2] bg-white/90 px-2.5 py-0.5 text-[#B84310]">
                  Karma
                </span>
                <span className="rounded-full border border-[#EDD189] bg-white/90 px-2.5 py-0.5 text-[#9B6306]">
                  Bhakti
                </span>
                <span className="rounded-full border border-[#C6DBB0] bg-white/90 px-2.5 py-0.5 text-[#385E16]">
                  Jnana
                </span>
              </div>

              <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-[0.14em] text-[#B84310] transition-all duration-300 group-hover:translate-x-1">
                <span>Explore All 18</span>
                <ArrowRight className="h-4 w-4" />
              </span>
            </div>
          </button>

          {/* ---------------- TAB 2: IMPORTANT LESSONS OF GITA (Click -> Opens View 2.1) ---------------- */}
          <button
            type="button"
            onClick={() => setIsView21Open(true)}
            className="group relative flex min-h-[250px] flex-col justify-between overflow-hidden rounded-[26px] border-[1.5px] border-[#C8DDB8] bg-gradient-to-br from-[#F8FCF5] via-[#FDFDF9] to-[#EBF4E5] p-7 text-left shadow-[0_16px_38px_-22px_rgba(58,98,24,0.24)] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#436E1E] hover:from-[#F2F9EC] hover:via-[#FBFDF8] hover:to-[#E0EED7] hover:shadow-[0_26px_50px_-20px_rgba(67,110,30,0.36)] sm:p-8"
          >
            {/* Top Tulsi-Gold Shimmer Accent */}
            <span className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-[#3C6418] via-[#6B9934] to-[#E3AA2E] opacity-85 transition-opacity duration-300 group-hover:opacity-100" />

            {/* Subtle Decorative Watermark */}
            <Compass className="pointer-events-none absolute -bottom-4 -right-4 h-32 w-32 text-[#436E1E]/[0.07] transition-transform duration-500 group-hover:rotate-12 group-hover:scale-110 group-hover:text-[#436E1E]/[0.12]" />

            <div className="relative z-10 space-y-3.5">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-2 rounded-full border border-[#BDD7A9] bg-white/95 px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#355A14] shadow-sm transition-colors duration-300 group-hover:border-[#436E1E] group-hover:bg-[#436E1E] group-hover:text-white">
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>Wisdom to Carry</span>
                </span>
                <span className="font-royal text-2xl font-extrabold text-[#436E1E]/35 transition-colors duration-300 group-hover:text-[#436E1E]">
                  08
                </span>
              </div>

              <div>
                <h2 className="font-royal text-2xl font-extrabold tracking-[0.03em] text-[#243616] sm:text-[1.9rem]">
                  Important Lessons of Gita
                </h2>
                <p className="mt-1 font-editorial text-lg font-bold italic text-[#436E1E]">
                  Daily Teachings for Conscious Living
                </p>
                <p className="mt-2 max-w-md text-sm leading-relaxed text-[#485C39]">
                  Discover eight timeless principles—from knowing the Self to
                  training the mind—presented in interactive horizontal cards
                  with focused explanations.
                </p>
              </div>
            </div>

            <div className="relative z-10 mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#D6E5C9] pt-4">
              <div className="flex flex-wrap gap-1.5 text-[11px] font-bold">
                <span className="rounded-full border border-[#C6DBB0] bg-white/90 px-2.5 py-0.5 text-[#355A14]">
                  Know the Self
                </span>
                <span className="rounded-full border border-[#E5D3A0] bg-white/90 px-2.5 py-0.5 text-[#8F5C0A]">
                  Do Your Duty
                </span>
                <span className="rounded-full border border-[#C6DBB0] bg-white/90 px-2.5 py-0.5 text-[#355A14]">
                  +6 More
                </span>
              </div>

              <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-[0.14em] text-[#355A14] transition-all duration-300 group-hover:translate-x-1">
                <span>Open Lessons</span>
                <ArrowRight className="h-4 w-4" />
              </span>
            </div>
          </button>
        </section>

        {/* ===================================================================
            BAND 3 — BGF FESTIVAL BANNER (Matches z01.JPG bottom & zo5.JPG!)
            Left Gita artwork seamlessly merged + Right Framed Title, Har Ghar Gita,
            Time, Dates & Closing Thought
        =================================================================== */}
        <section
          aria-label="Bhagvad Gita Festival 2026"
          className="group relative min-h-[540px] overflow-hidden rounded-[28px] border-[1.5px] border-[#E0B96C] bg-gradient-to-r from-[#F6E4BE] via-[#FCF3DC] to-[#FFFBF2] shadow-[0_24px_58px_-26px_rgba(155,96,18,0.34)] transition-all duration-500 hover:border-[#C98A1A] hover:shadow-[0_32px_68px_-24px_rgba(168,104,18,0.44)] lg:min-h-[410px]"
        >
          {/* Top Golden Shimmer Rim */}
          <div className="pointer-events-none absolute inset-x-0 top-0 z-20 h-[2px] bg-gradient-to-r from-[#D96A1C] via-[#F0BD4F] to-transparent opacity-85" />

          {/* Left Merged Gita Artwork (True CSS Alpha Feathering — ZERO Box!) */}
          <div className="bgf-art-feather pointer-events-none absolute inset-x-0 top-0 h-[270px] lg:inset-y-0 lg:left-0 lg:right-auto lg:h-full lg:w-[46%]">
            <img
              src="/images/gita-book.jpg"
              alt="Shrimad Bhagavad Gita"
              className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            />
            <div className="absolute inset-0 bg-gradient-to-br from-[#FFF4D6]/15 via-transparent to-[#F6E4BE]/25" />
          </div>

          {/* Right Side — Matches zo5.JPG Layout (Boxed Title + Details + Closing Thought) */}
          <div className="relative z-10 ml-auto flex h-full flex-col justify-between space-y-5 px-6 pb-8 pt-[240px] sm:px-10 lg:w-[60%] lg:py-9 lg:pl-10 lg:pr-10">
            {/* Top Rectangular Title Box (Matches zo5.JPG top box) */}
            <div className="rounded-2xl border-[1.5px] border-[#DFB562] bg-white/88 px-6 py-4 shadow-[0_10px_26px_-16px_rgba(155,96,18,0.38)] backdrop-blur-sm transition-all duration-300 group-hover:border-[#C97B14] group-hover:bg-white">
              <p className="text-[11px] font-extrabold uppercase tracking-[0.24em] text-[#B84310]">
                Navi Mumbai • Citywide Invitation
              </p>
              <h2 className="mt-1 font-royal text-2xl font-extrabold tracking-[0.04em] text-[#351A0D] sm:text-3xl lg:text-[2.1rem]">
                BHAGVAD GITA FESTIVAL 2026
              </h2>
            </div>

            {/* Har Ghar Gita Pooja + Dates + Time */}
            <div className="space-y-3.5">
              {/* Har Ghar Gita Pooja Highlight */}
              <div className="rounded-2xl border border-[#E7C687] bg-white/80 p-4 backdrop-blur-sm transition-all duration-300 hover:border-[#D3541A] hover:bg-white">
                <div className="flex items-start gap-3.5">
                  <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#D3541A] to-[#EA8E26] text-[#FFF0C8] shadow-sm">
                    <Flame className="h-5 w-5" />
                  </span>
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-royal text-base font-extrabold tracking-wide text-[#351A0D] sm:text-lg">
                        Har Ghar Gita Pooja & Aarti
                      </h3>
                      <span className="rounded-full border border-[#F2C39A] bg-[#FFF1E3] px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-[#B84310]">
                        Gita Jayanti Grand Festival
                      </span>
                    </div>
                    <p className="text-xs leading-relaxed text-[#5D4130] sm:text-sm">
                      Let every home become a sanctuary of devotion. Bring the
                      Bhagavad Gita home and join families across Navi Mumbai in
                      a shared evening of prayer, gratitude, and aarti.
                    </p>
                  </div>
                </div>
              </div>

              {/* Dates & Time Strip */}
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="flex items-center gap-3 rounded-2xl border border-[#E8CFA0] bg-white/80 px-4 py-3 backdrop-blur-sm transition-colors hover:border-[#D4971B] hover:bg-white">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#FFF1E3] text-[#C8450E]">
                    <Calendar className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-[#9A6820]">
                      Festival Dates
                    </p>
                    <p className="text-sm font-bold text-[#351A0D]">
                      20 Nov – 20 Dec 2026
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3 rounded-2xl border border-[#E8CFA0] bg-white/80 px-4 py-3 backdrop-blur-sm transition-colors hover:border-[#D4971B] hover:bg-white">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#FFF6DC] text-[#A26808]">
                    <Clock className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-[#9A6820]">
                      Gita Jayanti Pooja Time
                    </p>
                    <p className="text-sm font-bold text-[#351A0D]">
                      20 Dec • 7:00 PM – 10:00 PM
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Closing Thought */}
            <div className="flex flex-wrap items-end justify-between gap-2 border-t border-[#E2C284] pt-4">
              <div>
                <p className="font-editorial text-2xl font-bold italic tracking-wide text-[#B84310] sm:text-[1.85rem]">
                  “Celebrating Wisdom. Inspiring Humanity.”
                </p>
                <p className="mt-0.5 text-[11px] font-bold uppercase tracking-[0.18em] text-[#8A5F22]">
                  One Gita • One Prayer • A Thousand Homes Lit With Wisdom
                </p>
              </div>
              <span className="inline-flex items-center gap-1 text-xs font-bold text-[#3A5F17]">
                <MapPin className="h-3.5 w-3.5" />
                <span>Navi Mumbai</span>
              </span>
            </div>
          </div>
        </section>

        {/* ===================================================================
            TAB 4: WHAT HAPPENS IN BGF — SINGLE UNIFIED CONTAINER (4 -> 4.1–4.6)
        =================================================================== */}
        <section
          id="tab-4-activities"
          aria-label="Tab 4 - Festival Activities"
          className="relative space-y-5 overflow-hidden rounded-[28px] border-[1.5px] border-[#E7CFA2] bg-gradient-to-br from-[#FFFDF9] via-[#FAF3E4] to-[#F6E9CE]/70 p-5 shadow-[0_18px_44px_-24px_rgba(145,86,18,0.22)] sm:p-7 lg:p-8"
        >
          <div className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-[#D95D24] via-[#E8A317] to-[#35583C] opacity-80" />

          <div className="flex flex-col justify-between gap-3 border-b border-[#E5C686]/60 pb-5 md:flex-row md:items-center">
            <div>
              <div className="mb-1.5 inline-flex items-center gap-2.5">
                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#D95D24] font-royal text-sm font-extrabold text-white shadow-sm">
                  4
                </span>
                <span className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#BF4B16]">
                  JOIN THE FESTIVAL • CLICK ANY BAR TO EXPAND INLINE
                </span>
              </div>
              <h2 className="font-royal text-2xl font-extrabold tracking-tight text-[#2A1205] sm:text-4xl">
                There is a place for everyone in BGF
              </h2>
              <p className="mt-1 text-sm font-medium text-[#5C2C12] sm:text-base">
                Come as a learner, reader, performer, host, volunteer, creator
                or supporter — tap any activity below to reveal full details
                right here.
              </p>
            </div>
            <span className="shrink-0 self-start rounded-full border border-[#E2BE74] bg-white/95 px-3.5 py-1.5 text-[11px] font-extrabold uppercase tracking-widest text-[#4A200A] shadow-sm md:self-center">
              6 Ways to Participate
            </span>
          </div>

          <div className="space-y-3.5">
            {TAB4_ACTIVITIES.map((item, idx) => {
              const isOpen = openActivityId === item.id;
              return (
                <div
                  key={item.id}
                  className={`accordion-bar relative overflow-hidden rounded-[20px] ${
                    isOpen ? "is-open" : ""
                  }`}
                >
                  <div
                    className={`absolute bottom-0 left-0 top-0 w-2 ${item.colorBar}`}
                  />

                  <button
                    type="button"
                    onClick={() =>
                      setOpenActivityId(isOpen ? null : item.id)
                    }
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 py-4 pl-6 pr-5 text-left focus:outline-none sm:py-5 sm:pl-8 sm:pr-7"
                  >
                    <div className="flex min-w-0 flex-col gap-2 sm:flex-row sm:items-center sm:gap-5">
                      <div className="flex shrink-0 items-center gap-3">
                        <span
                          className={`rounded-lg border px-2.5 py-1 text-xs font-extrabold ${item.badgeClass}`}
                        >
                          4.{idx + 1}
                        </span>
                        <h3 className="font-royal text-lg font-extrabold tracking-wide text-[#2A1205] sm:text-xl">
                          {item.title}
                        </h3>
                      </div>
                      <p className="line-clamp-1 text-xs font-medium text-[#5C2C12] sm:border-l sm:border-[#E5C686] sm:pl-5 sm:text-sm">
                        {item.tagline}
                      </p>
                    </div>

                    <span className="accordion-chevron flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#E5C686] bg-[#F9F4E8] text-[#2A1205]">
                      <ChevronDown className="h-4 w-4" />
                    </span>
                  </button>

                  <div className="accordion-panel">
                    <div className="accordion-panel-inner">
                      <div className="pb-6 pl-6 pr-5 pt-1 sm:pl-8 sm:pr-7">
                        <div className="space-y-4 rounded-2xl border border-[#E6D0A3] bg-white/90 p-5 sm:p-6">
                          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#EFE0C3] pb-3">
                            <p className="max-w-3xl text-sm font-semibold leading-relaxed text-[#2A1205] sm:text-base">
                              {item.summary}
                            </p>
                            <span className="rounded-md bg-[#F9F4E8] px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-widest text-[#5C2C12]">
                              Details • 4.{idx + 1}
                            </span>
                          </div>

                          <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                            {item.points.map((pt) => (
                              <div
                                key={pt}
                                className="flex items-start gap-2.5 rounded-xl border border-[#EFE2C8] bg-[#FDFBF7]/90 p-3"
                              >
                                <span
                                  className={`mt-1.5 h-2 w-2 shrink-0 rounded-full ${item.colorBar}`}
                                />
                                <span className="text-xs font-medium leading-relaxed text-[#4A200A] sm:text-sm">
                                  {pt}
                                </span>
                              </div>
                            ))}
                          </div>

                          <div className="flex justify-end pt-1">
                            <button
                              type="button"
                              onClick={() => {
                                if (item.ctaTarget === "buy-gita") {
                                  document
                                    .getElementById("tab-5-buy-gita")
                                    ?.scrollIntoView({ behavior: "smooth" });
                                } else {
                                  redirectToWhatsAppJoin(item.joinTopic ?? item.title);
                                }
                              }}
                              className="rounded-xl bg-[#2A1205] px-5 py-2.5 text-xs font-extrabold uppercase tracking-wider text-[#FDFBF7] shadow-sm transition hover:bg-[#BF4B16]"
                            >
                              {item.ctaLabel}
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* ===================================================================
            TAB 5: BUY BHAGAVAD GITA + DEVOTIONAL SHOP — SINGLE UNIFIED CONTAINER
        =================================================================== */}
        <section
          id="tab-5-buy-gita"
          aria-label="Tab 5 - Buy Bhagavad Gita"
          className="relative space-y-5 overflow-hidden rounded-[28px] border-[1.5px] border-[#E2C994] bg-gradient-to-br from-[#FFFDF9] via-[#FBF4E5] to-[#F4E3C1]/75 p-5 shadow-[0_18px_44px_-24px_rgba(145,86,18,0.22)] sm:p-7 lg:p-8"
        >
          <div className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-[#E8A317] via-[#D95D24] to-[#35583C] opacity-80" />

          <div className="flex flex-col justify-between gap-3 border-b border-[#E5C686]/60 pb-5 sm:flex-row sm:items-center">
            <div>
              <div className="mb-1 inline-flex items-center gap-2.5">
                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#E8A317] font-royal text-sm font-extrabold text-[#2A1205] shadow-sm">
                  5
                </span>
                <span className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#C6830A]">
                  HAR GHAR GITA • OFFICIAL EDITIONS
                </span>
              </div>
              <h2 className="font-royal text-2xl font-extrabold tracking-tight text-[#2A1205] sm:text-4xl">
                Buy Shrimad Bhagavad Gita
              </h2>
              <p className="mt-1 text-sm font-medium text-[#5C2C12]">
                One home. One Gita. Choose your preferred language below to
                order directly from the official store.
              </p>
            </div>
            <span className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-full bg-[#2A1205] px-3.5 py-1.5 text-[11px] font-extrabold uppercase tracking-wider text-[#FDFBF7] shadow-sm sm:self-center">
              <span>Official Prabhupada World</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </span>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {GITA_EDITIONS.map((edition) => (
              <a
                key={edition.id}
                href={edition.href}
                target="_blank"
                rel="noopener noreferrer"
                className="gita-buy-card group relative flex items-center gap-4 overflow-hidden rounded-[22px] p-4"
              >
                <div
                  className={`absolute left-0 right-0 top-0 h-1 bg-gradient-to-r ${edition.topBar}`}
                />
                <div
                  className={`flex h-32 w-24 shrink-0 items-center justify-center overflow-hidden rounded-xl border bg-gradient-to-br p-1.5 shadow-sm sm:h-36 sm:w-28 ${edition.frameBg}`}
                >
                  <img
                    src={edition.image}
                    onError={(e) => {
                      const target = e.currentTarget;
                      if (!target.dataset.fallbackApplied) {
                        target.dataset.fallbackApplied = "1";
                        target.src = "/images/gita-book.jpg";
                      }
                    }}
                    alt={edition.alt}
                    className="h-full w-full rounded-lg object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex min-w-0 flex-1 flex-col justify-between py-0.5">
                  <div>
                    <span
                      className={`inline-block rounded-full border px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-widest ${edition.badgeStyle}`}
                    >
                      {edition.badge}
                    </span>
                    <h3 className="mt-1.5 font-royal text-lg font-extrabold leading-snug text-[#2A1205] transition-colors group-hover:text-[#BF4B16] sm:text-xl">
                      {edition.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#5C2C12]">
                      {edition.description}
                    </p>
                  </div>
                  <div
                    className={`mt-3 flex items-center justify-between border-t border-[#EFE0C3] pt-2.5 text-xs font-extrabold ${edition.ctaColor}`}
                  >
                    <span>{edition.ctaLabel}</span>
                    <ExternalLink className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </div>
                </div>
              </a>
            ))}
          </div>

          {/* DEVOTIONAL SHOP BANNER */}
          <a
            href="https://prabhupadaworld.com/collections/shop/"
            target="_blank"
            rel="noopener noreferrer"
            className="shop-banner-card group relative flex flex-col items-start justify-between gap-5 overflow-hidden rounded-[22px] p-5 sm:px-8 sm:py-6 md:flex-row md:items-center"
          >
            <div className="absolute bottom-0 left-0 top-0 w-2 bg-gradient-to-b from-[#35583C] via-[#E8A317] to-[#D95D24]" />

            <div className="flex items-start gap-4 pl-2 sm:items-center">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-[#E5C686] bg-white text-[#B84310] shadow-sm transition-transform group-hover:scale-105">
                <ShoppingBag className="h-6 w-6" />
              </div>
              <div>
                <div className="inline-flex items-center gap-2 text-[10px] font-extrabold uppercase tracking-[0.18em] text-[#28442E]">
                  <span>PRABHUPADA WORLD STORE</span>
                  <span>•</span>
                  <span>DEVOTIONAL ESSENTIALS</span>
                </div>
                <h3 className="mt-0.5 font-royal text-xl font-extrabold text-[#2A1205] transition-colors group-hover:text-[#BF4B16] sm:text-2xl">
                  Shop for Sacred &amp; Devotional Items
                </h3>
                <p className="mt-1 max-w-2xl text-xs text-[#5C2C12] sm:text-sm">
                  Explore Vedic scriptures, japa beads, puja essentials,
                  devotional gifts, and spiritual literature for your home altar
                  and Har Ghar Gita Pooja.
                </p>
              </div>
            </div>

            <span className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-[#2A1205] px-6 py-3 text-xs font-extrabold uppercase tracking-wider text-[#FDFBF7] shadow-md transition-all group-hover:bg-[#28442E]">
              <span>Visit Devotional Shop</span>
              <ExternalLink className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
            </span>
          </a>
        </section>

        {/* ===================================================================
            TAB 6: DONATION & GITA SEVA — SINGLE UNIFIED CONTAINER
        =================================================================== */}
        <section
          id="tab-6-donate"
          aria-label="Tab 6 - Support & Donate"
          className="relative space-y-5 overflow-hidden rounded-[28px] border-[1.5px] border-[#E0B96C] bg-gradient-to-br from-[#FFFDF8] via-[#FAF0DA] to-[#F3DFB8]/80 p-5 shadow-[0_20px_48px_-24px_rgba(155,96,18,0.28)] sm:p-7 lg:p-8"
        >
          <div className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-[#D95D24] via-[#E8A317] to-transparent opacity-85" />

          <div className="border-b border-[#E5C686]/65 pb-4 text-center">
            <div className="mb-1 inline-flex items-center justify-center gap-2">
              <span className="flex h-6 w-6 items-center justify-center rounded-md bg-[#2A1205] font-royal text-xs font-extrabold text-[#FDFBF7]">
                6
              </span>
              <span className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#BF4B16]">
                GITA DAAN • SACRED CONTRIBUTION
              </span>
            </div>
            <h2 className="font-royal text-2xl font-extrabold text-[#2A1205] sm:text-3xl">
              Support the Bhagvad Gita Festival &amp; Gita Daan
            </h2>
          </div>

          <div className="donation-merged-card group relative flex min-h-[380px] flex-col items-center justify-between gap-8 rounded-[24px] p-6 sm:p-8 lg:flex-row lg:p-10">
            <div className="donation-image-left select-none">
              <img
                src="/images/donation-seva.jpg"
                alt="Sharing Shrimad Bhagavad Gita — Vidya Daan & Book Distribution"
                className="h-full w-full object-cover object-[center_18%] transition-transform duration-700 ease-out group-hover:scale-[1.03]"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#F3DFBA]/20 to-[#FBF3E2]" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#E8C78F]/45 via-transparent to-[#FFFDF9]/20" />
            </div>

            <div className="pointer-events-none hidden shrink-0 lg:block lg:w-[40%]" />

            <div className="relative z-10 w-full space-y-5 lg:w-[60%]">
              <div className="space-y-2.5">
                <span className="inline-flex items-center gap-2 rounded-full border border-[#D95D24]/30 bg-white/90 px-3 py-1 text-[10px] font-extrabold uppercase tracking-[0.16em] text-[#BF4B16] shadow-sm">
                  <Flame className="h-3.5 w-3.5 text-[#D95D24]" />
                  <span>VIDYA DAAN IS THE HIGHEST CHARITY</span>
                </span>

                <h3 className="font-royal text-2xl font-extrabold leading-tight text-[#2A1205] sm:text-4xl">
                  Help Place Timeless Wisdom Into Every Home
                </h3>

                <p className="text-sm font-medium leading-relaxed text-[#4A200A] sm:text-base">
                  Your generous offering empowers the{" "}
                  <strong className="text-[#2A1205]">
                    Bhagvad Gita Festival 2026
                  </strong>{" "}
                  — sponsoring Bhagavad Gita copies for students, schools, and
                  families, supporting free Sunday learning sessions, and
                  illuminating Navi Mumbai for{" "}
                  <strong className="text-[#BF4B16]">
                    Har Ghar Gita Pooja &amp; Aarti
                  </strong>
                  .
                </p>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                <div className="rounded-xl border border-[#E5C686] bg-white/85 px-3.5 py-2.5 backdrop-blur-sm">
                  <div className="text-[10px] font-extrabold uppercase tracking-wider text-[#BF4B16]">
                    Gita Distribution
                  </div>
                  <div className="mt-0.5 text-xs font-bold text-[#2A1205]">
                    Sponsor copies for students &amp; homes
                  </div>
                </div>
                <div className="rounded-xl border border-[#E5C686] bg-white/85 px-3.5 py-2.5 backdrop-blur-sm">
                  <div className="text-[10px] font-extrabold uppercase tracking-wider text-[#C6830A]">
                    Free Sessions
                  </div>
                  <div className="mt-0.5 text-xs font-bold text-[#2A1205]">
                    Open talks, circles &amp; shloka recitals
                  </div>
                </div>
                <div className="rounded-xl border border-[#E5C686] bg-white/85 px-3.5 py-2.5 backdrop-blur-sm">
                  <div className="text-[10px] font-extrabold uppercase tracking-wider text-[#28442E]">
                    Community Seva
                  </div>
                  <div className="mt-0.5 text-xs font-bold text-[#2A1205]">
                    Grand Gita Jayanti celebration
                  </div>
                </div>
              </div>

              <div className="flex flex-col justify-between gap-4 border-t border-[#E5C686] pt-3 sm:flex-row sm:items-center">
                <p className="font-editorial text-lg font-bold italic text-[#BF4B16] sm:text-xl">
                  “Give the gift of light that never fades.”
                </p>

                <a
                  href="https://hkmmumbai.com/tsf-pay/ggud"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex shrink-0 items-center justify-center gap-2.5 rounded-2xl border border-[#FFE4A3]/60 bg-gradient-to-r from-[#BF4B16] via-[#D95D24] to-[#E8A317] px-7 py-3.5 text-xs font-extrabold uppercase tracking-wider text-white shadow-[0_12px_28px_-8px_rgba(217,93,36,0.65)] transition-all hover:-translate-y-0.5 hover:brightness-105 active:scale-95 sm:text-sm"
                >
                  <span>Donate Now</span>
                  <ExternalLink className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* ===================================================================
            CLOSING BAND 1: ONLINE LEARNING (Warm Apricot-Cream)
        =================================================================== */}
        <section
          id="online-learning-tab"
          aria-label="Online Learning Journey"
          className="online-shell relative overflow-hidden rounded-[28px] p-6 sm:p-8 lg:p-10"
        >
          <div className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-[#D95D24] via-[#F5B841] to-[#D95D24]" />

          <div className="mb-7 flex flex-col justify-between gap-4 border-b border-[#E8A317]/30 pb-6 lg:flex-row lg:items-end">
            <div className="space-y-1.5">
              <div className="inline-flex items-center gap-2">
                <span className="rounded-full bg-[#D95D24] px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-[0.18em] text-white shadow-sm">
                  ONLINE LEARNING
                </span>
                <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#78472A]">
                  BEGINNER-FRIENDLY • LIVE EVERY SUNDAY
                </span>
              </div>
              <h2 className="font-royal text-2xl font-extrabold tracking-tight text-[#2A1205] sm:text-4xl">
                Four Sundays. Four hours of Gita wisdom.
              </h2>
              <p className="max-w-2xl text-sm font-medium text-[#5C2C12] sm:text-base">
                A simple, welcoming online learning journey — one hour each
                Sunday, open to anyone who wants to begin from wherever they
                are.
              </p>
            </div>

            <span className="inline-flex shrink-0 items-center gap-2 self-start rounded-full bg-[#2A1205] px-4 py-2 text-xs font-extrabold uppercase tracking-wider text-[#FDFBF7] shadow-sm lg:self-end">
              <span className="h-2 w-2 animate-pulse rounded-full bg-[#F5B841]" />
              <span>Free to Attend</span>
            </span>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {/* Sub-Tab 01 */}
            <div className="tri-subcard flex flex-col justify-between rounded-[22px] p-6">
              <div className="absolute inset-x-0 top-0 h-1 bg-[#D95D24]" />
              <div>
                <div className="mb-4 flex items-center justify-between">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#D95D24]/30 bg-[#D95D24]/10 font-royal text-base font-extrabold text-[#BF4B16]">
                    01
                  </span>
                  <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#BF4B16]">
                    Weekly Rhythm
                  </span>
                </div>
                <h3 className="font-royal text-xl font-extrabold text-[#2A1205]">
                  ONE HOUR EACH SUNDAY
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#5C2C12]">
                  Join a guided, beginner-friendly session every Sunday. Learn
                  comfortably at your own pace, from wherever you are.
                </p>
              </div>
              <div className="mt-5 border-t border-[#E8A317]/20 pt-3 text-xs font-bold text-[#BF4B16]">
                Live Interactive Session • 60 Mins
              </div>
            </div>

            {/* Sub-Tab 02 */}
            <div className="tri-subcard flex flex-col justify-between rounded-[22px] p-6">
              <div className="absolute inset-x-0 top-0 h-1 bg-[#E8A317]" />
              <div>
                <div className="mb-4 flex items-center justify-between">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#E8A317]/35 bg-[#E8A317]/15 font-royal text-base font-extrabold text-[#C6830A]">
                    02
                  </span>
                  <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#C6830A]">
                    Guided Journey
                  </span>
                </div>
                <h3 className="font-royal text-xl font-extrabold text-[#2A1205]">
                  FOUR HOURS OF LEARNING
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#5C2C12]">
                  Explore key teachings, practical life reflections, and
                  selected Bhagavad Gita verses across four structured weekly
                  sessions.
                </p>
              </div>
              <div className="mt-5 border-t border-[#E8A317]/20 pt-3 text-xs font-bold text-[#C6830A]">
                Selected Verses • Real-Life Reflections
              </div>
            </div>

            {/* Sub-Tab 03 */}
            <div className="tri-subcard flex flex-col justify-between rounded-[22px] p-6">
              <div className="absolute inset-x-0 top-0 h-1 bg-[#35583C]" />
              <div>
                <div className="mb-4 flex items-center justify-between">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#35583C]/30 bg-[#35583C]/10 font-royal text-base font-extrabold text-[#28442E]">
                    03
                  </span>
                  <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#28442E]">
                    Takeaway Kit
                  </span>
                </div>
                <h3 className="font-royal text-xl font-extrabold text-[#2A1205]">
                  FREE NOTES TO KEEP
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#5C2C12]">
                  Receive simple, well-crafted session notes and daily takeaways
                  to revisit, reflect on, and share with family or friends.
                </p>
              </div>
              <div className="mt-5 border-t border-[#E8A317]/20 pt-3 text-xs font-bold text-[#28442E]">
                Downloadable Summary &amp; Insights
              </div>
            </div>
          </div>

          <div className="mt-6 flex flex-col items-center justify-between gap-4 rounded-2xl bg-[#2A1205] px-5 py-4 text-[#FDFBF7] shadow-md sm:flex-row sm:px-7">
            <div className="text-center sm:text-left">
              <p className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#F5B841]">
                START WITH CURIOSITY • TAKE ONE LEARNING INTO DAILY LIFE
              </p>
              <p className="font-editorial text-lg font-bold italic text-white sm:text-xl">
                Change your life, one insight at a time.
              </p>
            </div>
            <button
              type="button"
              onClick={() =>
                redirectToWhatsAppJoin("Four Sundays Online Learning Journey (Free)")
              }
              className="shrink-0 rounded-xl bg-gradient-to-r from-[#F5B841] to-[#E8A317] px-6 py-3 text-xs font-extrabold uppercase tracking-wider text-[#2A1205] shadow-md transition hover:brightness-105"
            >
              Register for Four Sundays →
            </button>
          </div>
        </section>

        {/* ===================================================================
            CLOSING BAND 2: GITA CIRCLES (Soft Tulsi-Pearl)
        =================================================================== */}
        <section
          id="gita-circles-tab"
          aria-label="Gita Circles"
          className="circles-shell relative overflow-hidden rounded-[28px] p-6 sm:p-8 lg:p-10"
        >
          <div className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-[#28442E] via-[#35583C] to-[#E8A317]" />

          <div className="mb-7 flex flex-col justify-between gap-4 border-b border-[#35583C]/25 pb-6 lg:flex-row lg:items-end">
            <div className="space-y-1.5">
              <div className="inline-flex items-center gap-2">
                <span className="rounded-full bg-[#28442E] px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-[0.18em] text-white shadow-sm">
                  GITA CIRCLES
                </span>
                <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#28442E]">
                  ONLINE + OFFLINE • NAVI MUMBAI COMMUNITIES
                </span>
              </div>
              <h2 className="font-royal text-2xl font-extrabold tracking-tight text-[#1F3524] sm:text-4xl">
                Small circles. Meaningful conversations.
              </h2>
              <p className="max-w-2xl text-sm font-medium text-[#3D5742] sm:text-base">
                Join a friendly group to read, discuss, and bring the Bhagavad
                Gita into everyday living — open to families, students, friends,
                and housing societies.
              </p>
            </div>

            <span className="shrink-0 self-start rounded-full border border-[#35583C]/30 bg-white/90 px-4 py-2 text-xs font-extrabold uppercase tracking-wider text-[#28442E] shadow-sm lg:self-end">
              8–12 People Per Circle
            </span>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {/* Circle Sub-Tab 01 */}
            <div className="tri-subcard-sage flex flex-col justify-between rounded-[22px] p-6">
              <div className="absolute inset-x-0 top-0 h-1 bg-[#35583C]" />
              <div>
                <div className="mb-4 flex items-center justify-between">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#35583C]/30 bg-[#35583C]/10 font-royal text-base font-extrabold text-[#28442E]">
                    01
                  </span>
                  <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#28442E]">
                    Zero Prior Knowledge
                  </span>
                </div>
                <h3 className="font-royal text-xl font-extrabold text-[#1F3524]">
                  JOIN A CIRCLE
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#435B48]">
                  Take part in an online or in-person group near your Navi
                  Mumbai node. No prior knowledge of scripture is needed —
                  simply bring an open mind.
                </p>
              </div>
              <button
                type="button"
                onClick={() =>
                  redirectToWhatsAppJoin("Join a Gita Circle (Online / Navi Mumbai)")
                }
                className="mt-5 border-t border-[#35583C]/20 pt-3 text-left text-xs font-extrabold uppercase tracking-wider text-[#28442E] transition hover:text-[#BF4B16]"
              >
                Find a Circle Near You
              </button>
            </div>

            {/* Circle Sub-Tab 02 */}
            <div className="tri-subcard-sage flex flex-col justify-between rounded-[22px] p-6">
              <div className="absolute inset-x-0 top-0 h-1 bg-[#E8A317]" />
              <div>
                <div className="mb-4 flex items-center justify-between">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#E8A317]/35 bg-[#E8A317]/15 font-royal text-base font-extrabold text-[#C6830A]">
                    02
                  </span>
                  <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#C6830A]">
                    Home / Society / Campus
                  </span>
                </div>
                <h3 className="font-royal text-xl font-extrabold text-[#1F3524]">
                  HOST A CIRCLE
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#435B48]">
                  Bring 8–12 people together at home, in your residential
                  society, college campus, or community space. We provide simple
                  reading guides to help you host effortlessly.
                </p>
              </div>
              <button
                type="button"
                onClick={() => redirectToWhatsAppJoin("Host a Gita Circle (8–12 People)")}
                className="mt-5 border-t border-[#35583C]/20 pt-3 text-left text-xs font-extrabold uppercase tracking-wider text-[#C6830A] transition hover:text-[#BF4B16]"
              >
                Request Host Guide
              </button>
            </div>

            {/* Circle Sub-Tab 03 */}
            <div className="tri-subcard-sage flex flex-col justify-between rounded-[22px] p-6">
              <div className="absolute inset-x-0 top-0 h-1 bg-[#D95D24]" />
              <div>
                <div className="mb-4 flex items-center justify-between">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#D95D24]/30 bg-[#D95D24]/10 font-royal text-base font-extrabold text-[#BF4B16]">
                    03
                  </span>
                  <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#BF4B16]">
                    Shared Habit
                  </span>
                </div>
                <h3 className="font-royal text-xl font-extrabold text-[#1F3524]">
                  KEEP THE CONVERSATION GOING
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#435B48]">
                  Read a short passage together, share honest reflections,
                  listen to diverse perspectives, and build an uplifting weekly
                  habit of growing together.
                </p>
              </div>
              <div className="mt-5 border-t border-[#35583C]/20 pt-3 text-xs font-bold text-[#BF4B16]">
                Read • Reflect • Grow Together
              </div>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#35583C]/25 bg-white/85 px-5 py-3.5">
            <div className="flex flex-wrap items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#28442E]">
              <span className="rounded-md bg-[#35583C]/10 px-2.5 py-1">
                Online + Offline
              </span>
              <span>•</span>
              <span>
                Open to Families, Students, Friends &amp; Communities
              </span>
            </div>
            <button
              type="button"
              onClick={() => redirectToWhatsAppJoin("Gita Circles — Join or Host")}
              className="rounded-xl bg-[#28442E] px-5 py-2 text-xs font-extrabold uppercase tracking-wider text-white shadow-sm transition hover:bg-[#2A1205]"
            >
              Join / Host a Circle
            </button>
          </div>
        </section>

        {/* ===================================================================
            CLOSING BAND 3: FESTIVAL EXPERIENCES (Royal Champagne & Gold)
        =================================================================== */}
        <section
          id="festival-experiences-tab"
          aria-label="Festival Experiences"
          className="space-y-6 pt-2"
        >
          <div className="mx-auto max-w-4xl rounded-[24px] border-[1.5px] border-[#E5C686] bg-gradient-to-r from-[#FFFDF8] via-[#FAF0DA] to-[#FFFDF8] px-6 py-6 text-center shadow-sm sm:px-10">
            <span className="mb-2 inline-block rounded-full border border-[#E5C686] bg-white px-3.5 py-1 text-[10px] font-extrabold uppercase tracking-[0.22em] text-[#BF4B16] shadow-sm">
              FESTIVAL EXPERIENCES
            </span>
            <h2 className="font-royal text-3xl font-extrabold tracking-tight text-[#2A1205] sm:text-4xl">
              Listen. Learn. Recite. Reflect.
            </h2>
            <p className="mx-auto mt-2 max-w-2xl text-sm font-medium text-[#5C2C12] sm:text-base">
              A welcoming programme crafted for first-time readers, families,
              students, and lifelong learners.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {/* Experience 01 */}
            <article className="experience-tall-card flex min-h-[305px] flex-col justify-between rounded-[26px] p-7 sm:p-8">
              <div className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-[#BF4B16] to-[#F5B841]" />
              <div>
                <div className="mb-5 flex items-center justify-between">
                  <span className="font-royal text-3xl font-extrabold text-[#D95D24]">
                    01
                  </span>
                  <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-[#D95D24]/25 bg-[#D95D24]/10 text-[#BF4B16]">
                    <Mic className="h-5 w-5" />
                  </span>
                </div>
                <h3 className="font-royal text-xl font-extrabold leading-snug text-[#2A1205] sm:text-2xl">
                  GITA KNOWLEDGE SESSIONS
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#5C2C12] sm:text-[15px]">
                  Accessible talks on the 18 chapters, practical life questions,
                  and thoughtful conversations with knowledgeable speakers.
                </p>
              </div>
              <div className="mt-6 flex items-center justify-between border-t border-[#E8A317]/25 pt-4">
                <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#78472A]">
                  Ask • Reflect • Discuss
                </span>
                <button
                  type="button"
                  onClick={() => redirectToWhatsAppJoin("Gita Knowledge Sessions")}
                  className="text-xs font-extrabold uppercase tracking-wider text-[#BF4B16] hover:underline"
                >
                  Attend
                </button>
              </div>
            </article>

            {/* Experience 02 */}
            <article className="experience-tall-card flex min-h-[305px] flex-col justify-between rounded-[26px] p-7 sm:p-8">
              <div className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-[#E8A317] to-[#D95D24]" />
              <div>
                <div className="mb-5 flex items-center justify-between">
                  <span className="font-royal text-3xl font-extrabold text-[#E8A317]">
                    02
                  </span>
                  <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-[#E8A317]/35 bg-[#E8A317]/15 font-devanagari text-lg font-bold text-[#9B6306]">
                    ॐ
                  </span>
                </div>
                <h3 className="font-royal text-xl font-extrabold leading-snug text-[#2A1205] sm:text-2xl">
                  SHLOKA &amp; RECITATION
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#5C2C12] sm:text-[15px]">
                  Group recitals, guided pronunciation practice, meaning-led
                  learning, and joyful opportunities for children and adults
                  alike.
                </p>
              </div>
              <div className="mt-6 flex items-center justify-between border-t border-[#E8A317]/25 pt-4">
                <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#78472A]">
                  All Ages Welcome
                </span>
                <button
                  type="button"
                  onClick={() => redirectToWhatsAppJoin("Shloka & Recitation Programme")}
                  className="text-xs font-extrabold uppercase tracking-wider text-[#C6830A] hover:underline"
                >
                  Participate
                </button>
              </div>
            </article>

            {/* Experience 03 */}
            <article className="experience-tall-card flex min-h-[305px] flex-col justify-between rounded-[26px] p-7 sm:p-8">
              <div className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-[#35583C] to-[#E8A317]" />
              <div>
                <div className="mb-5 flex items-center justify-between">
                  <span className="font-royal text-3xl font-extrabold text-[#35583C]">
                    03
                  </span>
                  <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-[#35583C]/25 bg-[#35583C]/10 text-[#28442E]">
                    <LotusIcon className="h-5 w-6" />
                  </span>
                </div>
                <h3 className="font-royal text-xl font-extrabold leading-snug text-[#2A1205] sm:text-2xl">
                  GITA CIRCLES
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#5C2C12] sm:text-[15px]">
                  Small-group gatherings where people read together, ask honest
                  questions, listen deeply, and connect the teachings with
                  everyday life.
                </p>
              </div>
              <div className="mt-6 flex items-center justify-between border-t border-[#E8A317]/25 pt-4">
                <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#78472A]">
                  Small Group Sharing
                </span>
                <button
                  type="button"
                  onClick={() => redirectToWhatsAppJoin("Gita Circles Experience")}
                  className="text-xs font-extrabold uppercase tracking-wider text-[#28442E] hover:underline"
                >
                  Join Group
                </button>
              </div>
            </article>
          </div>

          <p className="text-center font-editorial text-lg font-bold italic text-[#4A200A] sm:text-xl">
            “No prior knowledge needed. Curiosity is enough to begin.”
          </p>
        </section>

        {/* ===================================================================
            CLOSING BAND 4: MAKE IT A PEOPLE MOVEMENT — 4 HORIZONTAL SUB-TABS
        =================================================================== */}
        <section
          id="people-movement-tab"
          aria-label="Make It a People Movement"
          className="space-y-4 pt-2"
        >
          <div className="flex flex-col justify-between gap-3 border-b-2 border-[#E8A317]/35 pb-3 md:flex-row md:items-end">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#BF4B16]">
                MAKE IT A PEOPLE MOVEMENT
              </span>
              <h2 className="mt-1 font-royal text-2xl font-extrabold text-[#2A1205] sm:text-4xl">
                The festival grows when people create it together
              </h2>
            </div>
            <p className="max-w-md text-sm font-medium text-[#5C2C12] md:text-right">
              Every participant can become a host, contributor, or bridge to
              someone new.
            </p>
          </div>

          <div className="space-y-3.5">
            {/* Horizontal Bar 01 */}
            <button
              type="button"
              onClick={() => redirectToWhatsAppJoin("Host a Gita Circle (8–12 People)")}
              className="movement-hbar group flex w-full flex-col justify-between gap-4 rounded-[20px] py-5 pl-6 pr-5 text-left sm:flex-row sm:items-center sm:pl-8 sm:pr-7"
            >
              <span className="absolute bottom-0 left-0 top-0 w-2 bg-[#D95D24]" />
              <div className="flex min-w-0 flex-col gap-2 md:flex-row md:items-center md:gap-6">
                <div className="flex shrink-0 items-center gap-3.5">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#D95D24] font-royal text-base font-extrabold text-white shadow-sm">
                    01
                  </span>
                  <h3 className="font-royal text-lg font-extrabold tracking-wide text-[#2A1205] transition-colors group-hover:text-[#BF4B16] sm:text-xl">
                    HOST A GITA CIRCLE
                  </h3>
                </div>
                <p className="text-sm font-medium text-[#5C2C12] md:border-l md:border-[#E8A317]/35 md:pl-6">
                  Bring 8–12 people together at home, a community space, college
                  campus, or online.
                </p>
              </div>
              <span className="inline-flex shrink-0 items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#BF4B16]">
                <span>Become a Host</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
              </span>
            </button>

            {/* Horizontal Bar 02 */}
            <button
              type="button"
              onClick={() => redirectToWhatsAppJoin("Become a BGF 2026 Volunteer")}
              className="movement-hbar group flex w-full flex-col justify-between gap-4 rounded-[20px] py-5 pl-6 pr-5 text-left sm:flex-row sm:items-center sm:pl-8 sm:pr-7"
            >
              <span className="absolute bottom-0 left-0 top-0 w-2 bg-[#E8A317]" />
              <div className="flex min-w-0 flex-col gap-2 md:flex-row md:items-center md:gap-6">
                <div className="flex shrink-0 items-center gap-3.5">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#E8A317] font-royal text-base font-extrabold text-[#2A1205] shadow-sm">
                    02
                  </span>
                  <h3 className="font-royal text-lg font-extrabold tracking-wide text-[#2A1205] transition-colors group-hover:text-[#C6830A] sm:text-xl">
                    BECOME A VOLUNTEER
                  </h3>
                </div>
                <p className="text-sm font-medium text-[#5C2C12] md:border-l md:border-[#E8A317]/35 md:pl-6">
                  Help with event coordination, guest support, book stalls,
                  registrations, outreach, or logistics.
                </p>
              </div>
              <span className="inline-flex shrink-0 items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#C6830A]">
                <span>Volunteer Now</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
              </span>
            </button>

            {/* Horizontal Bar 03 */}
            <button
              type="button"
              onClick={() =>
                redirectToWhatsAppJoin("Contribute Your Skill — Creator Collective")
              }
              className="movement-hbar group flex w-full flex-col justify-between gap-4 rounded-[20px] py-5 pl-6 pr-5 text-left sm:flex-row sm:items-center sm:pl-8 sm:pr-7"
            >
              <span className="absolute bottom-0 left-0 top-0 w-2 bg-[#35583C]" />
              <div className="flex min-w-0 flex-col gap-2 md:flex-row md:items-center md:gap-6">
                <div className="flex shrink-0 items-center gap-3.5">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#35583C] font-royal text-base font-extrabold text-white shadow-sm">
                    03
                  </span>
                  <h3 className="font-royal text-lg font-extrabold tracking-wide text-[#2A1205] transition-colors group-hover:text-[#28442E] sm:text-xl">
                    CONTRIBUTE YOUR SKILL
                  </h3>
                </div>
                <p className="text-sm font-medium text-[#5C2C12] md:border-l md:border-[#E8A317]/35 md:pl-6">
                  Offer design, video, photography, writing, technology, music,
                  storytelling, or facilitation.
                </p>
              </div>
              <span className="inline-flex shrink-0 items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#28442E]">
                <span>Offer a Skill</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
              </span>
            </button>

            {/* Horizontal Bar 04 */}
            <button
              type="button"
              onClick={() =>
                redirectToWhatsAppJoin("Invite Your Community / Campus / Society")
              }
              className="movement-hbar group flex w-full flex-col justify-between gap-4 rounded-[20px] py-5 pl-6 pr-5 text-left sm:flex-row sm:items-center sm:pl-8 sm:pr-7"
            >
              <span className="absolute bottom-0 left-0 top-0 w-2 bg-[#B87D28]" />
              <div className="flex min-w-0 flex-col gap-2 md:flex-row md:items-center md:gap-6">
                <div className="flex shrink-0 items-center gap-3.5">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#B87D28] font-royal text-base font-extrabold text-white shadow-sm">
                    04
                  </span>
                  <h3 className="font-royal text-lg font-extrabold tracking-wide text-[#2A1205] transition-colors group-hover:text-[#9A6314] sm:text-xl">
                    INVITE YOUR COMMUNITY
                  </h3>
                </div>
                <p className="text-sm font-medium text-[#5C2C12] md:border-l md:border-[#E8A317]/35 md:pl-6">
                  Bring friends, family, colleagues, students, housing
                  societies, and local groups into the celebration.
                </p>
              </div>
              <span className="inline-flex shrink-0 items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#9A6314]">
                <span>Invite People</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
              </span>
            </button>
          </div>
        </section>
      </main>

      {/* ===================================================================
          CLOSING BAND 5 (COMPACT OBSIDIAN BLACK FINALE): CREDITS, PARTNERS & SPONSORS
      =================================================================== */}
      <footer
        id="partners-credits-black"
        aria-label="Credits, Partners and Sponsors"
        className="obsidian-finale mt-6 text-[#F7EFE2]"
      >
        <div className="pointer-events-none absolute -right-24 -top-24 h-[320px] w-[320px] rounded-full border-[20px] border-[#D95D24]/10" />
        <div className="pointer-events-none absolute -right-10 -top-10 h-[220px] w-[220px] rounded-full border-[14px] border-[#F5B841]/15" />

        <div className="relative z-10 mx-auto w-full max-w-[1260px] space-y-5 px-4 pb-5 pt-6 sm:px-6 lg:px-8">
          {/* Crisp Top Header */}
          <div className="flex flex-col justify-between gap-3 border-b border-[#F5B841]/30 pb-4 lg:flex-row lg:items-center">
            <div className="space-y-1">
              <span className="inline-flex items-center rounded-full border border-[#FFD166]/50 bg-[#F5B841]/20 px-3 py-0.5 text-[10.5px] font-extrabold uppercase tracking-[0.2em] text-[#FFE08A]">
                OUR PARTNERS, SPONSORS &amp; MEMBERS
              </span>
              <h2 className="font-royal text-2xl font-extrabold leading-tight tracking-tight text-white sm:text-3xl">
                Together, we bring wisdom to every home.
              </h2>
            </div>

            <div className="flex shrink-0 flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() =>
                  redirectToWhatsAppJoin("Festival Sponsorship & Partnership Inquiry")
                }
                className="rounded-xl bg-gradient-to-r from-[#FFD166] to-[#F59E0B] px-5 py-2.5 text-xs font-extrabold uppercase tracking-wider text-[#140C07] shadow-[0_8px_22px_-8px_rgba(245,184,65,0.6)] transition hover:brightness-110"
              >
                Become a Partner →
              </button>
              <button
                type="button"
                onClick={shareOnWhatsApp}
                className="rounded-xl border border-[#FFD166]/45 bg-white/10 px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-white/20"
              >
                Share on WhatsApp
              </button>
            </div>
          </div>

          {/* IN ASSOCIATION WITH & MEMBERS */}
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {/* Member Card 1: Srila Prabhupada's Hare Krishna Movement */}
            <div className="dark-association-card flex items-center gap-4 rounded-2xl p-4">
              <div className="flex h-16 w-28 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-[#FFD166]/55 bg-[#0074BC] p-0.5 shadow-md sm:h-[72px] sm:w-[124px]">
                <img
                  src={hkmLogo}
                  alt="Srila Prabhupada's Hare Krishna Movement"
                  className="h-full w-full object-contain"
                />
              </div>

              <div className="min-w-0 space-y-1">
                <span className="block text-[10px] font-extrabold uppercase tracking-[0.18em] text-[#FFD166]">
                  SPIRITUAL INITIATIVE
                </span>
                <h3 className="font-royal text-base font-extrabold leading-snug text-white sm:text-lg">
                  Srila Prabhupada’s Hare Krishna Movement
                </h3>
                <p className="text-xs font-medium leading-snug text-[#F2E8D7] sm:text-[13px]">
                  Har Ghar Gita Pooja, Shloka Recitals &amp; Book Seva
                </p>
              </div>
            </div>

            {/* Member Card 2: Rashtriya Amit Shah Yuva Sangathan */}
            <div className="dark-association-card flex items-center gap-4 rounded-2xl p-4">
              <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-full shadow-md sm:h-[72px] sm:w-[72px]">
                <img
                  src={rasysLogo}
                  alt="Rashtriya Amit Shah Yuva Sangathan"
                  className="h-full w-full rounded-full object-cover"
                />
              </div>

              <div className="min-w-0 space-y-1">
                <span className="block text-[10px] font-extrabold uppercase tracking-[0.18em] text-[#FFA96B]">
                  IN ASSOCIATION WITH
                </span>
                <h3 className="font-royal text-base font-extrabold leading-snug text-white sm:text-lg">
                  Rashtriya Amit Shah Yuva Sangathan
                </h3>
                <p className="text-xs font-medium leading-snug text-[#F2E8D7] sm:text-[13px]">
                  <span className="font-devanagari font-semibold text-[#FFD166]">
                    देश प्रथम, युवा सदैव
                  </span>{" "}
                  • Youth &amp; Community Outreach
                </p>
              </div>
            </div>
          </div>

          {/* SPONSORSHIP CATEGORIES (Clean High-Contrast 6-Card Grid) */}
          <div>
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <span className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#FFD166]">
                SPONSORSHIP CATEGORIES
              </span>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-6">
              <div className="dark-sponsor-slot rounded-xl p-4">
                <span className="text-[10px] font-extrabold uppercase tracking-[0.14em] text-[#FFD166]">
                  TITLE SPONSOR
                </span>
                <h4 className="mt-1 font-royal text-sm font-bold text-white sm:text-[15px]">
                  Presenting Partner
                </h4>
                <p className="mt-1 text-xs leading-snug text-[#EFE5D5]">
                  Lead festival &amp; finale visibility
                </p>
              </div>

              <div className="dark-sponsor-slot rounded-xl p-4">
                <span className="text-[10px] font-extrabold uppercase tracking-[0.14em] text-[#FFA96B]">
                  KNOWLEDGE
                </span>
                <h4 className="mt-1 font-royal text-sm font-bold text-white sm:text-[15px]">
                  Wisdom Partner
                </h4>
                <p className="mt-1 text-xs leading-snug text-[#EFE5D5]">
                  Sunday talks &amp; free study notes
                </p>
              </div>

              <div className="dark-sponsor-slot rounded-xl p-4">
                <span className="text-[10px] font-extrabold uppercase tracking-[0.14em] text-[#6EE7B7]">
                  BOOK SEVA
                </span>
                <h4 className="mt-1 font-royal text-sm font-bold text-white sm:text-[15px]">
                  Book Distribution
                </h4>
                <p className="mt-1 text-xs leading-snug text-[#EFE5D5]">
                  Gita copies for students &amp; homes
                </p>
              </div>

              <div className="dark-sponsor-slot rounded-xl p-4">
                <span className="text-[10px] font-extrabold uppercase tracking-[0.14em] text-[#FFD166]">
                  YOUTH IMPACT
                </span>
                <h4 className="mt-1 font-royal text-sm font-bold text-white sm:text-[15px]">
                  Youth Partner
                </h4>
                <p className="mt-1 text-xs leading-snug text-[#EFE5D5]">
                  Colleges &amp; campus Gita Circles
                </p>
              </div>

              <div className="dark-sponsor-slot rounded-xl p-4">
                <span className="text-[10px] font-extrabold uppercase tracking-[0.14em] text-[#FFA96B]">
                  DIGITAL &amp; MEDIA
                </span>
                <h4 className="mt-1 font-royal text-sm font-bold text-white sm:text-[15px]">
                  Media Partner
                </h4>
                <p className="mt-1 text-xs leading-snug text-[#EFE5D5]">
                  Livestreaming &amp; digital outreach
                </p>
              </div>

              <div className="dark-sponsor-slot rounded-xl p-4">
                <span className="text-[10px] font-extrabold uppercase tracking-[0.14em] text-[#6EE7B7]">
                  HOSPITALITY
                </span>
                <h4 className="mt-1 font-royal text-sm font-bold text-white sm:text-[15px]">
                  Venue Partner
                </h4>
                <p className="mt-1 text-xs leading-snug text-[#EFE5D5]">
                  Event halls &amp; festival prasadam
                </p>
              </div>
            </div>
          </div>

          {/* Compact Final Credits Bottom Bar */}
          <div className="flex flex-col items-center justify-between gap-2 border-t border-[#F5B841]/25 pt-4 text-center md:flex-row md:text-left">
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#FFD166]/50 bg-[#F5B841]/20 font-devanagari text-sm font-bold text-[#FFD166]">
                ॐ
              </span>
              <p className="font-royal text-xs font-extrabold tracking-wider text-white sm:text-sm">
                BHAGVAD GITA FESTIVAL 2026 • NAVI MUMBAI •{" "}
                <span className="text-[#FFD166]">20 NOV – 20 DEC 2026</span>
              </p>
            </div>

            <p className="text-xs font-medium text-[#EBDCC4]">
              Celebrating Wisdom. Inspiring Humanity. • © 2026 BGF Navi Mumbai
            </p>
          </div>
        </div>
      </footer>

      {/* =====================================================================
          VIEW 1.1 — FULL-SCREEN 18 ADHYAYAS GRID
          Styled directly after "Three Yogas of Wisdom and Liberation (1).png"!
      ===================================================================== */}
      {isView11Open && (
        <div
          className="sacred-cream-page animate-overlay-in fixed inset-0 z-50 flex flex-col bg-[#FDFBF6]"
          role="dialog"
          aria-modal="true"
          aria-label="18 Adhyayas of Shrimad Bhagavad Gita"
        >
          {/* Sticky Full-Width Top Bar */}
          <div className="border-b border-[#E5CA94] bg-[#FFFDF8] px-4 py-4 shadow-sm sm:px-6 lg:px-10">
            <div className="flex w-full flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-[11px] font-extrabold uppercase tracking-[0.22em] text-[#B84310]">
                  Shrimad Bhagavad Gita • All 18 Chapters
                </p>
                <h2 className="font-royal text-2xl font-extrabold text-[#351A0D] sm:text-3xl">
                  18 Adhyayas —{" "}
                  <span className="font-editorial italic font-bold text-[#B84310]">
                    18 Invitations to Live Wisely
                  </span>
                </h2>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {(["All", "Karma", "Bhakti", "Jnana"] as const).map((tab) => {
                  const active = streamFilter === tab;
                  return (
                    <button
                      key={tab}
                      type="button"
                      onClick={() => setStreamFilter(tab)}
                      className={`rounded-full border px-4 py-1.5 text-xs font-bold tracking-wide transition-all ${
                        active
                          ? "border-[#B84310] bg-[#B84310] text-white shadow-sm"
                          : "border-[#E3C690] bg-[#FFF9EC] text-[#5B3B24] hover:border-[#C98A1A] hover:bg-[#FFF2D4]"
                      }`}
                    >
                      {tab === "All" ? "All 18" : `${tab} Yoga`}
                    </button>
                  );
                })}

                <button
                  type="button"
                  onClick={() => setIsView11Open(false)}
                  className="ml-1 inline-flex items-center gap-1.5 rounded-full border border-[#DEC18B] bg-white px-4 py-1.5 text-xs font-bold text-[#351A0D] transition-colors hover:border-[#B84310] hover:bg-[#FFF1E5] hover:text-[#B84310]"
                >
                  <X className="h-4 w-4" />
                  <span>Close</span>
                </button>
              </div>
            </div>
          </div>

          {/* Scrollable Full-Width 18 Adhyayas Cards Grid */}
          <div className="golden-scroll flex-1 overflow-y-auto px-4 py-6 sm:px-6 lg:px-10">
            <div className="grid w-full auto-rows-fr grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {filteredAdhyayas.map((chapter, idx) => {
                const palette = ADHYAYA_CARD_PALETTES[idx % 3];
                return (
                  <article
                    key={chapter.number}
                    className="adhyaya-gold-card flex h-full flex-col justify-between rounded-[24px] p-6 transition-all duration-300 hover:-translate-y-1.5"
                  >
                    {/* Top Header: Book Pill + Sanskrit Title + Lotus Subtitle + Gold Divider */}
                    <div>
                      <div className="inline-flex items-center gap-2 rounded-full bg-[#F8E2B4] px-3.5 py-1 text-xs font-extrabold uppercase tracking-[0.12em] text-[#6B3110]">
                        <BookOpen className="h-3.5 w-3.5 text-[#9C3B0C]" />
                        <span>ADHYAYA {chapter.number}</span>
                      </div>

                      <h3 className="mt-3.5 font-editorial text-[1.75rem] font-bold leading-[1.16] text-[#3C1B0D]">
                        {chapter.sanskrit}
                      </h3>

                      <div
                        className={`mt-2 flex items-center gap-2 font-editorial text-lg font-bold italic ${palette.lotusText}`}
                      >
                        <LotusIcon className="h-4 w-6 shrink-0" />
                        <span>{chapter.english}</span>
                      </div>

                      <GoldLotusDivider />
                    </div>

                    {/* Core Insight & Take It Into Life Boxes (Matching Reference Card Exactly) */}
                    <div className="space-y-4">
                      {/* CORE INSIGHT */}
                      <div
                        className={`relative rounded-2xl border px-4 pb-4 pt-5 ${palette.boxBg}`}
                      >
                        <span
                          className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-extrabold uppercase tracking-[0.12em] text-white ${palette.pillClass}`}
                        >
                          <Target className="h-3.5 w-3.5" />
                          <span>CORE INSIGHT</span>
                        </span>
                        <p className="mt-2.5 text-[14px] font-medium leading-relaxed text-[#2D1A0E]">
                          {chapter.coreInsight}
                        </p>
                      </div>

                      {/* TAKE IT INTO LIFE */}
                      <div
                        className={`relative rounded-2xl border px-4 pb-4 pt-5 ${palette.boxBg}`}
                      >
                        <span
                          className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-extrabold uppercase tracking-[0.12em] text-white ${palette.pillClass}`}
                        >
                          <Leaf className="h-3.5 w-3.5" />
                          <span>TAKE IT INTO LIFE</span>
                        </span>
                        <p className="mt-2.5 text-[14px] font-medium leading-relaxed text-[#2D1A0E]">
                          {chapter.takeIntoLife}
                        </p>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* =====================================================================
          VIEW 2.1 — FULL-SCREEN IMPORTANT LESSONS HORIZONTAL MINI-TABS (zo3.JPG)
          + VIEW 2.2 — CENTERED DETAIL POPUP WITH BLURRED 2.1 BACKGROUND (zo4.JPG)
      ===================================================================== */}
      {isView21Open && (
        <div
          className="animate-overlay-in fixed inset-0 z-50 flex flex-col bg-[#F7FAF4]"
          role="dialog"
          aria-modal="true"
          aria-label="Important Lessons of Shri Gita"
        >
          {/* Sticky Top Bar (Blurs subtly when View 2.2 is open) */}
          <div
            className={`border-b border-[#D4E3C9] bg-white px-4 py-4 shadow-sm transition-all duration-300 sm:px-6 lg:px-10 ${
              activeLesson ? "blur-[3px] brightness-95" : ""
            }`}
          >
            <div className="flex w-full items-center justify-between gap-4">
              <div>
                <p className="text-[11px] font-extrabold uppercase tracking-[0.22em] text-[#3C6418]">
                  Wisdom to Carry • Everyday Gita
                </p>
                <h2 className="font-royal text-2xl font-extrabold text-[#243616] sm:text-3xl">
                  Important Lessons{" "}
                  <span className="font-editorial italic font-bold text-[#436E1E]">
                    of Shri Gita
                  </span>
                </h2>
              </div>

              <button
                type="button"
                onClick={() => {
                  setActiveLessonIndex(null);
                  setIsView21Open(false);
                }}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#C6DAB7] bg-white px-4 py-2 text-xs font-bold text-[#243616] transition-colors hover:border-[#436E1E] hover:bg-[#EFF7E9] hover:text-[#355A14]"
              >
                <X className="h-4 w-4" />
                <span>Close</span>
              </button>
            </div>
          </div>

          {/* 2-Column Horizontal Mini-Tabs Grid (Blurs cleanly when View 2.2 opens!) */}
          <div
            className={`golden-scroll flex-1 overflow-y-auto px-4 py-8 transition-all duration-300 sm:px-6 lg:px-10 ${
              activeLesson
                ? "pointer-events-none scale-[0.99] blur-[6px] brightness-90"
                : ""
            }`}
          >
            <div className="w-full">
              <p className="mb-6 text-sm font-medium text-[#4D623E] sm:text-base">
                Click any horizontal teaching tab below to open its complete
                reflection and daily practice in focus view.
              </p>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                {DAILY_LESSONS.map((lesson, idx) => {
                  const style = LESSON_STYLES[lesson.accent];
                  return (
                    <button
                      key={lesson.id}
                      type="button"
                      onClick={() => setActiveLessonIndex(idx)}
                      className={`group relative flex items-center justify-between gap-4 overflow-hidden rounded-2xl border-[1.5px] border-[#DCE5D5] bg-white px-6 py-5 text-left shadow-[0_10px_24px_-16px_rgba(36,54,22,0.28)] transition-all duration-300 hover:-translate-y-1 ${style.hover}`}
                    >
                      {/* Colored Left Strip */}
                      <span
                        className={`absolute inset-y-0 left-0 w-1.5 opacity-80 transition-all duration-300 group-hover:w-2.5 group-hover:opacity-100 ${style.leftBar}`}
                      />

                      <div className="flex items-center gap-4 pl-2">
                        <span
                          className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border font-royal text-base font-extrabold transition-all duration-300 ${style.numBadge}`}
                        >
                          {lesson.number}
                        </span>
                        <div className="min-w-0">
                          <h3 className="font-editorial text-2xl font-bold leading-snug text-[#2E1A0E]">
                            {lesson.title}
                          </h3>
                          <p className="mt-0.5 line-clamp-1 text-xs font-medium text-[#5A483A] sm:text-sm">
                            {lesson.shortLine}
                          </p>
                        </div>
                      </div>

                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#DDE4D6] bg-[#F7FAF4] text-[#4C623D] transition-all duration-300 group-hover:translate-x-1 group-hover:border-transparent group-hover:bg-[#351A0D] group-hover:text-white">
                        <ArrowRight className="h-4 w-4" />
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* ================= VIEW 2.2 — CENTERED DETAIL CARD OVER BLURRED 2.1 ================= */}
          {activeLesson && activeLessonIndex !== null && (
            <div
              onClick={() => setActiveLessonIndex(null)}
              className="fixed inset-0 z-50 flex items-center justify-center bg-[#23140A]/30 p-4"
            >
              <div
                onClick={(e) => e.stopPropagation()}
                className={`animate-overlay-in relative w-full max-w-xl overflow-hidden rounded-[28px] border-2 bg-gradient-to-b from-[#FFFDF9] to-[#FCF5E7] p-7 shadow-[0_34px_80px_-16px_rgba(35,20,10,0.48)] sm:p-9 ${
                  LESSON_STYLES[activeLesson.accent].modalBorder
                }`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="space-y-2">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-[0.14em] text-white ${
                        LESSON_STYLES[activeLesson.accent].modalPill
                      }`}
                    >
                      <span>Lesson {activeLesson.number}</span>
                      <span>•</span>
                      <span>{activeLesson.relatedChapter}</span>
                    </span>
                    <h3 className="font-royal text-2xl font-extrabold text-[#351A0D] sm:text-3xl">
                      {activeLesson.title}
                    </h3>
                  </div>

                  <button
                    type="button"
                    onClick={() => setActiveLessonIndex(null)}
                    className="rounded-full border border-[#E5CFA9] bg-white p-2 text-[#5C3D28] transition-colors hover:border-[#B84310] hover:bg-[#FFF1E5] hover:text-[#B84310]"
                    aria-label="Close lesson detail"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>

                <GoldLotusDivider />

                <p className="font-editorial text-xl font-bold italic leading-snug text-[#A83E0E]">
                  “{activeLesson.shortLine}”
                </p>

                <p className="mt-3 text-sm leading-relaxed text-[#4E392B] sm:text-[15px]">
                  {activeLesson.detailedExplanation}
                </p>

                <div className="mt-6 rounded-2xl border border-[#E8D2A7] bg-[#FBF1DC]/85 p-4">
                  <div className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#385E16]">
                    <Leaf className="h-3.5 w-3.5" />
                    <span>Take It Into Your Day</span>
                  </div>
                  <p className="mt-1.5 text-sm font-semibold leading-relaxed text-[#2F1A0D] sm:text-[15px]">
                    {activeLesson.dailyPractice}
                  </p>
                </div>

                {/* Prev / Next Lesson Footer */}
                <div className="mt-6 flex items-center justify-between border-t border-[#EAD8B8] pt-4">
                  <button
                    type="button"
                    onClick={() =>
                      setActiveLessonIndex(
                        (activeLessonIndex - 1 + DAILY_LESSONS.length) %
                          DAILY_LESSONS.length
                      )
                    }
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#E2CAA0] bg-white px-4 py-2 text-xs font-bold text-[#4A2E1E] transition-colors hover:border-[#B84310] hover:text-[#B84310]"
                  >
                    <ChevronLeft className="h-4 w-4" />
                    <span>Previous</span>
                  </button>

                  <span className="text-xs font-extrabold text-[#9A6820]">
                    {activeLesson.number} / 08
                  </span>

                  <button
                    type="button"
                    onClick={() =>
                      setActiveLessonIndex(
                        (activeLessonIndex + 1) % DAILY_LESSONS.length
                      )
                    }
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#E2CAA0] bg-white px-4 py-2 text-xs font-bold text-[#4A2E1E] transition-colors hover:border-[#B84310] hover:text-[#B84310]"
                  >
                    <span>Next</span>
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default App;
