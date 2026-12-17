import {
  Article,
  CategoryBlockData,
  PollData,
  VideoItem,
  VisualStory,
} from "@/types/news";

const DEFAULT_BODY = (lead: string, detail: string): string[] => [
  lead,
  detail,
  "Officials briefing reporters in Kathmandu said inter-agency coordination has stepped up since mid-week, with technical teams reviewing operational timelines and diplomatic channels.",
  "Observers note that policy consistency and timely execution remain decisive as Nepal navigates shifting regional priorities and domestic reform expectations.",
  "Stakeholders interviewed by the Post emphasised that transparent institutional mechanisms will determine whether the latest measures deliver durable results over the coming months.",
];

export const ALL_ARTICLES: Article[] = [
  // HERO LEFT (3)
  {
    id: "hero-left-1",
    slug: "foreign-minister-to-lead-delegation-to-israel-and-syria-after-peacekeeper-deaths",
    category: "National",
    categorySlug: "national",
    subcategory: "National Security",
    title:
      "Foreign minister to lead delegation to Israel and Syria after peacekeeper deaths",
    excerpt:
      "The delegation is expected to leave for Israel as early as Thursday evening or Friday morning, although the departure time has yet to be fixed.",
    author: "Anil Giri",
    authorRole: "Diplomatic Correspondent",
    publishedAt: "December 17, 2026",
    updatedAt: "December 17, 2026 13:46",
    location: "Kathmandu",
    image: "/images/articles/dummyimg.jpg",
    imageCaption: "Foreign Minister Shisir Khanal.",
    imageCredit: "RSS File Photo",
    body: [
      "Foreign Minister Shisir Khanal is preparing to visit Israel and Syria following an Israeli artillery strike on a United Nations peacekeeping facility in southern Syria that killed four Nepali peacekeepers, according to a senior foreign ministry official.",
      "The delegation, led by Khanal and accompanied by senior Nepali Army officials, is expected to leave for Israel as early as Thursday evening or Friday morning. The departure time has not yet been finalised, the official said.",
      "The decision was taken at a meeting between Prime Minister Balendra Shah, Foreign Minister Khanal and Chief of Army Staff Ashok Raj Sigdel.",
      "“Given the sensitivity of the situation, it was advised that the foreign minister visit Israel and Syria,” the official said.",
      "The proposed visit comes after an Israeli artillery strike hit a UNDOF facility in the Mount Hermon area of southern Syria on Wednesday. Four Nepali peacekeepers serving with the United Nations Disengagement Observer Force were killed and around 11 others injured.",
      "Khanal strongly condemned the attack, calling for an independent and impartial investigation to establish the facts and ensure that those responsible are held accountable under international law.",
    ],
    views: 9800,
  },
  {
    id: "hero-left-2",
    slug: "tatopani-border-crossing-remains-shut-despite-scheduled-reopening",
    category: "National",
    categorySlug: "national",
    subcategory: "Bagmati Province",
    title: "Tatopani border crossing remains shut despite scheduled reopening",
    excerpt:
      "The failure to reopen the crossing as announced has frustrated border residents and traders, raising questions over Nepal-China coordination as the Rasuwagadhi route remains closed.",
    author: "Anish Tiwari",
    authorRole: "Sindhupalchok Correspondent",
    publishedAt: "December 17, 2026",
    updatedAt: "December 17, 2026 11:20",
    location: "Sindhupalchok",
    image: "/images/articles/dummyimg.jpg",
    imageCaption: "Cargo vehicles waiting near the Tatopani border checkpoint.",
    imageCredit: "Post Photo",
    body: DEFAULT_BODY(
      "The Tatopani border crossing with China remained closed on Thursday morning despite earlier assurances from border authorities that freight movement would resume.",
      "Dozens of container trucks carrying winter garments and industrial components have remained stranded along the Araniko Highway for days while customs teams await final clearance from across the Miteri Bridge."
    ),
    views: 7400,
  },
  {
    id: "hero-left-3",
    slug: "eight-months-in-office-government-yet-to-complete-ambassadorial-appointments",
    category: "Politics",
    categorySlug: "politics",
    subcategory: "Diplomacy",
    title: "Eight months in office, government yet to complete ambassadorial appointments",
    excerpt:
      "Even after Wednesday nominations of nine career diplomats, Nepal's missions in Australia, Saudi Arabia and Malaysia remain vacant.",
    author: "Anil Giri",
    authorRole: "Diplomatic Correspondent",
    publishedAt: "December 17, 2026",
    updatedAt: "December 17, 2026 10:05",
    location: "Kathmandu",
    image: "/images/articles/dummyimg.jpg",
    imageCaption: "Singha Durbar administrative complex in Kathmandu.",
    imageCredit: "Post File Photo",
    body: DEFAULT_BODY(
      "Eight months after assuming office, the coalition government has still not filled key ambassadorial postings in several countries hosting large Nepali diaspora and migrant worker populations.",
      "While the Cabinet recommended nine career foreign service officers on Wednesday, missions in Canberra, Riyadh and Kuala Lumpur continue to operate under chargés d'affaires."
    ),
    views: 6100,
  },

  // HERO CENTER CAROUSEL + SECONDARY
  {
    id: "hero-center-1",
    slug: "a-century-of-odis-awaits-rohit-paudel-in-kirtipur",
    category: "Sports",
    categorySlug: "sports",
    subcategory: "Cricket",
    title: "A century of ODIs awaits Rohit Paudel in Kirtipur",
    excerpt:
      "Five years after travelling to Oman with no expectation of playing, 24-year-old Rohit Kumar Paudel steps onto the Kirtipur turf against Namibia on Friday to become the first Nepali to play 100 One-Day Internationals.",
    author: "Binod Pandey",
    authorRole: "Sports Editor",
    publishedAt: "December 17, 2026",
    updatedAt: "December 17, 2026 12:15",
    location: "Kirtipur",
    image: "/images/articles/dummyimg.jpg",
    imageCaption:
      "Nepal captain Rohit Paudel celebrates during an ODI match at the TU Cricket Ground in Kirtipur.",
    imageCredit: "Post File Photo",
    body: [
      "Five years after travelling to Oman with no expectation of playing, 24-year-old Rohit Kumar Paudel steps onto the Kirtipur turf against Namibia on Friday to become the first Nepali cricketer to play 100 One-Day Internationals.",
      "From a shy teenager making his international debut in 2018 to the composed captain anchoring Nepal’s middle order in high-pressure chases, Paudel’s milestone mirrors the rapid rise of Nepali cricket.",
      "Speaking ahead of Thursday’s net session at the Tribhuvan University Cricket Ground, Paudel credited senior teammates and passionate home fans for pushing the squad through World Cricket League cycles.",
      "Head coach and selectors expect a packed hillside crowd in Kirtipur as Nepal looks to seal crucial points in the CWC Qualifier Play-off series.",
    ],
    isFeatured: true,
    views: 11200,
  },
  {
    id: "hero-center-1b",
    slug: "nepal-gears-up-for-crucial-cwc-qualifier-play-off-clash",
    category: "Sports",
    categorySlug: "sports",
    subcategory: "Cricket",
    title: "Nepal gears up for crucial CWC Qualifier Play-off clash at TU Ground",
    excerpt:
      "With home supporters packing Kirtipur's slopes, Nepal's seam and spin units look to strike early against Namibia on a fresh winter surface.",
    author: "Binod Pandey",
    authorRole: "Sports Editor",
    publishedAt: "December 17, 2026",
    updatedAt: "December 17, 2026 09:30",
    location: "Kirtipur",
    image: "/images/articles/dummyimg.jpg",
    imageCaption: "Players warm up during practice at TU Cricket Ground.",
    imageCredit: "Post Photo",
    body: DEFAULT_BODY(
      "Nepal's national cricket squad held an intensive morning practice session in Kirtipur ahead of Friday's decisive Cricket World Cup Qualifier Play-off fixture.",
      "Team management indicated that early morning moisture on the pitch could reward disciplined seam bowling before batters settle under afternoon sun."
    ),
    views: 5400,
  },
  {
    id: "hero-center-2",
    slug: "why-do-nepali-films-struggle-to-make-it-into-the-oscars",
    category: "Culture & Lifestyle",
    categorySlug: "art-culture",
    subcategory: "Cinema",
    title: "Why do Nepali films struggle to make it into the Oscars?",
    excerpt:
      "The fact that ‘Elephants in the Fog’ did not figure in the Oscars shortlist should be a sobering lesson for Nepali cinema. In today’s world, making a cinematic masterpiece is not enough. One has to promote it—relentlessly.",
    author: "Samarpan Shree & Abhinawa Devkota",
    authorRole: "Arts & Film Contributors",
    publishedAt: "December 17, 2026",
    updatedAt: "December 17, 2026 08:45",
    location: "Kathmandu",
    image: "/images/articles/dummyimg.jpg",
    imageCaption: "Stills from recent Nepali international festival selections.",
    imageCredit: "Courtesy",
    body: DEFAULT_BODY(
      "When the Academy of Motion Picture Arts and Sciences announced its International Feature shortlist earlier this week, Nepali cinephiles once again found their official submission absent despite glowing festival reviews.",
      "Industry veterans point out that securing Academy voter visibility requires sustained Los Angeles and New York screening campaigns, dedicated publicists, and institutional backing that independent Nepali producers rarely afford."
    ),
    views: 6800,
  },

  // OPINION COLUMN (4)
  {
    id: "opinion-1",
    slug: "the-rsp-must-avoid-the-mistakes-of-nepals-past-majority-governments",
    category: "Opinion",
    categorySlug: "opinion",
    subcategory: "Editorial",
    title: "The RSP must avoid the mistakes of Nepal’s past majority governments",
    excerpt:
      "The RSP’s ability to fulfil its electoral promises will depend on how well its party and government leadership work together.",
    author: "Editorial Board",
    publishedAt: "December 17, 2026",
    updatedAt: "December 17, 2026 06:00",
    location: "Kathmandu",
    image: "/images/articles/dummyimg.jpg",
    body: DEFAULT_BODY(
      "Nepal’s modern parliamentary history offers stark reminders of how swiftly strong mandates can unravel when internal party rivalries spill into Cabinet functioning.",
      "To maintain public trust, the leadership must prioritise policy delivery, institutional accountability, and transparent governance over factional manoeuvring."
    ),
    isOpinion: true,
    views: 7200,
  },
  {
    id: "opinion-2",
    slug: "how-my-journey-through-nepals-private-sector-inspired-a-commitment-to-political-reform",
    category: "Opinion",
    categorySlug: "opinion",
    subcategory: "Columns",
    title:
      "How my journey through Nepal’s private sector inspired a commitment to political reform",
    excerpt:
      "After more than two decades in the private sector, I believe some of Nepal’s most consequential economic reforms must begin with the way the state itself functions.",
    author: "Vidushi Rana",
    authorAvatar: "/images/avatars/avtar.jpg",
    publishedAt: "December 17, 2026",
    updatedAt: "December 17, 2026 06:00",
    location: "Kathmandu",
    image: "/images/articles/dummyimg.jpg",
    body: DEFAULT_BODY(
      "Running enterprises in Nepal quickly teaches an entrepreneur that regulatory unpredictability costs more than capital constraints.",
      "Streamlining licensing, digitising tax administration, and enforcing predictable contract law are foundational steps to unlocking domestic job creation."
    ),
    isOpinion: true,
    views: 5900,
  },
  {
    id: "opinion-3",
    slug: "who-pays-when-the-road-washes-away",
    category: "Opinion",
    categorySlug: "opinion",
    subcategory: "Columns",
    title: "Who pays when the road washes away?",
    excerpt:
      "Nepal’s new road financing model must price climate risk before the first contract is signed.",
    author: "Abiral Khatri",
    authorAvatar: "/images/avatars/avtar.jpg",
    publishedAt: "December 17, 2026",
    updatedAt: "December 17, 2026 06:00",
    location: "Kathmandu",
    image: "/images/articles/dummyimg.jpg",
    body: DEFAULT_BODY(
      "Every monsoon, landslides sever highways built without adequate geotechnical surveys or drainage engineering, leaving municipalities with recurring repair bills.",
      "Incorporating mandatory lifecycle climate-risk insurance into public-private road contracts can align contractor incentives with long-term resilience."
    ),
    isOpinion: true,
    views: 4300,
  },
  {
    id: "opinion-4",
    slug: "honour-the-gen-z-agreement",
    category: "Opinion",
    categorySlug: "opinion",
    subcategory: "Editorial",
    title: "Honour the Gen Z agreement",
    excerpt:
      "The government cannot claim the gains of the Gen Z movement while ignoring its commitments to the protesters.",
    author: "Editorial Board",
    publishedAt: "December 17, 2026",
    updatedAt: "December 17, 2026 06:00",
    location: "Kathmandu",
    image: "/images/articles/dummyimg.jpg",
    body: DEFAULT_BODY(
      "Young demonstrators who stood in the cold demanding clean governance and digital rights did so on the strength of written assurances from political leaders.",
      "Delivering on those commitments with measurable timelines is the minimum required to preserve democratic credibility."
    ),
    isOpinion: true,
    views: 4900,
  },

  // LATEST UPDATES & ADDITIONAL ARTICLES
  {
    id: "latest-2",
    slug: "president-appoints-ambassadors-to-four-countries",
    category: "National",
    categorySlug: "national",
    subcategory: "National Security",
    title: "President appoints ambassadors to four countries",
    excerpt:
      "Chiran Jung Thapa, Sangam Shrestha, Prapti Sherchan and Manchala Kumari Jha appointed to missions in the US, South Korea, Spain and Sri Lanka, respectively.",
    author: "Post Report",
    publishedAt: "December 17, 2026",
    updatedAt: "December 17, 2026 12:50",
    location: "Kathmandu",
    image: "/images/articles/dummyimg.jpg",
    body: DEFAULT_BODY(
      "President Ramchandra Paudel on Thursday appointed resident ambassadors to four countries on the recommendation of the Council of Ministers and following parliamentary hearing endorsement.",
      "The appointees are scheduled to depart for Washington DC, Seoul, Madrid and Colombo later this month."
    ),
    views: 5200,
  },
  {
    id: "latest-4",
    slug: "turkeys-envoy-condemns-israeli-attack-on-undof-facility-in-syria",
    category: "World",
    categorySlug: "world",
    subcategory: "Middle East",
    title: "Turkey’s envoy condemns Israeli attack on UNDOF facility in Syria",
    excerpt:
      "Yilmaz calls on Israel to end its occupation of Syrian territory after an artillery strike kills four Nepali peacekeepers.",
    author: "Post Report",
    publishedAt: "December 17, 2026",
    updatedAt: "December 17, 2026 11:55",
    location: "Kathmandu",
    image: "/images/articles/dummyimg.jpg",
    body: DEFAULT_BODY(
      "Turkey’s ambassador has strongly condemned the artillery strike on the United Nations Disengagement Observer Force position in southern Syria that claimed the lives of four Nepali peacekeepers.",
      "In a statement issued on Thursday, the envoy expressed solidarity with the families of the fallen soldiers and demanded full respect for UN peacekeeping mandates."
    ),
    views: 4100,
  },
  {
    id: "latest-5",
    slug: "us-senate-passes-chinese-car-ban-through-at-least-2042",
    category: "World",
    categorySlug: "world",
    subcategory: "US & Americas",
    title: "US Senate passes Chinese car ban through at least 2042",
    excerpt:
      "Revised ownership thresholds would determine which automakers face the restrictions, while the Commerce Department could extend the ban indefinitely on national security grounds.",
    author: "Reuters",
    publishedAt: "December 17, 2026",
    updatedAt: "December 17, 2026 10:40",
    location: "Washington",
    image: "/images/articles/dummyimg.jpg",
    body: DEFAULT_BODY(
      "The US Senate overwhelmingly approved legislation extending restrictions on connected electric and autonomous vehicles manufactured by Chinese-controlled automakers through at least 2042.",
      "Lawmakers cited cybersecurity risks in connected vehicle software as the bill heads to the White House for signature."
    ),
    views: 3900,
  },
  {
    id: "latest-6",
    slug: "nepali-army-condemns-israeli-attack-on-peacekeepers-base-in-syria",
    category: "National",
    categorySlug: "national",
    subcategory: "National Security",
    title: "Nepali Army condemns Israeli attack on peacekeepers’ base in Syria",
    excerpt:
      "The Army calls for a high-level, independent and impartial investigation and accountability for those responsible.",
    author: "Post Report",
    publishedAt: "December 17, 2026",
    updatedAt: "December 17, 2026 10:15",
    location: "Kathmandu",
    image: "/images/articles/dummyimg.jpg",
    body: DEFAULT_BODY(
      "The Nepali Army Directorate of Public Relations and Information issued an official statement mourning four troops killed in southern Syria and calling for immediate UN investigation.",
      "Medical evacuation coordination for the 11 injured peacekeepers is underway with UNDOF command."
    ),
    views: 5600,
  },
  {
    id: "latest-7",
    slug: "public-hospitals-spend-tens-of-millions-on-cleaning",
    category: "Health",
    categorySlug: "health",
    subcategory: "Hospitals",
    title:
      "Public hospitals spend tens of millions on cleaning; toilets remain dirty",
    excerpt:
      "Despite substantial annual spending and hundreds of cleaning staff, sanitation standards remain poor at several government hospitals across the country.",
    author: "Kripal Gautam",
    publishedAt: "December 17, 2026",
    updatedAt: "December 17, 2026 09:45",
    location: "Kathmandu",
    image: "/images/articles/dummyimg.jpg",
    body: DEFAULT_BODY(
      "An inspection of major federal and provincial referral hospitals reveals glaring gaps between annual sanitation outlays and everyday hygiene conditions for patients.",
      "Public health advocates urged hospital boards to link outsourced cleaning contracts directly to verified daily inspection scores."
    ),
    views: 6300,
  },
  {
    id: "latest-8",
    slug: "india-condemns-attack-on-nepali-peacekeepers-in-syria",
    category: "World",
    categorySlug: "world",
    subcategory: "South Asia",
    title: "India condemns attack on Nepali peacekeepers in Syria, calls for probe",
    excerpt:
      "New Delhi demands accountability for those responsible and urges all parties to take immediate steps to prevent similar attacks.",
    author: "Post Report",
    publishedAt: "December 17, 2026",
    updatedAt: "December 17, 2026 09:20",
    location: "New Delhi",
    image: "/images/articles/dummyimg.jpg",
    body: DEFAULT_BODY(
      "India's Ministry of External Affairs expressed deep condolences to Nepal over the deaths of four Blue Helmets in the Golan Heights sector.",
      "New Delhi reaffirmed that the safety and security of UN peacekeepers must remain inviolable."
    ),
    views: 3700,
  },
  {
    id: "latest-9",
    slug: "prime-minister-shah-condemns-israeli-attack-on-nepali-peacekeepers",
    category: "Politics",
    categorySlug: "politics",
    subcategory: "Cabinet",
    title: "Prime Minister Shah condemns Israeli attack on Nepali peacekeepers in Syria",
    excerpt:
      "The prime minister calls for an immediate investigation and accountability, pledging diplomatic efforts to ensure the safety of Nepali personnel serving under the UN flag.",
    author: "Post Report",
    publishedAt: "December 17, 2026",
    updatedAt: "December 17, 2026 09:05",
    location: "Kathmandu",
    image: "/images/articles/dummyimg.jpg",
    body: DEFAULT_BODY(
      "Prime Minister Balendra Shah convened an emergency security briefing at Baluwatar on Thursday morning following news of the fatal strike on Nepali UNDOF soldiers.",
      "He directed the Foreign and Defence ministries to coordinate repatriation and support for bereaved families."
    ),
    views: 6400,
  },
  {
    id: "latest-10",
    slug: "lamichhane-calls-for-impartial-probe-into-attack-on-nepali-peacekeepers",
    category: "Politics",
    categorySlug: "politics",
    subcategory: "Federal Parliament",
    title: "Lamichhane calls for impartial probe into attack on Nepali peacekeepers",
    excerpt:
      "The RSP chair urges the UN and concerned parties to establish the facts and hold those responsible accountable under international law.",
    author: "Post Report",
    publishedAt: "December 17, 2026",
    updatedAt: "December 17, 2026 08:30",
    location: "Kathmandu",
    image: "/images/articles/dummyimg.jpg",
    body: DEFAULT_BODY(
      "Rastriya Swatantra Party Chair Rabi Lamichhane paid tribute to the fallen Nepali peacekeepers and demanded strict adherence to international humanitarian protections.",
      "Lawmakers across party lines echoed calls for enhanced force protection at UN observation posts."
    ),
    views: 4200,
  },
  {
    id: "latest-11",
    slug: "birgunj-appoint-chetan-ghimire-as-head-coach",
    category: "Sports",
    categorySlug: "sports",
    subcategory: "Football",
    title: "Birgunj appoint Chetan Ghimire as head coach",
    excerpt:
      "Former Nepal international Chetan Ghimire takes charge of Birgunj United ahead of the upcoming domestic football franchise season.",
    author: "Post Report",
    publishedAt: "December 17, 2026",
    updatedAt: "December 17, 2026 08:15",
    location: "Birgunj",
    image: "/images/articles/dummyimg.jpg",
    body: DEFAULT_BODY(
      "Birgunj United announced on Thursday that seasoned tactician Chetan Ghimire will lead the squad through the upcoming Nepal Super League campaign.",
      "Club officials expressed confidence that Ghimire's attacking philosophy will galvanise local youth talent."
    ),
    views: 2900,
  },
  {
    id: "latest-12",
    slug: "neverrest-project-joins-un-ecosystem-restoration-initiative",
    category: "Climate & Environment",
    categorySlug: "climate-environment",
    subcategory: "Glaciers",
    title: "NeverRest Project joins UN ecosystem restoration initiative",
    excerpt:
      "The environmental technology company, which proposed a sustainable Everest Base Camp in 2023, is expanding its conservation work to Costa Rica, Ghana and Spain.",
    author: "Post Report",
    publishedAt: "December 17, 2026",
    updatedAt: "December 17, 2026 07:40",
    location: "Kathmandu",
    image: "/images/articles/dummyimg.jpg",
    body: DEFAULT_BODY(
      "An international high-altitude conservation group recognised for waste-free expedition concepts in the Everest region has formally joined the UN Decade on Ecosystem Restoration.",
      "Partnering municipalities in Solukhumbu welcomed new funding for alpine trail restoration."
    ),
    views: 3100,
  },
  {
    id: "latest-13",
    slug: "olis-bid-to-oust-koshi-chief-minister-karki-backfires",
    category: "Politics",
    categorySlug: "politics",
    subcategory: "Provincial Politics",
    title: "Oli’s bid to oust Koshi chief minister Karki backfires as UML lawmakers re-elect him",
    excerpt:
      "Hikmat Karki secured an overwhelming vote of confidence from the provincial parliamentary party in Biratnagar despite central leadership pressure.",
    author: "Post Report",
    publishedAt: "December 17, 2026",
    updatedAt: "December 17, 2026 07:10",
    location: "Biratnagar",
    image: "/images/articles/dummyimg.jpg",
    body: DEFAULT_BODY(
      "Koshi Province Chief Minister Hikmat Karki consolidated support inside the CPN-UML provincial parliamentary party on Thursday, defeating an internal bid to replace him.",
      "Political analysts in Biratnagar described the vote as a rare assertion of provincial autonomy against central party directives."
    ),
    views: 4800,
  },

  // MOST READ & EDITOR'S PICKS
  {
    id: "mr-1",
    slug: "government-divides-diplomatic-missions-into-four-categories",
    category: "National",
    categorySlug: "national",
    subcategory: "Diplomacy",
    title: "Government divides diplomatic missions into four categories",
    excerpt: "New classification links embassy staffing and allowances to bilateral trade volume and diaspora population.",
    author: "Anil Giri",
    publishedAt: "December 16, 2026",
    updatedAt: "December 16, 2026 18:10",
    location: "Kathmandu",
    image: "/images/articles/dummyimg.jpg",
    body: DEFAULT_BODY(
      "The Ministry of Foreign Affairs has introduced a four-tier classification for Nepal’s 30 embassies and permanent missions abroad.",
      "Officials said the framework aims to allocate staffing resources more rationally."
    ),
    views: 15400,
  },
  {
    id: "mr-2",
    slug: "government-recommends-career-diplomats-as-ambassadors-to-nine-countries",
    category: "National",
    categorySlug: "national",
    subcategory: "Diplomacy",
    title: "Government recommends career diplomats as ambassadors to nine countries",
    excerpt: "Senior joint secretaries from the foreign service nominated to lead missions across Asia and Europe.",
    author: "Anil Giri",
    publishedAt: "December 16, 2026",
    updatedAt: "December 16, 2026 16:40",
    location: "Kathmandu",
    image: "/images/articles/dummyimg.jpg",
    body: DEFAULT_BODY(
      "In a departure from political quota appointments, the Cabinet named nine career diplomats to vacant ambassadorial positions.",
      "The names have been forwarded to the Parliamentary Hearing Special Committee."
    ),
    views: 14100,
  },
  {
    id: "mr-3",
    slug: "nepal-to-deport-76-chinese-and-japanese-nationals-arrested-in-kavre",
    category: "Valley",
    categorySlug: "valley",
    subcategory: "Kathmandu",
    title: "Nepal to deport 76 Chinese and Japanese nationals arrested in Kavre",
    excerpt: "Department of Immigration completes visa violation proceedings following cyber fraud raid in Banepa.",
    author: "Post Report",
    publishedAt: "December 16, 2026",
    updatedAt: "December 16, 2026 15:20",
    location: "Banepa",
    image: "/images/articles/dummyimg.jpg",
    body: DEFAULT_BODY(
      "Immigration authorities have finalised deportation orders for 76 foreign nationals detained in Kavrepalanchok during an investigation into unlicensed call centres.",
      "Police seized dozens of servers and mobile SIM boxes from rented residences."
    ),
    views: 13800,
  },
  {
    id: "mr-4",
    slug: "four-nepali-peacekeepers-killed-in-israeli-strike-on-un-position-in-golan",
    category: "National",
    categorySlug: "national",
    subcategory: "National Security",
    title: "Four Nepali peacekeepers killed in Israeli strike on UN position in Golan",
    excerpt: "Eleven other personnel from the Nepali contingent sustained injuries during Wednesday evening shelling.",
    author: "Anil Giri",
    publishedAt: "December 16, 2026",
    updatedAt: "December 16, 2026 21:00",
    location: "Kathmandu",
    image: "/images/articles/dummyimg.jpg",
    body: DEFAULT_BODY(
      "Four Nepali Army soldiers serving with UNDOF lost their lives when an artillery shell struck their observation post in southern Syria.",
      "UN headquarters in New York expressed profound condolences and opened an immediate inquiry."
    ),
    views: 18200,
  },
  {
    id: "mr-5",
    slug: "for-nepali-women-sexual-coercion-continues-into-motherhood",
    category: "Health",
    categorySlug: "health",
    subcategory: "Public Health",
    title: "For Nepali women, sexual coercion continues into motherhood",
    excerpt: "New public health survey exposes persistent gaps in reproductive autonomy and maternal mental health support.",
    author: "Arpana Adhikari",
    publishedAt: "December 16, 2026",
    updatedAt: "December 16, 2026 11:00",
    location: "Kathmandu",
    image: "/images/articles/dummyimg.jpg",
    body: DEFAULT_BODY(
      "Health researchers working across 14 districts report that coercive family pressures remain an overlooked barrier in maternal healthcare.",
      "Doctors recommend integrating confidential counselling into routine antenatal clinics."
    ),
    views: 12100,
  },

  // EDITOR'S PICKS (5)
  {
    id: "ep-1",
    slug: "three-months-after-bhotekoshi-floods-families-face-winter-in-shelters",
    category: "Climate & Environment",
    categorySlug: "climate-environment",
    subcategory: "Disasters",
    title: "Three months after Bhotekoshi floods, families face a winter in makeshift shelters",
    excerpt: "Displaced households in Rasuwa and Sindhupalchok await promised reconstruction grants as temperatures drop below freezing.",
    author: "Anish Tiwari",
    publishedAt: "December 16, 2026",
    updatedAt: "December 16, 2026 14:15",
    location: "Rasuwa",
    image: "/images/articles/dummyimg.jpg",
    body: DEFAULT_BODY(
      "Families uprooted by autumn flash floods along the Bhotekoshi river basin are enduring biting mountain frost under tarpaulin roofs.",
      "Local wards say land verification delays have slowed disbursement of the first housing tranche."
    ),
    views: 6800,
  },
  {
    id: "ep-2",
    slug: "how-kushal-bhurtel-turned-july-setback-into-december-resurgence",
    category: "Sports",
    categorySlug: "sports",
    subcategory: "Cricket",
    title: "How Kushal Bhurtel turned a July setback into a December resurgence",
    excerpt: "Technical adjustments to his backlift have restored the opener's fluency ahead of the Kirtipur tri-series.",
    author: "Binod Pandey",
    publishedAt: "December 15, 2026",
    updatedAt: "December 15, 2026 17:30",
    location: "Kathmandu",
    image: "/images/articles/dummyimg.jpg",
    body: DEFAULT_BODY(
      "After a lean summer spell, Nepali opener Kushal Bhurtel spent six weeks fine-tuning his footwork against high-pace bowling.",
      "His back-to-back half-centuries in warm-up games have lifted dressing room confidence."
    ),
    views: 5100,
  },
  {
    id: "ep-3",
    slug: "can-a-billion-rupees-put-nepali-football-back-on-its-feet",
    category: "Sports",
    categorySlug: "sports",
    subcategory: "Football",
    title: "Can a billion rupees put Nepali football back on its feet?",
    excerpt: "Fresh corporate sponsorship promises league stability, but governance reforms inside ANFA remain contested.",
    author: "Sports Bureau",
    publishedAt: "December 15, 2026",
    updatedAt: "December 15, 2026 13:00",
    location: "Lalitpur",
    image: "/images/articles/dummyimg.jpg",
    body: DEFAULT_BODY(
      "Clubs across the A-Division have welcomed a proposed multi-year broadcast and sponsorship package worth one billion rupees.",
      "Yet veteran coaches warn that money alone cannot revive youth academies without calendar certainty."
    ),
    views: 4950,
  },
  {
    id: "ep-4",
    slug: "how-businessmen-acquitted-in-malaysia-job-fraud-cases-built-new-operation",
    category: "Investigations",
    categorySlug: "investigations",
    subcategory: "Special Reports",
    title: "How businessmen acquitted in Malaysia job fraud cases built a new operation with official backing",
    excerpt: "A Kathmandu Post investigation traces newly licensed recruitment agencies linked to previously investigated intermediaries.",
    author: "Chandan Kumar Mandal",
    publishedAt: "December 14, 2026",
    updatedAt: "December 14, 2026 09:00",
    location: "Kathmandu",
    image: "/images/articles/dummyimg.jpg",
    body: DEFAULT_BODY(
      "Corporate registry filings reviewed by the Post show how brokers once investigated for overcharging migrant workers re-entered the foreign employment sector through newly incorporated entities.",
      "Labour rights advocates urged stricter beneficial-ownership vetting before issuing licences."
    ),
    views: 8700,
  },
  {
    id: "ep-5",
    slug: "who-is-paying-attention-to-what-nepals-children-watch",
    category: "Features",
    categorySlug: "features",
    subcategory: "Society",
    title: "Who is paying attention to what Nepal’s children watch?",
    excerpt: "As smartphone ownership reaches younger households, educators warn of unchecked algorithmic feeds.",
    author: "Prashanna Pokharel",
    publishedAt: "December 14, 2026",
    updatedAt: "December 14, 2026 08:20",
    location: "Kathmandu",
    image: "/images/articles/dummyimg.jpg",
    body: DEFAULT_BODY(
      "Principals across Kathmandu Valley schools note rising screen fatigue among primary students hooked on short-form video loops.",
      "Child psychologists recommend co-viewing routines and media-literacy modules in school curricula."
    ),
    views: 5300,
  },

  // CULTURE & ARTS FEATURE BLOCK (5)
  {
    id: "culture-main",
    slug: "kathmandu-winter-theatre-festival-draws-record-audiences",
    category: "Culture & Lifestyle",
    categorySlug: "art-culture",
    subcategory: "Theatre",
    title: "Kathmandu’s winter theatre revival draws record young audiences",
    excerpt:
      "Independent playhouses from Thapagaun to Teku are staging sold-out original Nepali scripts blending oral folklore with contemporary satire.",
    author: "Anushka Shrestha",
    publishedAt: "December 16, 2026",
    updatedAt: "December 16, 2026 17:00",
    location: "Kathmandu",
    image: "/images/articles/dummyimg.jpg",
    body: DEFAULT_BODY(
      "Evening queues outside Kathmandu’s independent black-box theatres have become a familiar winter sight as college students and families embrace live stage productions.",
      "Directors say bold contemporary writing in Nepali and Nepal Bhasa is bringing new energy to local theatre."
    ),
    views: 4400,
  },
  {
    id: "culture-mid-1",
    slug: "whats-so-special-about-this-tiktok-famous-dyakula-momo",
    category: "Food",
    categorySlug: "food",
    subcategory: "Newari Cuisine",
    title: "What’s so special about this TikTok-famous dyakula momo?",
    excerpt:
      "At a crowded Satdobato eatery, a Newari buff stew served with momo has become an unlikely winter sensation...",
    author: "Aayush Niroula",
    publishedAt: "December 16, 2026",
    updatedAt: "December 16, 2026 14:30",
    location: "Lalitpur",
    image: "/images/articles/dummyimg.jpg",
    body: DEFAULT_BODY(
      "Every afternoon at 3 pm, diners pack a narrow lane in Satdobato for bowls of steaming dyakula—slow-simmered buffalo meat stew paired with hand-pleated momo.",
      "Owner Ramesh Maharjan credits his grandmother’s roasted spice blend for keeping queues wrapping round the block."
    ),
    views: 7900,
  },
  {
    id: "culture-mid-2",
    slug: "pottery-squares-quiet-revolution-in-bhaktapur",
    category: "Culture & Lifestyle",
    categorySlug: "art-culture",
    subcategory: "Visual Art",
    title: "Pottery Square’s quiet revolution in Bhaktapur",
    excerpt:
      "Young ceramicists are pairing centuries-old black clay techniques with modern architectural tableware...",
    author: "Srizu Bajracharya",
    publishedAt: "December 15, 2026",
    updatedAt: "December 15, 2026 12:15",
    location: "Bhaktapur",
    image: "/images/articles/dummyimg.jpg",
    body: DEFAULT_BODY(
      "In Bhaktapur's sunlit Pottery Square, third-generation artisans are firing sleek stoneware alongside traditional clay diyas.",
      "Boutique hotels across Kathmandu Valley now source handmade ceramics directly from these family kilns."
    ),
    views: 3600,
  },
  {
    id: "culture-right-1",
    slug: "a-three-day-celebration-of-faith-food-and-tradition",
    category: "Culture & Lifestyle",
    categorySlug: "art-culture",
    subcategory: "Festivals",
    title: "A three-day celebration of faith, food and tradition",
    excerpt:
      "The legend of Goddess Mahalaxmi saving Balambu residents from a demon makes Balambu Mahalaxmi Jatra...",
    author: "Post Report",
    publishedAt: "December 16, 2026",
    updatedAt: "December 16, 2026 11:40",
    location: "Balambu",
    image: "/images/articles/dummyimg.jpg",
    body: DEFAULT_BODY(
      "Dholak beats and traditional dhime drums echoed across Balambu as thousands gathered for the annual Mahalaxmi Jatra procession.",
      "Families prepared traditional Newari feasts while palanquins wound through historic brick alleys."
    ),
    views: 4100,
  },
  {
    id: "culture-right-2",
    slug: "young-illustrators-bring-nepali-folk-tales-back-to-print",
    category: "Culture & Lifestyle",
    categorySlug: "art-culture",
    subcategory: "Books",
    title: "Young illustrators bring Nepali folk tales back to print",
    excerpt:
      "Independent publishing collectives in Patan are reimagining classic Himalayan parables in risograph editions...",
    author: "Timothy Aryal",
    publishedAt: "December 14, 2026",
    updatedAt: "December 14, 2026 15:00",
    location: "Lalitpur",
    image: "/images/articles/dummyimg.jpg",
    body: DEFAULT_BODY(
      "From Yeti folklore to Kathmandu Valley legends, bilingual illustrated picture books are finding enthusiastic buyers at weekend book fairs.",
      "Illustrators say tactile print storytelling gives children vivid connections to local heritage."
    ),
    views: 2800,
  },

  // NEPALI DIASPORA FEATURE BLOCK (5)
  {
    id: "diaspora-main",
    slug: "kiran-sitaula-becomes-mayor-of-marylands-town-of-indian-head",
    category: "Nepali Diaspora",
    categorySlug: "nepali-diaspora",
    subcategory: "North America",
    title: "Kiran Sitaula becomes mayor of Maryland's town of Indian Head",
    excerpt:
      "Sitaula, who had served as deputy mayor of Indian Head since 2015, took over as mayor on December 1 after his predecessor became a county commissioner.",
    author: "Post Report",
    publishedAt: "December 15, 2026",
    updatedAt: "December 15, 2026 11:10",
    location: "Maryland",
    image: "/images/articles/dummyimg.jpg",
    body: DEFAULT_BODY(
      "Nepali-American civic leader Kiran Sitaula was sworn in as mayor of Indian Head, Maryland, marking a proud milestone for the expanding Nepali diaspora in the United States.",
      "Having served more than a decade on the town council, Sitaula pledged to prioritise waterfront revitalisation and small-business growth."
    ),
    views: 8400,
  },
  {
    id: "diaspora-mid-1",
    slug: "nepali-workers-at-ankara-firm-resume-work-after-wage-deal",
    category: "Nepali Diaspora",
    categorySlug: "nepali-diaspora",
    subcategory: "Europe",
    title: "Nepali workers at Ankara firm resume duty after wage accord",
    excerpt:
      "Most of the 350 workers at Ankara-based Kumtel have resumed work after the company agreed to clear overdue allowances...",
    author: "Post Report",
    publishedAt: "December 14, 2026",
    updatedAt: "December 14, 2026 18:00",
    location: "Ankara",
    image: "/images/articles/dummyimg.jpg",
    body: DEFAULT_BODY(
      "Nepali factory employees in Ankara returned to shifts following mediated talks between management and labour representatives.",
      "Nepal's diplomatic mission confirmed that housing and overtime payment guarantees were documented in writing."
    ),
    views: 4200,
  },
  {
    id: "diaspora-mid-2",
    slug: "nepali-community-centres-expand-across-greater-toronto",
    category: "Nepali Diaspora",
    categorySlug: "nepali-diaspora",
    subcategory: "North America",
    title: "Community cultural centres expand across Greater Toronto",
    excerpt:
      "Weekend language schools and heritage halls funded by diaspora donations are serving thousands of second-generation youth...",
    author: "Post Report",
    publishedAt: "December 13, 2026",
    updatedAt: "December 13, 2026 14:00",
    location: "Toronto",
    image: "/images/articles/dummyimg.jpg",
    body: DEFAULT_BODY(
      "Growing Nepali communities across Ontario have opened new multifunctional cultural halls hosting Nepali language classes and elderly support programmes.",
      "Organisers say preserving cultural continuity helps newcomers integrate while staying rooted."
    ),
    views: 3100,
  },
  {
    id: "diaspora-right-1",
    slug: "over-600-nepali-workers-in-romania-report-pay-and-accommodation-dispute",
    category: "Nepali Diaspora",
    categorySlug: "nepali-diaspora",
    subcategory: "Europe",
    title: "Over 600 Nepali workers in Romania report pay and accommodation dispute",
    excerpt:
      "Workers allege that a Romanian logistics firm is offering lower wages than those promised in pre-departure contracts...",
    author: "Chandan Kumar Mandal",
    publishedAt: "December 15, 2026",
    updatedAt: "December 15, 2026 16:45",
    location: "Bucharest",
    image: "/images/articles/dummyimg.jpg",
    body: DEFAULT_BODY(
      "Over 600 Nepali logistics workers in Romania have petitioned labour authorities over contract discrepancies and overcrowded dormitories.",
      "Nepal’s Embassy in Berlin has engaged Romanian labour inspectors to review the workers’ employment records."
    ),
    views: 6100,
  },
  {
    id: "diaspora-right-2",
    slug: "australian-pm-albanese-dons-dhaka-topi-to-celebrate-nepal-festival-in-sydney",
    category: "Nepali Diaspora",
    categorySlug: "nepali-diaspora",
    subcategory: "Australia",
    title: "Australian PM Albanese dons Dhaka topi to celebrate Nepal Festival in Sydney",
    excerpt:
      "Anthony Albanese praises the Nepali community’s contribution to Australia, joining the festivities at Darling Harbour...",
    author: "Post Report",
    publishedAt: "December 14, 2026",
    updatedAt: "December 14, 2026 13:20",
    location: "Sydney",
    image: "/images/articles/dummyimg.jpg",
    body: DEFAULT_BODY(
      "Australian Prime Minister Anthony Albanese drew loud cheers at Sydney’s Darling Harbour when he wore a traditional Nepali Dhaka topi at the biennial Nepal Festival.",
      "Tens of thousands of visitors sampled Nepali cuisine and watched traditional Lakhey and Maruni dances."
    ),
    views: 7400,
  },

  // EXTRA CATEGORY ARTICLES FOR RICH 4x4 GRID & CATEGORY PAGES
  {
    id: "money-1",
    slug: "intercontinental-welcomes-first-guests-at-pokhara-resort",
    category: "Money",
    categorySlug: "money",
    subcategory: "Tourism",
    title: "InterContinental welcomes first guests at Pokhara resort",
    excerpt: "New lakeside luxury property adds 120 keys as Pokhara prepares for peak spring tourism arrivals.",
    author: "Sangam Prasain",
    publishedAt: "December 16, 2026",
    updatedAt: "December 16, 2026 10:30",
    location: "Pokhara",
    image: "/images/articles/dummyimg.jpg",
    body: DEFAULT_BODY(
      "International hospitality chain InterContinental has opened its lakeside resort property in Pokhara, signalling renewed investor confidence in high-end tourism.",
      "Industry executives hope improved highway connectivity will lift average tourist stays."
    ),
    views: 4400,
  },
  {
    id: "climate-1",
    slug: "bird-populations-continue-to-fall",
    category: "Climate & Environment",
    categorySlug: "climate-environment",
    subcategory: "Biodiversity",
    title: "Bird populations continue to fall",
    excerpt: "Wetland degradation and pesticide run-off threaten migratory waterfowl across Nepal's southern plains.",
    author: "Kosh Raj Koirala",
    publishedAt: "December 16, 2026",
    updatedAt: "December 16, 2026 09:00",
    location: "Chitwan",
    image: "/images/articles/dummyimg.jpg",
    body: DEFAULT_BODY(
      "Ornithologists conducting mid-winter waterfowl counts report troubling declines across Koshi Tappu and Chitwan wetlands.",
      "Conservationists called for buffer-zone protection and stricter regulation of agricultural chemicals."
    ),
    views: 3300,
  },
  {
    id: "health-1",
    slug: "bird-flu-detected-at-seven-sites-in-kathmandu-valley",
    category: "Health",
    categorySlug: "health",
    subcategory: "Disease Control",
    title: "Bird flu detected at seven sites in Kathmandu Valley since mid-July",
    excerpt: "Veterinary teams step up biosecurity inspections at poultry farms and live bird markets.",
    author: "Arjun Poudel",
    publishedAt: "December 16, 2026",
    updatedAt: "December 16, 2026 08:40",
    location: "Kathmandu",
    image: "/images/articles/dummyimg.jpg",
    body: DEFAULT_BODY(
      "Livestock health authorities confirmed seven localised avian influenza outbreaks across the Valley over the past five months.",
      "Officials assured consumers that strict quarantine and culling protocols remain in place."
    ),
    views: 4100,
  },
  {
    id: "food-1",
    slug: "momo-mon-amour-a-nepali-bill-of-fare-and-affair",
    category: "Food",
    categorySlug: "food",
    subcategory: "Reviews",
    title: "Momo, mon amour: A Nepali bill of fare — and affair",
    excerpt: "How Kathmandu's favourite comfort dumpling evolved from Himalayan trail snack to cosmopolitan culinary obsession.",
    author: "Anushka Shrestha",
    publishedAt: "December 15, 2026",
    updatedAt: "December 15, 2026 11:00",
    location: "Kathmandu",
    image: "/images/articles/dummyimg.jpg",
    body: DEFAULT_BODY(
      "From roadside jhol momo stalls in Asan to truffle-infused tasting menus in Jhamsikhel, the humble dumpling continues to reinvent itself.",
      "Restaurateurs trace its enduring appeal to balance of dough, broth and freshly ground Timur."
    ),
    views: 5600,
  },
  {
    id: "travel-1",
    slug: "everest-base-camp-trek-from-self-doubt-to-finding-my-feet-in-the-himalayas",
    category: "Travel",
    categorySlug: "travel",
    subcategory: "Himalayas",
    title: "Everest Base Camp trek: From self-doubt to finding my feet in the Himalayas",
    excerpt: "Twelve days along the Dudh Koshi valley prove that slow pacing and Sherpa hospitality outlast altitude fears.",
    author: "Prashanna Pokharel",
    publishedAt: "December 15, 2026",
    updatedAt: "December 15, 2026 09:30",
    location: "Solukhumbu",
    image: "/images/articles/dummyimg.jpg",
    body: DEFAULT_BODY(
      "Stepping onto the suspension bridge below Namche Bazaar in crisp December air turns apprehension into awe within hours.",
      "Winter trekkers enjoy crystal-clear views of Ama Dablam and quiet teahouse hearths."
    ),
    views: 4900,
  },
  {
    id: "tech-1",
    slug: "digital-public-infrastructure-gains-momentum-across-municipalities",
    category: "Science & Technology",
    categorySlug: "science-technology",
    subcategory: "AI & Policy",
    title: "Digital public infrastructure gains momentum across municipalities",
    excerpt: "Over 140 local governments adopt unified citizen service portals for vital registrations and tax payments.",
    author: "Tech Desk",
    publishedAt: "December 15, 2026",
    updatedAt: "December 15, 2026 14:10",
    location: "Kathmandu",
    image: "/images/articles/dummyimg.jpg",
    body: DEFAULT_BODY(
      "Civic technology teams working with provincial ministries have rolled out interoperable digital IDs for municipal services.",
      "Citizens report dramatic drops in queue times for birth and land records."
    ),
    views: 3200,
  },
  {
    id: "valley-1",
    slug: "woman-found-dead-in-kathmandu-hotel-man-arrested",
    category: "Valley",
    categorySlug: "valley",
    subcategory: "Kathmandu",
    title: "Woman found dead in Kathmandu hotel, man arrested on suspicion of murder",
    excerpt: "District Police Range Kathmandu initiates forensic inquiry after hotel staff alerted authorities in Sundhara.",
    author: "Post Report",
    publishedAt: "December 16, 2026",
    updatedAt: "December 16, 2026 19:20",
    location: "Kathmandu",
    image: "/images/articles/dummyimg.jpg",
    body: DEFAULT_BODY(
      "Kathmandu police took a suspect into custody on Wednesday night following the discovery of a woman's body in a guest house near Sundhara.",
      "Forensic specialists and homicide investigators are reviewing CCTV footage from nearby streets."
    ),
    views: 6100,
  },
];

