export type YogaStream = "Karma" | "Bhakti" | "Jnana";

export interface AdhyayaItem {
  number: string;
  sanskrit: string;
  english: string;
  stream: YogaStream;
  coreInsight: string;
  takeIntoLife: string;
}

export interface DailyLesson {
  id: string;
  number: string;
  title: string;
  shortLine: string;
  detailedExplanation: string;
  dailyPractice: string;
  relatedChapter: string;
  accent: "terracotta" | "gold" | "tulsi" | "amber";
}

export const ADHYAYAS: AdhyayaItem[] = [
  {
    number: "01",
    sanskrit: "Arjuna Vishada Yoga",
    english: "The Yoga of Arjuna's Despair",
    stream: "Karma",
    coreInsight:
      "A moment of crisis can become the beginning of deep self-inquiry.",
    takeIntoLife: "Acknowledge confusion. Seek clarity before acting.",
  },
  {
    number: "02",
    sanskrit: "Sankhya Yoga",
    english: "The Yoga of Knowledge",
    stream: "Karma",
    coreInsight:
      "The self is deeper than the changing body; wisdom brings steadiness.",
    takeIntoLife:
      "Know what changes and what is enduring. Act with equanimity.",
  },
  {
    number: "03",
    sanskrit: "Karma Yoga",
    english: "The Yoga of Action",
    stream: "Karma",
    coreInsight:
      "Do your duty sincerely, without attachment to personal reward.",
    takeIntoLife: "Focus on right action, not just the result.",
  },
  {
    number: "04",
    sanskrit: "Jnana Karma Sannyasa Yoga",
    english: "Knowledge and Renunciation of Action",
    stream: "Karma",
    coreInsight:
      "Right understanding transforms action; wisdom is passed through teaching and practice.",
    takeIntoLife: "Let knowledge guide everything you do.",
  },
  {
    number: "05",
    sanskrit: "Karma Sannyasa Yoga",
    english: "The Yoga of Renunciation",
    stream: "Karma",
    coreInsight:
      "Inner renunciation matters more than simply giving up outward activity.",
    takeIntoLife: "Work without possessiveness; cultivate inner freedom.",
  },
  {
    number: "06",
    sanskrit: "Dhyana Yoga",
    english: "The Yoga of Meditation",
    stream: "Karma",
    coreInsight:
      "A disciplined mind can become a friend; balance and practice matter.",
    takeIntoLife: "Train attention through regular practice and moderation.",
  },
  {
    number: "07",
    sanskrit: "Jnana Vijnana Yoga",
    english: "Knowledge and Realisation",
    stream: "Bhakti",
    coreInsight:
      "Spiritual understanding deepens when knowledge becomes lived experience.",
    takeIntoLife: "Move from mere information to lived realisation.",
  },
  {
    number: "08",
    sanskrit: "Akshara Brahma Yoga",
    english: "The Imperishable Absolute",
    stream: "Bhakti",
    coreInsight:
      "Remembering the highest reality gives life direction and meaning.",
    takeIntoLife: "Let your deepest values shape every daily choice.",
  },
  {
    number: "09",
    sanskrit: "Raja Vidya Raja Guhya Yoga",
    english: "The Royal Knowledge and Secret",
    stream: "Bhakti",
    coreInsight:
      "The Divine is accessible through sincere devotion and quiet trust.",
    takeIntoLife: "Approach life with humility, faith and devotion.",
  },
  {
    number: "10",
    sanskrit: "Vibhuti Yoga",
    english: "The Yoga of Divine Glories",
    stream: "Bhakti",
    coreInsight:
      "The extraordinary beauty and power in the world point toward the Divine.",
    takeIntoLife: "See wonder and the sacred in all of creation.",
  },
  {
    number: "11",
    sanskrit: "Vishvarupa Darshana Yoga",
    english: "The Vision of the Universal Form",
    stream: "Bhakti",
    coreInsight:
      "The universal form reveals the vastness of existence beyond an individual viewpoint.",
    takeIntoLife: "Grow beyond ego; recognise the larger whole.",
  },
  {
    number: "12",
    sanskrit: "Bhakti Yoga",
    english: "The Yoga of Devotion",
    stream: "Bhakti",
    coreInsight:
      "Steady, sincere devotion is a direct path; qualities like kindness and humility matter.",
    takeIntoLife: "Practise love, compassion, patience and devotion.",
  },
  {
    number: "13",
    sanskrit: "Kshetra Kshetrajna Vibhaga Yoga",
    english: "Field and Knower of the Field",
    stream: "Jnana",
    coreInsight:
      "Understand the difference between the body-mind field and the conscious knower.",
    takeIntoLife:
      "Observe your thoughts and experiences without mistaking them for your whole self.",
  },
  {
    number: "14",
    sanskrit: "Gunatraya Vibhaga Yoga",
    english: "The Three Qualities of Nature",
    stream: "Jnana",
    coreInsight:
      "Sattva, rajas and tamas shape tendencies, moods and behaviour.",
    takeIntoLife: "Notice what influences you; cultivate clarity and balance.",
  },
  {
    number: "15",
    sanskrit: "Purushottama Yoga",
    english: "The Yoga of the Supreme Person",
    stream: "Jnana",
    coreInsight:
      "The changing world and the imperishable reality are understood in relation to the Supreme.",
    takeIntoLife:
      "Look beyond temporary attachment toward your highest purpose.",
  },
  {
    number: "16",
    sanskrit: "Daivasura Sampad Vibhaga Yoga",
    english: "Divine and Demonic Qualities",
    stream: "Jnana",
    coreInsight:
      "Fearlessness, truth, self-control and compassion uplift; arrogance and cruelty bind.",
    takeIntoLife: "Choose integrity, courage, humility and non-harm.",
  },
  {
    number: "17",
    sanskrit: "Shraddhatraya Vibhaga Yoga",
    english: "The Threefold Nature of Faith",
    stream: "Jnana",
    coreInsight:
      "Faith is reflected in our choices, habits, worship and way of living.",
    takeIntoLife:
      "Let your faith be thoughtful, constructive and compassionate.",
  },
  {
    number: "18",
    sanskrit: "Moksha Sannyasa Yoga",
    english: "Liberation and Renunciation",
    stream: "Jnana",
    coreInsight:
      "The Gita brings together duty, discernment, devotion and surrender to the Divine.",
    takeIntoLife:
      "Act with responsibility, release ego and dedicate your actions.",
  },
];

