import { sourced, type Sourced } from "@/lib/sourced";

export type WorldCategory =
  | "WORLD"
  | "MUSIC"
  | "MOVIES"
  | "TELEVISION"
  | "TECHNOLOGY"
  | "CULTURE"
  | "NEWS";

export type WorldEntry = {
  year: number;
  category: WorldCategory;
  title: string;
  body: string;
  citation: string;
  source: Sourced<true>;
};

/**
 * Curated, year-keyed public-history notes.
 * Only include events that are widely documented. Empty categories are omitted.
 * Citations point to the commonly known public record, not a live API.
 */
const ENTRIES: WorldEntry[] = [
  {
    year: 1961,
    category: "WORLD",
    title: "Yuri Gagarin in orbit",
    body: "The first human spaceflight made Earth a place that could be left, briefly, and seen whole.",
    citation: "Vostok 1, 12 April 1961.",
    source: sourced(true, "historical"),
  },
  {
    year: 1963,
    category: "NEWS",
    title: "A speech in Washington",
    body: "The March on Washington placed civil rights at the center of the American public square.",
    citation: "March on Washington for Jobs and Freedom, 28 August 1963.",
    source: sourced(true, "historical"),
  },
  {
    year: 1969,
    category: "WORLD",
    title: "Footprints on the Moon",
    body: "Apollo 11 put human beings on another world. Television made it a shared night.",
    citation: "Apollo 11 lunar landing, 20 July 1969.",
    source: sourced(true, "historical"),
  },
  {
    year: 1969,
    category: "CULTURE",
    title: "Woodstock",
    body: "A farm in New York became a shorthand for a generation’s music and gathering.",
    citation: "Woodstock Music & Art Fair, August 1969.",
    source: sourced(true, "historical"),
  },
  {
    year: 1971,
    category: "TECHNOLOGY",
    title: "Email on the ARPANET",
    body: "Ray Tomlinson sent messages between machines. The @ sign became an address.",
    citation: "ARPANET electronic mail, 1971.",
    source: sourced(true, "historical"),
  },
  {
    year: 1977,
    category: "MOVIES",
    title: "A new space opera",
    body: "Star Wars opened and remade what a popular film could look and sound like.",
    citation: "Star Wars theatrical release, 1977.",
    source: sourced(true, "historical"),
  },
  {
    year: 1980,
    category: "MUSIC",
    title: "John Lennon killed",
    body: "The murder of John Lennon in New York closed a chapter of popular music in public grief.",
    citation: "8 December 1980, New York City.",
    source: sourced(true, "historical"),
  },
  {
    year: 1981,
    category: "MUSIC",
    title: "MTV goes on air",
    body: "Music videos became a mass visual language, not only a radio one.",
    citation: "MTV launch, 1 August 1981.",
    source: sourced(true, "historical"),
  },
  {
    year: 1983,
    category: "TELEVISION",
    title: "The day after",
    body: "A television film about nuclear war reached an enormous audience at the height of the Cold War.",
    citation: "The Day After (ABC), 1983.",
    source: sourced(true, "historical"),
  },
  {
    year: 1985,
    category: "MUSIC",
    title: "Live Aid",
    body: "A transatlantic concert made famine relief a global broadcast event.",
    citation: "Live Aid, 13 July 1985.",
    source: sourced(true, "historical"),
  },
  {
    year: 1986,
    category: "NEWS",
    title: "Chernobyl",
    body: "A reactor accident in Ukraine spread radioactive contamination and a new kind of public fear.",
    citation: "Chernobyl disaster, 26 April 1986.",
    source: sourced(true, "historical"),
  },
  {
    year: 1989,
    category: "WORLD",
    title: "The Wall opens",
    body: "East Berliners crossed freely. The Cold War’s most famous border began to dissolve.",
    citation: "Fall of the Berlin Wall, 9 November 1989.",
    source: sourced(true, "historical"),
  },
  {
    year: 1990,
    category: "TECHNOLOGY",
    title: "The World Wide Web",
    body: "Tim Berners-Lee proposed a web of linked documents. The internet gained a public face.",
    citation: "World Wide Web proposal, CERN, 1990.",
    source: sourced(true, "historical"),
  },
  {
    year: 1991,
    category: "WORLD",
    title: "The Soviet Union ends",
    body: "A superpower dissolved. Maps, alliances, and daily life across Eurasia were rewritten.",
    citation: "Dissolution of the USSR, December 1991.",
    source: sourced(true, "historical"),
  },
  {
    year: 1994,
    category: "WORLD",
    title: "A first democratic election in South Africa",
    body: "Apartheid’s legal order ended at the ballot box. Nelson Mandela became president.",
    citation: "South African general election, 1994.",
    source: sourced(true, "historical"),
  },
  {
    year: 1995,
    category: "TECHNOLOGY",
    title: "Windows 95",
    body: "A consumer operating system made the personal computer feel like furniture in the house.",
    citation: "Windows 95 release, August 1995.",
    source: sourced(true, "historical"),
  },
  {
    year: 1997,
    category: "MOVIES",
    title: "Titanic",
    body: "A shipwreck romance became a worldwide box-office event and a shared teenage memory.",
    citation: "Titanic theatrical release, 1997.",
    source: sourced(true, "historical"),
  },
  {
    year: 1998,
    category: "TECHNOLOGY",
    title: "Google is founded",
    body: "A search engine from a garage would become the default way of asking the world’s questions.",
    citation: "Google incorporation, 1998.",
    source: sourced(true, "historical"),
  },
  {
    year: 1999,
    category: "MOVIES",
    title: "The Matrix",
    body: "A film about simulated reality entered the language of the coming century.",
    citation: "The Matrix theatrical release, 1999.",
    source: sourced(true, "historical"),
  },
  {
    year: 2001,
    category: "NEWS",
    title: "September 11",
    body: "Attacks in the United States reshaped security, travel, and a generation’s sense of safety.",
    citation: "11 September 2001.",
    source: sourced(true, "historical"),
  },
  {
    year: 2001,
    category: "TECHNOLOGY",
    title: "The iPod",
    body: "A thousand songs in a pocket changed how recorded music was carried.",
    citation: "Apple iPod introduction, 2001.",
    source: sourced(true, "historical"),
  },
  {
    year: 2001,
    category: "CULTURE",
    title: "Wikipedia",
    body: "A free encyclopedia that anyone could edit became a first stop for facts — and arguments about them.",
    citation: "Wikipedia launch, 15 January 2001.",
    source: sourced(true, "historical"),
  },
  {
    year: 2003,
    category: "NEWS",
    title: "War in Iraq",
    body: "A U.S.-led invasion began a long conflict whose images filled the new 24-hour news cycle.",
    citation: "Invasion of Iraq, March 2003.",
    source: sourced(true, "historical"),
  },
  {
    year: 2004,
    category: "TECHNOLOGY",
    title: "Facebook",
    body: "A campus directory became a new public square, then a global infrastructure of attention.",
    citation: "Facebook launch, 2004.",
    source: sourced(true, "historical"),
  },
  {
    year: 2004,
    category: "NEWS",
    title: "The Indian Ocean tsunami",
    body: "An earthquake and tsunami killed hundreds of thousands and made a distant disaster feel simultaneous.",
    citation: "Indian Ocean earthquake and tsunami, 26 December 2004.",
    source: sourced(true, "historical"),
  },
  {
    year: 2005,
    category: "TECHNOLOGY",
    title: "YouTube",
    body: "Uploading video became ordinary. The living room no longer decided what could be seen.",
    citation: "YouTube founding, 2005.",
    source: sourced(true, "historical"),
  },
  {
    year: 2005,
    category: "NEWS",
    title: "Hurricane Katrina",
    body: "A storm and a failed response made inequality and infrastructure a televised American crisis.",
    citation: "Hurricane Katrina, August 2005.",
    source: sourced(true, "historical"),
  },
  {
    year: 2006,
    category: "CULTURE",
    title: "Twitter",
    body: "Short public messages turned news, jokes, and outrage into a continuous feed.",
    citation: "Twitter launch, 2006.",
    source: sourced(true, "historical"),
  },
  {
    year: 2007,
    category: "TECHNOLOGY",
    title: "The iPhone",
    body: "A phone, a browser, and a music player in one slab. The pocket computer arrived.",
    citation: "iPhone introduction, 9 January 2007.",
    source: sourced(true, "historical"),
  },
  {
    year: 2008,
    category: "WORLD",
    title: "A financial crisis",
    body: "Banks failed, housing collapsed, and the word ‘recession’ returned to kitchen tables.",
    citation: "Global financial crisis, 2008.",
    source: sourced(true, "historical"),
  },
  {
    year: 2008,
    category: "NEWS",
    title: "Barack Obama elected",
    body: "The United States chose its first Black president. The night was watched as history in real time.",
    citation: "U.S. presidential election, November 2008.",
    source: sourced(true, "historical"),
  },
  {
    year: 2009,
    category: "MOVIES",
    title: "Avatar",
    body: "A 3D spectacle became the highest-grossing film of its era and a bet on the cinema as event.",
    citation: "Avatar theatrical release, 2009.",
    source: sourced(true, "historical"),
  },
  {
    year: 2010,
    category: "TECHNOLOGY",
    title: "Instagram",
    body: "Square photographs and filters made daily life a publishable object.",
    citation: "Instagram launch, 2010.",
    source: sourced(true, "historical"),
  },
  {
    year: 2010,
    category: "WORLD",
    title: "The Arab Spring begins",
    body: "Protests spread across several countries. Social media was credited, blamed, and studied.",
    citation: "Arab Spring uprisings, beginning 2010.",
    source: sourced(true, "historical"),
  },
  {
    year: 2011,
    category: "NEWS",
    title: "Fukushima",
    body: "An earthquake, a tsunami, and a nuclear accident tested Japan and the world’s trust in reactors.",
    citation: "Tōhoku earthquake and Fukushima Daiichi accident, March 2011.",
    source: sourced(true, "historical"),
  },
  {
    year: 2012,
    category: "WORLD",
    title: "A Higgs-like particle",
    body: "CERN announced a particle consistent with the Higgs boson — a missing piece of the Standard Model.",
    citation: "ATLAS and CMS announcements, 4 July 2012.",
    source: sourced(true, "historical"),
  },
  {
    year: 2012,
    category: "CULTURE",
    title: "Curiosity on Mars",
    body: "A rover landed singing itself a little song. Another planet felt briefly close.",
    citation: "Mars Science Laboratory landing, 6 August 2012.",
    source: sourced(true, "historical"),
  },
  {
    year: 2013,
    category: "NEWS",
    title: "Snowden disclosures",
    body: "Classified documents made mass digital surveillance a public argument.",
    citation: "Edward Snowden disclosures, 2013.",
    source: sourced(true, "historical"),
  },
  {
    year: 2014,
    category: "CULTURE",
    title: "Ice Bucket Challenge",
    body: "A charity meme moved through phones and living rooms, mixing spectacle with a real disease.",
    citation: "ALS Ice Bucket Challenge, 2014.",
    source: sourced(true, "historical"),
  },
  {
    year: 2015,
    category: "WORLD",
    title: "The Paris Agreement",
    body: "Nearly every country signed a climate accord. The atmosphere became a diplomatic object.",
    citation: "Paris Agreement, December 2015.",
    source: sourced(true, "historical"),
  },
  {
    year: 2015,
    category: "TELEVISION",
    title: "Streaming as default",
    body: "Binge-watching prestige series had already begun to replace the weekly appointment.",
    citation: "Public shift in television distribution, mid-2010s (Netflix and peers).",
    source: sourced(true, "historical"),
  },
  {
    year: 2016,
    category: "CULTURE",
    title: "Pokémon Go",
    body: "Augmented reality sent people into parks hunting creatures that were not there.",
    citation: "Pokémon Go release, July 2016.",
    source: sourced(true, "historical"),
  },
  {
    year: 2016,
    category: "NEWS",
    title: "Brexit vote",
    body: "The United Kingdom voted to leave the European Union. A map of belonging was put to a count.",
    citation: "UK EU membership referendum, 23 June 2016.",
    source: sourced(true, "historical"),
  },
  {
    year: 2017,
    category: "CULTURE",
    title: "#MeToo",
    body: "A hashtag became a reckoning about power, work, and whose stories were believed.",
    citation: "#MeToo spread, 2017.",
    source: sourced(true, "historical"),
  },
  {
    year: 2018,
    category: "NEWS",
    title: "March for Our Lives",
    body: "Students turned a shooting in Parkland into a national demonstration about guns and youth.",
    citation: "March for Our Lives, 24 March 2018.",
    source: sourced(true, "historical"),
  },
  {
    year: 2019,
    category: "CULTURE",
    title: "A final Game of Thrones",
    body: "A global television event ended. Water-cooler talk still existed, briefly, online.",
    citation: "Game of Thrones series finale, 2019.",
    source: sourced(true, "historical"),
  },
  {
    year: 2020,
    category: "WORLD",
    title: "A pandemic year",
    body: "COVID-19 stopped cities, filled hospitals, and moved work and school onto screens.",
    citation: "WHO pandemic characterization, 11 March 2020.",
    source: sourced(true, "historical"),
  },
  {
    year: 2020,
    category: "NEWS",
    title: "George Floyd",
    body: "A murder in Minneapolis set off a worldwide argument about race, policing, and the street.",
    citation: "Murder of George Floyd, 25 May 2020.",
    source: sourced(true, "historical"),
  },
  {
    year: 2021,
    category: "TECHNOLOGY",
    title: "James Webb Space Telescope",
    body: "A gold mirror folded into a rocket. Deep time was about to look sharper.",
    citation: "JWST launch, 25 December 2021.",
    source: sourced(true, "historical"),
  },
  {
    year: 2022,
    category: "WORLD",
    title: "War in Ukraine",
    body: "Russia’s full-scale invasion returned industrial war to Europe and a refugee crisis to its neighbors.",
    citation: "Full-scale invasion of Ukraine, 24 February 2022.",
    source: sourced(true, "historical"),
  },
  {
    year: 2022,
    category: "TECHNOLOGY",
    title: "ChatGPT",
    body: "A chatbot made large language models a consumer object almost overnight.",
    citation: "ChatGPT public release, November 2022.",
    source: sourced(true, "historical"),
  },
  {
    year: 2023,
    category: "CULTURE",
    title: "Barbenheimer",
    body: "Two films on the same weekend turned cinema-going into a costume and a conversation.",
    citation: "Barbie and Oppenheimer theatrical releases, July 2023.",
    source: sourced(true, "historical"),
  },
  {
    year: 2024,
    category: "WORLD",
    title: "A year of elections",
    body: "More people voted in national elections than in any previous year on record.",
    citation: "Widely reported ‘super election year’, 2024.",
    source: sourced(true, "historical"),
  },
];

const CATEGORY_ORDER: WorldCategory[] = [
  "WORLD",
  "NEWS",
  "TECHNOLOGY",
  "CULTURE",
  "MUSIC",
  "MOVIES",
  "TELEVISION",
];

export function snapshotForYear(year: number): WorldEntry[] {
  const exact = ENTRIES.filter((entry) => entry.year === year);
  if (exact.length > 0) {
    return sortCategories(exact);
  }

  const nearby = ENTRIES.filter(
    (entry) => Math.abs(entry.year - year) <= 1,
  );
  return sortCategories(nearby);
}

function sortCategories(entries: WorldEntry[]): WorldEntry[] {
  return [...entries].sort(
    (a, b) => CATEGORY_ORDER.indexOf(a.category) - CATEGORY_ORDER.indexOf(b.category),
  );
}

export function eventsInRange(fromYear: number, toYear: number): WorldEntry[] {
  return ENTRIES.filter((entry) => entry.year >= fromYear && entry.year <= toYear).sort(
    (a, b) => a.year - b.year,
  );
}