export const VISUAL_STORIES: VisualStory[] = [
  {
    id: "vs-1",
    slug: "revisiting-the-sites-of-the-26-11-mumbai-terrorist-attacks",
    title: "Revisiting the sites of the 26/11 Mumbai terrorist attacks",
    image: "/images/articles/dummyimg.jpg",
    photoCount: 12,
    photographer: "AP / Post Archive",
    date: "December 16, 2026",
    description:
      "A photographic look back at landmarks across southern Mumbai—from the Taj Mahal Palace Hotel to Chhatrapati Shivaji Terminus—years after the 2008 attacks.",
  },
  {
    id: "vs-2",
    slug: "medical-interns-protest-over-pay-and-working-conditions",
    title: "Medical interns protest over pay and working conditions",
    image: "/images/articles/dummyimg.jpg",
    photoCount: 9,
    photographer: "Angad Dhakal",
    date: "December 16, 2026",
    description:
      "Junior doctors and medical interns rally at Maitighar Mandala demanding standardised monthly stipends and humane duty rosters.",
  },
  {
    id: "vs-3",
    slug: "stolen-13th-century-buddhist-statue-reinstated-at-kathmandu-shrine",
    title: "Stolen 13th-century Buddhist statue reinstated at Kathmandu shrine after five decades",
    image: "/images/articles/dummyimg.jpg",
    photoCount: 15,
    photographer: "Hemanta Shrestha",
    date: "December 15, 2026",
    description:
      "Devotees and heritage activists celebrate the sacred homecoming of an ancient bronze sculpture repatriated to its traditional bahal in Kathmandu.",
  },
  {
    id: "vs-4",
    slug: "kathmandu-under-a-veil-of-haze",
    title: "Kathmandu under a veil of haze",
    image: "/images/articles/dummyimg.jpg",
    photoCount: 10,
    photographer: "Sanjoy Lama",
    date: "December 17, 2026",
    description:
      "Morning inversion layers trap smoke and particulate dust across the Kathmandu Valley bowl as winter air quality slips into unhealthy territory.",
  },
];