export const DAILY_LESSONS: DailyLesson[] = [
  {
    id: "know-the-self",
    number: "01",
    title: "Know the Self",
    shortLine: "You are more than changing circumstances, roles and emotions.",
    detailedExplanation:
      "External conditions shift constantly—success rises and fades, moods change, and roles evolve. The Bhagavad Gita reminds us that our true identity is the calm, enduring consciousness witnessing these changes rather than the storm itself.",
    dailyPractice:
      "When stress or worry spikes today, pause for 30 seconds, breathe steadily, and remind yourself: this moment is passing through me—it is not who I am.",
    relatedChapter: "Adhyaya 02 • Sankhya Yoga",
    accent: "terracotta",
  },
  {
    id: "do-your-duty",
    number: "02",
    title: "Do Your Duty",
    shortLine: "Bring sincerity and care to the work that is yours to do.",
    detailedExplanation:
      "Wisdom is not practiced by running away from life's responsibilities. Whether in your studies, profession, or family, performing your rightful duty with honesty and wholehearted care turns ordinary effort into spiritual growth.",
    dailyPractice:
      "Choose one important responsibility you have been delaying and complete it today with full attention and sincerity.",
    relatedChapter: "Adhyaya 03 • Karma Yoga",
    accent: "gold",
  },
  {
    id: "release-attachment",
    number: "03",
    title: "Release Attachment",
    shortLine: "Give your best effort; do not let outcomes define your worth.",
    detailedExplanation:
      "Restlessness comes from trying to control results that lie partly outside our hands. By investing 100% energy in the quality of your action while staying balanced in victory or setback, your mind remains sharp and fearless.",
    dailyPractice:
      "Set a clear intention for excellence before starting your main task today, then consciously release anxiety about praise or comparison.",
    relatedChapter: "Adhyaya 03 & 05 • Karma & Renunciation",
    accent: "tulsi",
  },
  {
    id: "train-the-mind",
    number: "04",
    title: "Train the Mind",
    shortLine: "Steadiness grows through practice, discipline and moderation.",
    detailedExplanation:
      "Left unchecked, the mind pulls us toward distraction and restlessness; gently trained through daily habits and moderation, that very same mind becomes our most reliable friend and guide.",
    dailyPractice:
      "Reserve 10 screen-free minutes today for calm breathing, reading one Gita verse, or quiet reflection.",
    relatedChapter: "Adhyaya 06 • Dhyana Yoga",
    accent: "amber",
  },
  {
    id: "choose-your-qualities",
    number: "05",
    title: "Choose Your Qualities",
    shortLine: "Cultivate truth, compassion, humility, courage and self-control.",
    detailedExplanation:
      "Every small decision either elevates or shrinks our character. Practicing truthfulness, gentleness, and fearlessness brings inner lightness and harmony to everyone around us, whereas anger and pride quietly bind us.",
    dailyPractice:
      "In every conversation today, consciously respond with patience and truthfulness—even when others are rushed or tense.",
    relatedChapter: "Adhyaya 16 • Daivasura Sampad Vibhaga Yoga",
    accent: "terracotta",
  },
  {
    id: "see-the-bigger-picture",
    number: "06",
    title: "See the Bigger Picture",
    shortLine: "Act with awareness of the whole, not only personal gain.",
    detailedExplanation:
      "When we rise above narrow self-interest and recognize our place within a vast, interconnected universe, everyday actions gain purpose and dignity. Serving the welfare of others expands the heart naturally.",
    dailyPractice:
      "Offer one quiet, selfless gesture of help today to a family member, classmate, colleague, or neighbour without expecting credit.",
    relatedChapter: "Adhyaya 11 • Vishvarupa Darshana Yoga",
    accent: "gold",
  },
  {
    id: "grow-through-devotion",
    number: "07",
    title: "Grow Through Devotion",
    shortLine: "Let love, trust and dedication shape your inner life.",
    detailedExplanation:
      "Knowledge matures into living wisdom when warmed by devotion. Approaching life with gratitude, humility, and sincere remembrance of the Divine infuses ordinary routines with peace and grace.",
    dailyPractice:
      "Begin or conclude your day by offering heartfelt gratitude for three blessings and dedicating your efforts to the Divine.",
    relatedChapter: "Adhyaya 12 • Bhakti Yoga",
    accent: "tulsi",
  },
  {
    id: "surrender-the-ego",
    number: "08",
    title: "Surrender the Ego",
    shortLine: "Offer your actions to the highest and remain open to guidance.",
    detailedExplanation:
      "Ego creates rigidity and the exhausting illusion that we carry the world alone. Releasing ego brings teachability, inner freedom, and the quiet strength of aligning your work with higher purpose.",
    dailyPractice:
      "Whenever pride or defensiveness appears today, shift your question from 'How do I look right?' to 'What is the wisest action here?'",
    relatedChapter: "Adhyaya 18 • Moksha Sannyasa Yoga",
    accent: "amber",
  },
];

