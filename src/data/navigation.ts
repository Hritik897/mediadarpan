export interface NavLinkItem {
  label: string;
  href: string;
  children?: { label: string; href: string }[];
}

export const TOP_NAV_LINKS: NavLinkItem[] = [
  { label: "National", href: "/national" },
  { label: "Politics", href: "/politics" },
  { label: "Valley", href: "/valley" },
  { label: "Opinion", href: "/opinion" },
  { label: "Money", href: "/money" },
  { label: "Sports", href: "/sports" },
  { label: "Culture & Lifestyle", href: "/art-culture" },
];

export const DRAWER_GROUPS: NavLinkItem[][] = [
  [
    {
      label: "National",
      href: "/national",
      children: [
        { label: "National Security", href: "/national?sub=National+Security" },
        { label: "Koshi Province", href: "/national?sub=Koshi+Province" },
        { label: "Madhesh Province", href: "/national?sub=Madhesh+Province" },
        { label: "Bagmati Province", href: "/national?sub=Bagmati+Province" },
        { label: "Gandaki Province", href: "/national?sub=Gandaki+Province" },
        { label: "Lumbini Province", href: "/national?sub=Lumbini+Province" },
        { label: "Karnali Province", href: "/national?sub=Karnali+Province" },
        { label: "Sudurpaschim Province", href: "/national?sub=Sudurpaschim+Province" },
      ],
    },
    { label: "Politics", href: "/politics" },
    {
      label: "Valley",
      href: "/valley",
      children: [
        { label: "Kathmandu", href: "/valley?sub=Kathmandu" },
        { label: "Lalitpur", href: "/valley?sub=Lalitpur" },
        { label: "Bhaktapur", href: "/valley?sub=Bhaktapur" },
      ],
    },
    {
      label: "Opinion",
      href: "/opinion",
      children: [
        { label: "Editorial", href: "/editorial" },
        { label: "Columns", href: "/columns" },
        { label: "Letters", href: "/about/letters-to-the-editor" },
      ],
    },
    { label: "Money", href: "/money" },
    {
      label: "Sports",
      href: "/sports",
      children: [
        { label: "Cricket", href: "/sports?sub=Cricket" },
        { label: "Football", href: "/sports?sub=Football" },
        { label: "Other Sports", href: "/sports?sub=Other+Sports" },
      ],
    },
    {
      label: "Culture & Lifestyle",
      href: "/art-culture",
      children: [
        { label: "Arts & Theatre", href: "/art-culture?sub=Arts" },
        { label: "Books", href: "/art-culture?sub=Books" },
        { label: "Music", href: "/art-culture?sub=Music" },
        { label: "Film", href: "/art-culture?sub=Film" },
      ],
    },
    { label: "Health", href: "/health" },
    {
      label: "Food",
      href: "/food",
      children: [
        { label: "Food Reviews", href: "/food?sub=Reviews" },
        { label: "Recipes", href: "/food?sub=Recipes" },
      ],
    },
    { label: "Travel", href: "/travel" },
    { label: "Investigations", href: "/investigations" },
    { label: "Climate & Environment", href: "/climate-environment" },
    { label: "World", href: "/world" },
    { label: "Science & Technology", href: "/science-technology" },
  ],
  [
    { label: "Interviews", href: "/interviews" },
    { label: "Visual Stories", href: "/visual-stories" },
  ],
  [
    { label: "Crosswords & Sudoku", href: "/crosswords" },
    { label: "Horoscope", href: "/horoscope" },
    { label: "Forex", href: "/forex" },
  ],
  [
    { label: "Corrections", href: "/about/corrections" },
    { label: "Letters to the Editor", href: "/about/letters-to-the-editor" },
    { label: "Today's ePaper", href: "/epaper" },
  ],
];

export const TRENDING_TOPICS = [
  {
    label: "Nepali films at Oscars",
    href: "/art-culture/why-do-nepali-films-struggle-to-make-it-into-the-oscars",
  },
  {
    label: "Seizure of civil servants’ phones",
    href: "/national/public-hospitals-spend-tens-of-millions-on-cleaning",
  },
  {
    label: "CWC Qualifier Play-off",
    href: "/sports/a-century-of-odis-awaits-rohit-paudel-in-kirtipur",
  },
  {
    label: "Provincial politics",
    href: "/politics/olis-bid-to-oust-koshi-chief-minister-karki-backfires",
  },
  {
    label: "Attack on Nepali peacekeepers",
    href: "/national/foreign-minister-to-lead-delegation-to-israel-and-syria-after-peacekeeper-deaths",
  },
];

export const CATEGORY_SUBCATEGORIES: Record<string, string[]> = {
  national: [
    "National Security",
    "Koshi Province",
    "Madhesh Province",
    "Bagmati Province",
    "Gandaki Province",
    "Lumbini Province",
    "Karnali Province",
    "Sudurpaschim Province",
  ],
  politics: ["Federal Parliament", "Cabinet", "Elections", "Provincial Politics", "Diplomacy"],
  valley: ["Kathmandu", "Lalitpur", "Bhaktapur", "Heritage", "Urban Mobility"],
  opinion: ["Editorial", "Columns", "Op-Ed", "Letters"],
  money: ["Economy", "Banking", "Hydropower", "Tourism", "Trade"],
  sports: ["Cricket", "Football", "Athletics", "Martial Arts"],
  "art-culture": ["Cinema", "Theatre", "Literature", "Festivals", "Visual Art"],
  health: ["Public Health", "Hospitals", "Disease Control", "Mental Health"],
  food: ["Street Food", "Newari Cuisine", "Reviews", "Cafes"],
  travel: ["Himalayas", "Heritage Trails", "Treks", "Hospitality"],
  "climate-environment": ["Glaciers", "Biodiversity", "Air Quality", "Disasters"],
  "science-technology": ["AI & Policy", "Telecom", "Startups", "Research"],
  world: ["South Asia", "Middle East", "US & Americas", "Europe"],
  features: ["Longform", "Culture", "Society"],
  columns: ["Analysis", "Perspective"],
  editorial: ["Daily Editorial"],
  interviews: ["Q&A", "Profiles"],
  weather: ["Forecast", "Monsoon", "Air Quality"],
  "nepali-diaspora": ["North America", "Europe", "Middle East", "Australia"],
  investigations: ["Special Reports", "Accountability"],
};