export const VIDEOS_LIST: VideoItem[] = [
  {
    id: "vid-1",
    slug: "five-takeaways-from-prime-minister-balendra-shahs-un-address",
    title: "Five takeaways from Prime Minister Balendra Shah’s UN address",
    image: "/images/articles/dummyimg.jpg",
    duration: "04:32",
    publishedAt: "December 16, 2026",
    description:
      "Key highlights from Prime Minister Balendra Shah's address to the United Nations covering climate justice, mountain diplomacy and peacekeeper safety.",
  },
  {
    id: "vid-2",
    slug: "a-legacy-in-clay-how-laxmi-kumar-prajapati-is-modernising-his-ancestral-profession",
    title:
      "A legacy in clay: How Laxmi Kumar Prajapati is modernising his ancestral profession",
    image: "/images/articles/dummyimg.jpg",
    duration: "06:18",
    publishedAt: "December 15, 2026",
    description:
      "Inside a Bhaktapur studio where heritage terracotta craft meets contemporary design and international export markets.",
  },
  {
    id: "vid-3",
    slug: "nepals-mahanayak-on-memes-discipline-superheroes-and-his-book",
    title:
      "Nepal’s Mahanayak on memes, discipline, superheroes, and his book ‘Yug Dekhi Yug Samma’",
    image: "/images/articles/dummyimg.jpg",
    duration: "14:05",
    publishedAt: "December 14, 2026",
    description:
      "Veteran actor Rajesh Hamal sits down with THE INTERNATIONAL POST for a candid conversation on internet culture, fitness and memoir writing.",
  },
  {
    id: "vid-4",
    slug: "how-optimistic-are-you-about-nepals-future-following-the-gen-z-movement",
    title:
      "How optimistic are you about Nepal’s future following the Gen Z movement?",
    image: "/images/articles/dummyimg.jpg",
    duration: "05:44",
    publishedAt: "December 13, 2026",
    description:
      "Young voters, university students and small-business owners across Kathmandu share their expectations for political reform.",
  },
];