export interface FestivalActivity {
  id: string;
  num: string;
  title: string;
  tagline: string;
  colorBar: string;
  badgeClass: string;
  summary: string;
  points: string[];
  ctaLabel: string;
  ctaTarget: "buy-gita" | "join";
  joinTopic?: string;
}

export const TAB4_ACTIVITIES: FestivalActivity[] = [
  {
    id: "book-festival",
    num: "01",
    title: "BOOK FESTIVAL",
    tagline:
      "Buy a Bhagavad Gita for yourself or gift a copy to a friend, family member, school or community.",
    colorBar: "bg-[#D95D24]",
    badgeClass: "bg-[#D95D24]/10 text-[#BF4B16] border-[#D95D24]/25",
    summary:
      "One home. One Gita. One shared beginning. Make the Bhagavad Gita easier to discover, read, gift and pass forward across Navi Mumbai.",
    points: [
      "Buy a Copy — Begin your personal daily reading journey in English, Hindi, or Marathi.",
      "Gift a Copy — Share a timeless spiritual gift with friends, family, or colleagues.",
      "Sponsor a Copy — Support Gita access for a student, school library, or local community.",
      "Start a Reading Group — Read a chapter together and share practical reflections.",
    ],
    ctaLabel: "Go to Buy Bhagavad Gita ↓",
    ctaTarget: "buy-gita",
  },
  {
    id: "gita-sessions",
    num: "02",
    title: "GITA SESSIONS",
    tagline:
      "Attend talks, chapter explorations, guided readings and open conversations.",
    colorBar: "bg-[#E8A317]",
    badgeClass: "bg-[#E8A317]/15 text-[#9B6306] border-[#E8A317]/35",
    summary:
      "Understand the Gita and connect it directly with modern life — plus join our beginner-friendly Four Sundays Online Learning journey (1 hour each Sunday, free notes to keep).",
    points: [
      "Explore all 18 Adhyayas through clear, approachable introductions and selected verses.",
      "Ask, Reflect & Discuss real questions about work, relationships, purpose, and the restless mind.",
      "Four Sundays Online — 4 hours of guided free learning from wherever you are with takeaway notes.",
    ],
    ctaLabel: "Register for Sessions",
    ctaTarget: "join",
    joinTopic: "Gita Knowledge Sessions & Four Sundays Online",
  },
  {
    id: "shloka-recital",
    num: "03",
    title: "SHLOKA RECITAL",
    tagline:
      "Recite, learn, listen or help organise group shloka presentations.",
    colorBar: "bg-[#35583C]",
    badgeClass: "bg-[#35583C]/10 text-[#28442E] border-[#35583C]/30",
    summary:
      "Let the sacred verses be heard and felt across generations through joyful group recitals, guided pronunciation practice, and meaning-led sessions for children and adults.",
    points: [
      "Learn & practise clear Sanskrit pronunciation of iconic Bhagavad Gita shlokas.",
      "Participate in collective group recitals during festival gatherings and Gita Jayanti.",
      "Open for children, youth, families, and first-time learners — no prior background required.",
    ],
    ctaLabel: "Join Shloka Recital",
    ctaTarget: "join",
    joinTopic: "Shloka Recitation & Group Recitals",
  },
  {
    id: "gita-circles",
    num: "04",
    title: "GITA CIRCLES",
    tagline:
      "Join or host small in-person or online groups to read and discuss the Gita.",
    colorBar: "bg-[#B87D28]",
    badgeClass: "bg-[#B87D28]/15 text-[#9A6314] border-[#B87D28]/30",
    summary:
      "Small circles. Meaningful conversations. Gather in a warm, welcoming space to read a passage, ask honest questions, and apply one teaching into everyday life.",
    points: [
      "Join a Circle — Online or in-person across Navi Mumbai nodes (open mind is all you need).",
      "Host a Circle — Bring 8–12 friends, neighbours, or classmates together at home, society, or campus.",
      "Keep the Conversation Going — Build an uplifting weekly habit of learning together.",
    ],
    ctaLabel: "Join or Host a Circle",
    ctaTarget: "join",
    joinTopic: "Join or Host a Gita Circle (8–12 People)",
  },
  {
    id: "culture-creativity",
    num: "05",
    title: "CULTURE & CREATIVITY",
    tagline:
      "Contribute music, art, theatre, storytelling, photography or short videos.",
    colorBar: "bg-[#D95D24]",
    badgeClass: "bg-[#D95D24]/10 text-[#BF4B16] border-[#D95D24]/25",
    summary:
      "Let the wisdom of the Gita be seen, heard, and celebrated where timeless tradition meets the creative energy of today’s generation.",
    points: [
      "Share creative interpretations through painting, devotional music, dance, poetry, or theatre.",
      "Capture festival moments through photography, short films, and inspiring digital storytelling.",
      "Perform, learn, create, or help curate warm, inclusive cultural presentations.",
    ],
    ctaLabel: "Contribute Creative Entry",
    ctaTarget: "join",
    joinTopic: "Culture, Art & Storytelling Showcase",
  },
  {
    id: "volunteer-serve",
    num: "06",
    title: "VOLUNTEER & SERVE",
    tagline:
      "Support outreach, event operations, design, media, book distribution and hospitality.",
    colorBar: "bg-[#35583C]",
    badgeClass: "bg-[#35583C]/10 text-[#28442E] border-[#35583C]/30",
    summary:
      "BGF is a people’s movement built by individuals who believe timeless wisdom should be shared — every hour and every skill makes a real difference.",
    points: [
      "On-Ground Seva — Help with event coordination, registrations, hospitality, and book stalls.",
      "Creator Collective — Contribute graphic design, video editing, social media, writing, or tech.",
      "Community Bridge — Invite your college, housing society, workplace, or friend circle.",
    ],
    ctaLabel: "Join Volunteer Collective",
    ctaTarget: "join",
    joinTopic: "Volunteer & Creator Collective",
  },
];