export const PUBLIC_PULSE_POLL: PollData = {
  id: "poll-ambassadors-2026",
  image: "/images/articles/dummyimg.jpg",
  question:
    "Several of Nepal’s diplomatic missions have remained without ambassadors for nearly a year. What should the government prioritise?",
  options: [
    { id: "opt-1", label: "Speed up appointments", votes: 142 },
    { id: "opt-2", label: "Put merit before politics", votes: 518 },
    { id: "opt-3", label: "End political bargaining", votes: 294 },
    { id: "opt-4", label: "Ensure diplomatic continuity", votes: 116 },
  ],
};

// 16 categories in 4x4 grid (exact structure observed on kathmandupost.com)
export const CATEGORY_GRID_4X4: CategoryBlockData[] = [
  {
    title: "National",
    slug: "national",
    lead: {
      slug: "foreign-minister-to-lead-delegation-to-israel-and-syria-after-peacekeeper-deaths",
      categorySlug: "national",
      title:
        "Foreign minister to lead delegation to Israel and Syria after peacekeeper deaths",
      image: "/images/articles/dummyimg.jpg",
    },
    links: [
      {
        slug: "president-appoints-ambassadors-to-four-countries",
        categorySlug: "national",
        title: "President appoints ambassadors to four countries",
      },
      {
        slug: "neverrest-project-joins-un-ecosystem-restoration-initiative",
        categorySlug: "climate-environment",
        title: "NeverRest Project joins UN ecosystem restoration initiative",
      },
      {
        slug: "turkeys-envoy-condemns-israeli-attack-on-undof-facility-in-syria",
        categorySlug: "world",
        title: "Turkey’s envoy condemns Israeli attack on UNDOF facility in Syria",
      },
      {
        slug: "nepali-army-condemns-israeli-attack-on-peacekeepers-base-in-syria",
        categorySlug: "national",
        title: "Nepali Army condemns Israeli attack on peacekeepers’ base in Syria",
      },
    ],
  },
  {
    title: "Politics",
    slug: "politics",
    lead: {
      slug: "olis-bid-to-oust-koshi-chief-minister-karki-backfires",
      categorySlug: "politics",
      title:
        "Oli’s bid to oust Koshi chief minister Karki backfires as UML lawmakers re-elect him",
      image: "/images/articles/dummyimg.jpg",
    },
    links: [
      {
        slug: "eight-months-in-office-government-yet-to-complete-ambassadorial-appointments",
        categorySlug: "politics",
        title: "Hikmat Karki re-elected UML parliamentary party leader in Koshi",
      },
      {
        slug: "prime-minister-shah-condemns-israeli-attack-on-nepali-peacekeepers",
        categorySlug: "politics",
        title:
          "Two Koshi ministers announce resignations amid move to oust chief minister",
      },
      {
        slug: "lamichhane-calls-for-impartial-probe-into-attack-on-nepali-peacekeepers",
        categorySlug: "politics",
        title: "Parallel House proceedings loom as President summons special session",
      },
      {
        slug: "the-rsp-must-avoid-the-mistakes-of-nepals-past-majority-governments",
        categorySlug: "opinion",
        title: "UML senior leader Bidya Bhandari urges Koshi chief minister not to resign",
      },
    ],
  },
  {
    title: "Valley",
    slug: "valley",
    lead: {
      slug: "woman-found-dead-in-kathmandu-hotel-man-arrested",
      categorySlug: "valley",
      title:
        "Woman found dead in Kathmandu hotel, man arrested on suspicion of murder",
      image: "/images/articles/dummyimg.jpg",
    },
    links: [
      {
        slug: "nepal-to-deport-76-chinese-and-japanese-nationals-arrested-in-kavre",
        categorySlug: "valley",
        title: "Police open organised-crime probe into 21.75kg gold seizure",
      },
      {
        slug: "public-hospitals-spend-tens-of-millions-on-cleaning",
        categorySlug: "health",
        title: "Kathmandu Valley begins selling meat with safety stamps",
      },
      {
        slug: "a-three-day-celebration-of-faith-food-and-tradition",
        categorySlug: "art-culture",
        title: "Kathmandu metropolis bans sale of plastic flowers and garlands ahead of Tihar",
      },
      {
        slug: "tatopani-border-crossing-remains-shut-despite-scheduled-reopening",
        categorySlug: "national",
        title: "More than 576,000 leave Kathmandu Valley for Dashain",
      },
    ],
  },
  {
    title: "Money",
    slug: "money",
    lead: {
      slug: "intercontinental-welcomes-first-guests-at-pokhara-resort",
      categorySlug: "money",
      title: "InterContinental welcomes first guests at Pokhara resort",
      image: "/images/articles/dummyimg.jpg",
    },
    links: [
      {
        slug: "how-my-journey-through-nepals-private-sector-inspired-a-commitment-to-political-reform",
        categorySlug: "opinion",
        title: "Korean firm offers Nepali brick industry a cleaner option",
      },
      {
        slug: "tatopani-border-crossing-remains-shut-despite-scheduled-reopening",
        categorySlug: "national",
        title: "New ordinance offers no route to reopening Chitwan’s former jungle hotels",
      },
      {
        slug: "us-senate-passes-chinese-car-ban-through-at-least-2042",
        categorySlug: "world",
        title: "Government scraps VAT on monthly household electricity consumption up to 150 units",
      },
      {
        slug: "government-divides-diplomatic-missions-into-four-categories",
        categorySlug: "national",
        title: "Government raises raw milk purchase price to Rs72 per litre",
      },
    ],
  },
  {
    title: "Climate & Environment",
    slug: "climate-environment",
    lead: {
      slug: "bird-populations-continue-to-fall",
      categorySlug: "climate-environment",
      title: "Bird populations continue to fall",
      image: "/images/articles/dummyimg.jpg",
    },
    links: [
      {
        slug: "three-months-after-bhotekoshi-floods-families-face-winter-in-shelters",
        categorySlug: "climate-environment",
        title: "On Langtang Lirung, locating the source of Nepal’s Bhotekoshi disaster",
      },
      {
        slug: "neverrest-project-joins-un-ecosystem-restoration-initiative",
        categorySlug: "climate-environment",
        title: "Nepal forecast to receive above-normal winter precipitation",
      },
      {
        slug: "who-pays-when-the-road-washes-away",
        categorySlug: "opinion",
        title: "Kathmandu air quality deteriorates sharply as winter inversion sets in",
      },
      {
        slug: "everest-base-camp-trek-from-self-doubt-to-finding-my-feet-in-the-himalayas",
        categorySlug: "travel",
        title: "Snowfall delays high-altitude trail maintenance in Mustang",
      },
    ],
  },
  {
    title: "Health",
    slug: "health",
    lead: {
      slug: "bird-flu-detected-at-seven-sites-in-kathmandu-valley",
      categorySlug: "health",
      title: "Bird flu detected at seven sites in Kathmandu Valley since mid-July",
      image: "/images/articles/dummyimg.jpg",
    },
    links: [
      {
        slug: "public-hospitals-spend-tens-of-millions-on-cleaning",
        categorySlug: "health",
        title: "As Nipah spreads in India, Nepal’s outbreak preparedness comes under scrutiny",
      },
      {
        slug: "for-nepali-women-sexual-coercion-continues-into-motherhood",
        categorySlug: "health",
        title: "District hospitals report shortage of essential paediatric antibiotics",
      },
      {
        slug: "who-is-paying-attention-to-what-nepals-children-watch",
        categorySlug: "features",
        title: "Doctors urge air-pollution precautions for asthma patients in Kathmandu",
      },
      {
        slug: "public-hospitals-spend-tens-of-millions-on-cleaning",
        categorySlug: "health",
        title: "Health ministry expands dengue vector surveillance across 22 districts",
      },
    ],
  },
  {
    title: "Food",
    slug: "food",
    lead: {
      slug: "momo-mon-amour-a-nepali-bill-of-fare-and-affair",
      categorySlug: "food",
      title: "Momo, mon amour: A Nepali bill of fare — and affair",
      image: "/images/articles/dummyimg.jpg",
    },
    links: [
      {
        slug: "whats-so-special-about-this-tiktok-famous-dyakula-momo",
        categorySlug: "food",
        title: "Beyond sushi and sukiyaki, a taste of Japanese culture in Kathmandu",
      },
      {
        slug: "a-three-day-celebration-of-faith-food-and-tradition",
        categorySlug: "art-culture",
        title: "When December smells like sugar and spice across Patan bakeries",
      },
      {
        slug: "momo-mon-amour-a-nepali-bill-of-fare-and-affair",
        categorySlug: "food",
        title: "How Ilam orthodox tea growers are winning European speciality awards",
      },
      {
        slug: "whats-so-special-about-this-tiktok-famous-dyakula-momo",
        categorySlug: "food",
        title: "A guide to Kathmandu’s best winter yomari spots",
      },
    ],
  },
  {
    title: "Travel",
    slug: "travel",
    lead: {
      slug: "everest-base-camp-trek-from-self-doubt-to-finding-my-feet-in-the-himalayas",
      categorySlug: "travel",
      title: "Everest Base Camp trek: From self-doubt to finding my feet in the Himalayas",
      image: "/images/articles/dummyimg.jpg",
    },
    links: [
      {
        slug: "intercontinental-welcomes-first-guests-at-pokhara-resort",
        categorySlug: "money",
        title: "The spiritual path to Poon Hill",
      },
      {
        slug: "a-three-day-celebration-of-faith-food-and-tradition",
        categorySlug: "art-culture",
        title: "‘Kailash Kora’ explores sacred journeys across the trans-Himalaya",
      },
      {
        slug: "pottery-squares-quiet-revolution-in-bhaktapur",
        categorySlug: "art-culture",
        title: "Winter homestays revive heritage hospitality in Bandipur",
      },
      {
        slug: "everest-base-camp-trek-from-self-doubt-to-finding-my-feet-in-the-himalayas",
        categorySlug: "travel",
        title: "Why off-season Annapurna trails appeal to quiet walkers",
      },
    ],
  },
  {
    title: "Science & Technology",
    slug: "science-technology",
    lead: {
      slug: "digital-public-infrastructure-gains-momentum-across-municipalities",
      categorySlug: "science-technology",
      title: "Digital public infrastructure gains momentum across municipalities",
      image: "/images/articles/dummyimg.jpg",
    },
    links: [
      {
        slug: "us-senate-passes-chinese-car-ban-through-at-least-2042",
        categorySlug: "world",
        title: "Regulators review draft data-localisation rules for cloud providers",
      },
      {
        slug: "nepal-to-deport-76-chinese-and-japanese-nationals-arrested-in-kavre",
        categorySlug: "valley",
        title: "Cyber bureau warns against AI voice-cloning scams targeting families",
      },
      {
        slug: "who-is-paying-attention-to-what-nepals-children-watch",
        categorySlug: "features",
        title: "Kathmandu universities launch joint Nepali-language LLM benchmark",
      },
      {
        slug: "digital-public-infrastructure-gains-momentum-across-municipalities",
        categorySlug: "science-technology",
        title: "Telecom authority expands rural 4G tower coverage in Karnali",
      },
    ],
  },
  {
    title: "Sports",
    slug: "sports",
    lead: {
      slug: "a-century-of-odis-awaits-rohit-paudel-in-kirtipur",
      categorySlug: "sports",
      title: "A century of ODIs awaits Rohit Paudel in Kirtipur",
      image: "/images/articles/dummyimg.jpg",
    },
    links: [
      {
        slug: "nepal-gears-up-for-crucial-cwc-qualifier-play-off-clash",
        categorySlug: "sports",
        title: "Nepal gears up for crucial CWC Qualifier Play-off clash at TU Ground",
      },
      {
        slug: "birgunj-appoint-chetan-ghimire-as-head-coach",
        categorySlug: "sports",
        title: "Birgunj appoint Chetan Ghimire as head coach",
      },
      {
        slug: "how-kushal-bhurtel-turned-july-setback-into-december-resurgence",
        categorySlug: "sports",
        title: "How Kushal Bhurtel turned a July setback into a December resurgence",
      },
      {
        slug: "can-a-billion-rupees-put-nepali-football-back-on-its-feet",
        categorySlug: "sports",
        title: "Can a billion rupees put Nepali football back on its feet?",
      },
    ],
  },
  {
    title: "World",
    slug: "world",
    lead: {
      slug: "us-senate-passes-chinese-car-ban-through-at-least-2042",
      categorySlug: "world",
      title: "US Senate passes Chinese car ban through at least 2042",
      image: "/images/articles/dummyimg.jpg",
    },
    links: [
      {
        slug: "turkeys-envoy-condemns-israeli-attack-on-undof-facility-in-syria",
        categorySlug: "world",
        title: "Turkey’s envoy condemns Israeli attack on UNDOF facility in Syria",
      },
      {
        slug: "india-condemns-attack-on-nepali-peacekeepers-in-syria",
        categorySlug: "world",
        title: "India condemns attack on Nepali peacekeepers in Syria, calls for probe",
      },
      {
        slug: "four-nepali-peacekeepers-killed-in-israeli-strike-on-un-position-in-golan",
        categorySlug: "national",
        title: "UN Security Council members voice alarm over Golan buffer zone clashes",
      },
      {
        slug: "australian-pm-albanese-dons-dhaka-topi-to-celebrate-nepal-festival-in-sydney",
        categorySlug: "nepali-diaspora",
        title: "Asia-Pacific trade ministers meet in Singapore amid tariff shifts",
      },
    ],
  },
  {
    title: "Features",
    slug: "features",
    lead: {
      slug: "who-is-paying-attention-to-what-nepals-children-watch",
      categorySlug: "features",
      title: "Who is paying attention to what Nepal’s children watch?",
      image: "/images/articles/dummyimg.jpg",
    },
    links: [
      {
        slug: "why-do-nepali-films-struggle-to-make-it-into-the-oscars",
        categorySlug: "art-culture",
        title: "Why do Nepali films struggle to make it into the Oscars?",
      },
      {
        slug: "pottery-squares-quiet-revolution-in-bhaktapur",
        categorySlug: "art-culture",
        title: "Pottery Square’s quiet revolution in Bhaktapur",
      },
      {
        slug: "three-months-after-bhotekoshi-floods-families-face-winter-in-shelters",
        categorySlug: "climate-environment",
        title: "Three months after Bhotekoshi floods, families face a winter in makeshift shelters",
      },
      {
        slug: "young-illustrators-bring-nepali-folk-tales-back-to-print",
        categorySlug: "art-culture",
        title: "Young illustrators bring Nepali folk tales back to print",
      },
    ],
  },
  {
    title: "Columns",
    slug: "columns",
    lead: {
      slug: "how-my-journey-through-nepals-private-sector-inspired-a-commitment-to-political-reform",
      categorySlug: "opinion",
      title:
        "How my journey through Nepal’s private sector inspired a commitment to political reform",
      image: "/images/articles/dummyimg.jpg",
    },
    links: [
      {
        slug: "who-pays-when-the-road-washes-away",
        categorySlug: "opinion",
        title: "Who pays when the road washes away?",
      },
      {
        slug: "the-rsp-must-avoid-the-mistakes-of-nepals-past-majority-governments",
        categorySlug: "opinion",
        title: "Rethinking provincial fiscal transfers before the next budget cycle",
      },
      {
        slug: "honour-the-gen-z-agreement",
        categorySlug: "opinion",
        title: "Why Nepal’s universities must stop losing research faculty",
      },
      {
        slug: "why-do-nepali-films-struggle-to-make-it-into-the-oscars",
        categorySlug: "art-culture",
        title: "The quiet endurance of Kathmandu’s neighbourhood libraries",
      },
    ],
  },
  {
    title: "Editorial",
    slug: "editorial",
    lead: {
      slug: "the-rsp-must-avoid-the-mistakes-of-nepals-past-majority-governments",
      categorySlug: "opinion",
      title: "The RSP must avoid the mistakes of Nepal’s past majority governments",
      image: "/images/articles/dummyimg.jpg",
    },
    links: [
      {
        slug: "honour-the-gen-z-agreement",
        categorySlug: "opinion",
        title: "Honour the Gen Z agreement",
      },
      {
        slug: "public-hospitals-spend-tens-of-millions-on-cleaning",
        categorySlug: "health",
        title: "Protect Nepal’s peacekeepers through firm diplomacy",
      },
      {
        slug: "tatopani-border-crossing-remains-shut-despite-scheduled-reopening",
        categorySlug: "national",
        title: "Keep northern trade corridors predictable and open",
      },
      {
        slug: "eight-months-in-office-government-yet-to-complete-ambassadorial-appointments",
        categorySlug: "politics",
        title: "End prolonged vacancies at vital foreign missions",
      },
    ],
  },
  {
    id: "cat-interviews",
    title: "Interviews",
    slug: "interviews",
    lead: {
      slug: "foreign-minister-to-lead-delegation-to-israel-and-syria-after-peacekeeper-deaths",
      categorySlug: "national",
      title:
        "‘Independent international inquiry into Golan attack is non-negotiable’",
      image: "/images/articles/dummyimg.jpg",
    },
    links: [
      {
        slug: "a-century-of-odis-awaits-rohit-paudel-in-kirtipur",
        categorySlug: "sports",
        title: "Rohit Paudel: ‘Playing 100 ODIs for Nepal feels surreal’",
      },
      {
        slug: "why-do-nepali-films-struggle-to-make-it-into-the-oscars",
        categorySlug: "art-culture",
        title: "Filmmakers reflect on taking Himalayan stories to global festivals",
      },
      {
        slug: "kiran-sitaula-becomes-mayor-of-marylands-town-of-indian-head",
        categorySlug: "nepali-diaspora",
        title: "Mayor Kiran Sitaula on civic service and diaspora leadership",
      },
      {
        slug: "pottery-squares-quiet-revolution-in-bhaktapur",
        categorySlug: "art-culture",
        title: "Master potters of Bhaktapur on keeping clay craft alive",
      },
    ],
  } as CategoryBlockData,
  {
    title: "Weather",
    slug: "weather",
    lead: {
      slug: "bird-populations-continue-to-fall",
      categorySlug: "climate-environment",
      title: "Morning fog and haze persist in Kathmandu as minimum drops to 6.4°C",
      image: "/images/articles/dummyimg.jpg",
    },
    links: [
      {
        slug: "three-months-after-bhotekoshi-floods-families-face-winter-in-shelters",
        categorySlug: "climate-environment",
        title: "Western disturbance brings light snow to high Himalayan passes",
      },
      {
        slug: "everest-base-camp-trek-from-self-doubt-to-finding-my-feet-in-the-himalayas",
        categorySlug: "travel",
        title: "Kathmandu air quality index touches 123 amid calm winds",
      },
      {
        slug: "tatopani-border-crossing-remains-shut-despite-scheduled-reopening",
        categorySlug: "national",
        title: "Dense morning mist disrupts early flights across Tarai airports",
      },
      {
        slug: "neverrest-project-joins-un-ecosystem-restoration-initiative",
        categorySlug: "climate-environment",
        title: "Meteorologists forecast dry afternoons across Bagmati and Gandaki",
      },
    ],
  },
];

// Helpers
export function getArticleUrl(article: { categorySlug: string; slug: string }) {
  return `/${article.categorySlug}/${article.slug}`;
}

export function getArticleBySlug(slug: string): Article | undefined {
  return ALL_ARTICLES.find((a) => a.slug === slug);
}

export function getArticlesByCategory(categorySlug: string): Article[] {
  const normalized = categorySlug.toLowerCase();
  if (normalized === "editorial" || normalized === "columns") {
    return ALL_ARTICLES.filter(
      (a) =>
        a.categorySlug === normalized ||
        a.subcategory?.toLowerCase() === normalized ||
        a.categorySlug === "opinion"
    );
  }
  const direct = ALL_ARTICLES.filter(
    (a) => a.categorySlug.toLowerCase() === normalized
  );
  if (direct.length >= 4) return direct;
  // Pad with related national/politics stories so every category page feels full & authentic
  const rest = ALL_ARTICLES.filter(
    (a) => a.categorySlug.toLowerCase() !== normalized
  ).slice(0, 8 - direct.length);
  return [...direct, ...rest];
}

export function searchArticles(query: string): Article[] {
  const q = query.trim().toLowerCase();
  if (!q) return ALL_ARTICLES.slice(0, 12);
  return ALL_ARTICLES.filter(
    (a) =>
      a.title.toLowerCase().includes(q) ||
      a.excerpt.toLowerCase().includes(q) ||
      a.author.toLowerCase().includes(q) ||
      a.category.toLowerCase().includes(q)
  );
}