export interface GitaEdition {
  id: string;
  badge: string;
  title: string;
  description: string;
  ctaLabel: string;
  href: string;
  image: string;
  alt: string;
  topBar: string;
  badgeStyle: string;
  frameBg: string;
  ctaColor: string;
}

export const GITA_EDITIONS: GitaEdition[] = [
  {
    id: "english",
    badge: "English Edition",
    title: "Bhagavad Gita As It Is",
    description:
      "Original 1972 Macmillan Edition by His Divine Grace A.C. Bhaktivedanta Swami Prabhupada.",
    ctaLabel: "Order Official Copy",
    href: "https://prabhupadaworld.com/b/original-bhagavad-gita-as-it-is-1972-macmillan-edition/?ref=5zndy-52aa8",
    image: "/images/gita-english.jpg",
    alt: "Bhagavad Gita As It Is — English Edition",
    topBar: "from-[#D95D24] to-[#F5B841]",
    badgeStyle: "bg-[#D95D24]/10 text-[#BF4B16] border-[#D95D24]/25",
    frameBg: "from-[#FFF4D8] to-[#F1D59B] border-[#C6830A]/35",
    ctaColor: "text-[#BF4B16]",
  },
  {
    id: "hindi",
    badge: "हिन्दी संस्करण • Hindi",
    title: "श्रीमद् भगवद् गीता यथारूप",
    description:
      "Complete Hindi translation with Sanskrit shlokas and clear purports for home reading.",
    ctaLabel: "Order Hindi Copy",
    href: "https://prabhupadaworld.com/b/bhagavad-gita-in-hindi-as-it-is/?ref=5zndy-52aa8",
    image: "/images/gita-hindi.jpg",
    alt: "Shrimad Bhagavad Gita Yatharup — Hindi Edition",
    topBar: "from-[#E8A317] to-[#D95D24]",
    badgeStyle: "bg-[#E8A317]/15 text-[#9B6306] border-[#E8A317]/35",
    frameBg: "from-[#FFF4D8] to-[#F1D59B] border-[#C6830A]/35",
    ctaColor: "text-[#9B6306]",
  },
  {
    id: "marathi",
    badge: "मराठी आवृत्ती • Marathi",
    title: "भगवद् गीता जशी आहे तशी",
    description:
      "Authentic Marathi edition crafted for Maharashtra families, students, and Gita Circles.",
    ctaLabel: "Order Marathi Copy",
    href: "https://prabhupadaworld.com/b/bhagavad-gita-as-it-is-marathi/?ref=5zndy-52aa8",
    image: "/images/gita-marathi.jpg",
    alt: "Shrimad Bhagavad Gita — Marathi Edition",
    topBar: "from-[#35583C] to-[#E8A317]",
    badgeStyle: "bg-[#35583C]/10 text-[#28442E] border-[#35583C]/30",
    frameBg: "from-[#F2F7EE] to-[#DDE8D5] border-[#35583C]/30",
    ctaColor: "text-[#28442E]",
  },
];