export const HERO_LEFT_ARTICLES = ALL_ARTICLES.slice(0, 3);
export const HERO_CAROUSEL_ARTICLES = ALL_ARTICLES.slice(3, 5);
export const HERO_SECONDARY_ARTICLE = ALL_ARTICLES[5];
export const OPINION_ARTICLES = ALL_ARTICLES.slice(6, 10);

export const LATEST_UPDATES_ARTICLES: Article[] = [
  ALL_ARTICLES[0],
  ALL_ARTICLES[10], // President appoints ambassadors
  ALL_ARTICLES[3],  // Rohit Paudel
  ALL_ARTICLES[11], // Turkey envoy
  ALL_ARTICLES[12], // US Senate
  ALL_ARTICLES[13], // Nepali Army
  ALL_ARTICLES[14], // Public hospitals
  ALL_ARTICLES[15], // India condemns
  ALL_ARTICLES[16], // PM Shah
  ALL_ARTICLES[17], // Lamichhane
  ALL_ARTICLES[18], // Birgunj coach
  ALL_ARTICLES[1],  // Tatopani border
  ALL_ARTICLES[19], // NeverRest Project
  ALL_ARTICLES[20], // Koshi chief minister
];

export const MOST_READ_ARTICLES = ALL_ARTICLES.slice(21, 26);
export const EDITORS_PICKS_ARTICLES = ALL_ARTICLES.slice(26, 31);

export const CULTURE_MAIN_ARTICLE = ALL_ARTICLES[31];
export const CULTURE_MID_ARTICLES = ALL_ARTICLES.slice(32, 34);
export const CULTURE_RIGHT_ARTICLES = ALL_ARTICLES.slice(34, 36);

export const DIASPORA_MAIN_ARTICLE = ALL_ARTICLES[36];
export const DIASPORA_MID_ARTICLES = ALL_ARTICLES.slice(37, 39);
export const DIASPORA_RIGHT_ARTICLES = ALL_ARTICLES.slice(39, 41);
