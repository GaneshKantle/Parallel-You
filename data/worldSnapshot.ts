import { sourced, type Sourced } from "@/lib/sourced";

export type EventItem = {
  year: number;
  dateLabel: string;
  title: string;
  body: string;
  citation: string;
  source: Sourced<true>;
};

export type MusicItem = {
  year: number;
  song: string;
  artist: string;
  album: string | null;
  citation: string;
  source: Sourced<true>;
};

export type MovieItem = {
  year: number;
  title: string;
  director: string | null;
  genre: string | null;
  citation: string;
  source: Sourced<true>;
};

export type TechItem = {
  year: number;
  title: string;
  body: string;
  citation: string;
  source: Sourced<true>;
};

export type CultureItem = {
  year: number;
  title: string;
  body: string;
  citation: string;
  source: Sourced<true>;
};

export type YearSnapshotRecord = {
  year: number;
  world: EventItem[];
  news: EventItem[];
  music: MusicItem[];
  movies: MovieItem[];
  technology: TechItem[];
  culture: CultureItem[];
};

function event(
  year: number,
  dateLabel: string,
  title: string,
  body: string,
  citation: string,
): EventItem {
  return {
    year,
    dateLabel,
    title,
    body,
    citation,
    source: sourced(true, "historical", citation),
  };
}

function music(
  year: number,
  song: string,
  artist: string,
  album: string | null,
  citation: string,
): MusicItem {
  return {
    year,
    song,
    artist,
    album,
    citation,
    source: sourced(true, "historical", citation),
  };
}

function movie(
  year: number,
  title: string,
  director: string | null,
  genre: string | null,
  citation: string,
): MovieItem {
  return {
    year,
    title,
    director,
    genre,
    citation,
    source: sourced(true, "historical", citation),
  };
}

function tech(
  year: number,
  title: string,
  body: string,
  citation: string,
): TechItem {
  return {
    year,
    title,
    body,
    citation,
    source: sourced(true, "historical", citation),
  };
}

function culture(
  year: number,
  title: string,
  body: string,
  citation: string,
): CultureItem {
  return {
    year,
    title,
    body,
    citation,
    source: sourced(true, "historical", citation),
  };
}

/**
 * Curated year-keyed historical snapshots.
 * Only documented public history. Empty years mean no curated row — not that nothing happened.
 */
export const WORLD_SNAPSHOT_BY_YEAR: YearSnapshotRecord[] = [
  {
    year: 1989,
    world: [
      event(
        1989,
        "9 November 1989",
        "The Wall opens",
        "East Berliners crossed freely. The Cold War’s most famous border began to dissolve.",
        "Fall of the Berlin Wall, 9 November 1989.",
      ),
    ],
    news: [],
    music: [],
    movies: [],
    technology: [],
    culture: [],
  },
  {
    year: 1990,
    world: [],
    news: [],
    music: [],
    movies: [],
    technology: [
      tech(
        1990,
        "The World Wide Web",
        "Tim Berners-Lee proposed a web of linked documents. The internet gained a public face.",
        "World Wide Web proposal, CERN, 1990.",
      ),
    ],
    culture: [],
  },
  {
    year: 1991,
    world: [
      event(
        1991,
        "December 1991",
        "The Soviet Union ends",
        "A superpower dissolved. Maps, alliances, and daily life across Eurasia were rewritten.",
        "Dissolution of the USSR, December 1991.",
      ),
    ],
    news: [],
    music: [],
    movies: [],
    technology: [],
    culture: [],
  },
  {
    year: 1994,
    world: [
      event(
        1994,
        "1994",
        "A first democratic election in South Africa",
        "Apartheid’s legal order ended at the ballot box. Nelson Mandela became president.",
        "South African general election, 1994.",
      ),
    ],
    news: [],
    music: [],
    movies: [
      movie(1994, "The Lion King", "Roger Allers, Rob Minkoff", "Animation", "The Lion King theatrical release, 1994."),
      movie(1994, "Forrest Gump", "Robert Zemeckis", "Drama", "Forrest Gump theatrical release, 1994."),
    ],
    technology: [],
    culture: [],
  },
  {
    year: 1995,
    world: [],
    news: [],
    music: [],
    movies: [
      movie(1995, "Toy Story", "John Lasseter", "Animation", "Toy Story theatrical release, 1995."),
    ],
    technology: [
      tech(
        1995,
        "Windows 95",
        "A consumer operating system made the personal computer feel like furniture in the house.",
        "Windows 95 release, August 1995.",
      ),
    ],
    culture: [],
  },
  {
    year: 1997,
    world: [],
    news: [],
    music: [
      music(1997, "Candle in the Wind 1997", "Elton John", null, "Elton John, Candle in the Wind 1997 release."),
    ],
    movies: [
      movie(1997, "Titanic", "James Cameron", "Romance / Drama", "Titanic theatrical release, 1997."),
    ],
    technology: [],
    culture: [],
  },
  {
    year: 1998,
    world: [],
    news: [],
    music: [],
    movies: [
      movie(1998, "Saving Private Ryan", "Steven Spielberg", "War / Drama", "Saving Private Ryan theatrical release, 1998."),
    ],
    technology: [
      tech(
        1998,
        "Google is founded",
        "A search engine from a garage would become the default way of asking the world’s questions.",
        "Google incorporation, 1998.",
      ),
    ],
    culture: [],
  },
  {
    year: 1999,
    world: [],
    news: [],
    music: [
      music(1999, "…Baby One More Time", "Britney Spears", "…Baby One More Time", "Britney Spears debut album release, 1999."),
    ],
    movies: [
      movie(1999, "The Matrix", "The Wachowskis", "Science fiction", "The Matrix theatrical release, 1999."),
    ],
    technology: [],
    culture: [],
  },
  {
    year: 2001,
    world: [],
    news: [
      event(
        2001,
        "11 September 2001",
        "September 11",
        "Attacks in the United States reshaped security, travel, and a generation’s sense of safety.",
        "11 September 2001.",
      ),
    ],
    music: [],
    movies: [
      movie(2001, "The Lord of the Rings: The Fellowship of the Ring", "Peter Jackson", "Fantasy", "Fellowship of the Ring theatrical release, 2001."),
    ],
    technology: [
      tech(
        2001,
        "The iPod",
        "A thousand songs in a pocket changed how recorded music was carried.",
        "Apple iPod introduction, 2001.",
      ),
    ],
    culture: [
      culture(
        2001,
        "Wikipedia",
        "A free encyclopedia that anyone could edit became a first stop for facts — and arguments about them.",
        "Wikipedia launch, 15 January 2001.",
      ),
    ],
  },
  {
    year: 2003,
    world: [],
    news: [
      event(
        2003,
        "March 2003",
        "War in Iraq",
        "A U.S.-led invasion began a long conflict whose images filled the new 24-hour news cycle.",
        "Invasion of Iraq, March 2003.",
      ),
    ],
    music: [],
    movies: [
      movie(2003, "Finding Nemo", "Andrew Stanton", "Animation", "Finding Nemo theatrical release, 2003."),
    ],
    technology: [],
    culture: [],
  },
  {
    year: 2004,
    world: [],
    news: [
      event(
        2004,
        "26 December 2004",
        "The Indian Ocean tsunami",
        "An earthquake and tsunami killed hundreds of thousands and made a distant disaster feel simultaneous.",
        "Indian Ocean earthquake and tsunami, 26 December 2004.",
      ),
    ],
    music: [],
    movies: [],
    technology: [
      tech(
        2004,
        "Facebook",
        "A campus directory became a new public square, then a global infrastructure of attention.",
        "Facebook launch, 2004.",
      ),
    ],
    culture: [],
  },
  {
    year: 2005,
    world: [],
    news: [
      event(
        2005,
        "August 2005",
        "Hurricane Katrina",
        "A storm and a failed response made inequality and infrastructure a televised American crisis.",
        "Hurricane Katrina, August 2005.",
      ),
    ],
    music: [
      music(
        2005,
        "Hollaback Girl",
        "Gwen Stefani",
        "Love. Angel. Music. Baby.",
        "Gwen Stefani, Hollaback Girl — released 2005 (Love. Angel. Music. Baby.).",
      ),
      music(
        2005,
        "Fix You",
        "Coldplay",
        "X&Y",
        "Coldplay, Fix You — released 2005 (X&Y).",
      ),
    ],
    movies: [
      movie(2005, "Brokeback Mountain", "Ang Lee", "Drama", "Brokeback Mountain theatrical release, 2005."),
      movie(2005, "Batman Begins", "Christopher Nolan", "Action", "Batman Begins theatrical release, 2005."),
    ],
    technology: [
      tech(
        2005,
        "YouTube",
        "Uploading video became ordinary. The living room no longer decided what could be seen.",
        "YouTube founding, 2005.",
      ),
    ],
    culture: [],
  },
  {
    year: 2006,
    world: [],
    news: [],
    music: [],
    movies: [],
    technology: [],
    culture: [
      culture(
        2006,
        "Twitter",
        "Short public messages turned news, jokes, and outrage into a continuous feed.",
        "Twitter launch, 2006.",
      ),
    ],
  },
  {
    year: 2007,
    world: [],
    news: [],
    music: [],
    movies: [],
    technology: [
      tech(
        2007,
        "The iPhone",
        "A phone, a browser, and a music player in one slab. The pocket computer arrived.",
        "iPhone introduction, 9 January 2007.",
      ),
    ],
    culture: [],
  },
  {
    year: 2008,
    world: [
      event(
        2008,
        "2008",
        "A financial crisis",
        "Banks failed, housing collapsed, and the word ‘recession’ returned to kitchen tables.",
        "Global financial crisis, 2008.",
      ),
    ],
    news: [
      event(
        2008,
        "November 2008",
        "Barack Obama elected",
        "The United States chose its first Black president. The night was watched as history in real time.",
        "U.S. presidential election, November 2008.",
      ),
    ],
    music: [],
    movies: [
      movie(2008, "The Dark Knight", "Christopher Nolan", "Action", "The Dark Knight theatrical release, 2008."),
    ],
    technology: [],
    culture: [],
  },
  {
    year: 2009,
    world: [],
    news: [],
    music: [],
    movies: [
      movie(2009, "Avatar", "James Cameron", "Science fiction", "Avatar theatrical release, 2009."),
    ],
    technology: [],
    culture: [],
  },
  {
    year: 2010,
    world: [
      event(
        2010,
        "2010",
        "The Arab Spring begins",
        "Protests spread across several countries. Social media was credited, blamed, and studied.",
        "Arab Spring uprisings, beginning 2010.",
      ),
    ],
    news: [],
    music: [],
    movies: [
      movie(2010, "Inception", "Christopher Nolan", "Science fiction", "Inception theatrical release, 2010."),
    ],
    technology: [
      tech(
        2010,
        "Instagram",
        "Square photographs and filters made daily life a publishable object.",
        "Instagram launch, 2010.",
      ),
    ],
    culture: [],
  },
  {
    year: 2011,
    world: [],
    news: [
      event(
        2011,
        "March 2011",
        "Fukushima",
        "An earthquake, a tsunami, and a nuclear accident tested Japan and the world’s trust in reactors.",
        "Tōhoku earthquake and Fukushima Daiichi accident, March 2011.",
      ),
    ],
    music: [],
    movies: [],
    technology: [],
    culture: [],
  },
  {
    year: 2012,
    world: [
      event(
        2012,
        "4 July 2012",
        "A Higgs-like particle",
        "CERN announced a particle consistent with the Higgs boson — a missing piece of the Standard Model.",
        "ATLAS and CMS announcements, 4 July 2012.",
      ),
    ],
    news: [],
    music: [],
    movies: [],
    technology: [],
    culture: [
      culture(
        2012,
        "Curiosity on Mars",
        "A rover landed singing itself a little song. Another planet felt briefly close.",
        "Mars Science Laboratory landing, 6 August 2012.",
      ),
    ],
  },
  {
    year: 2013,
    world: [],
    news: [
      event(
        2013,
        "2013",
        "Snowden disclosures",
        "Classified documents made mass digital surveillance a public argument.",
        "Edward Snowden disclosures, 2013.",
      ),
    ],
    music: [],
    movies: [],
    technology: [],
    culture: [],
  },
  {
    year: 2014,
    world: [],
    news: [],
    music: [],
    movies: [],
    technology: [],
    culture: [
      culture(
        2014,
        "Ice Bucket Challenge",
        "A charity meme moved through phones and living rooms, mixing spectacle with a real disease.",
        "ALS Ice Bucket Challenge, 2014.",
      ),
    ],
  },
  {
    year: 2015,
    world: [
      event(
        2015,
        "December 2015",
        "The Paris Agreement",
        "Nearly every country signed a climate accord. The atmosphere became a diplomatic object.",
        "Paris Agreement, December 2015.",
      ),
    ],
    news: [],
    music: [],
    movies: [
      movie(2015, "Mad Max: Fury Road", "George Miller", "Action", "Mad Max: Fury Road theatrical release, 2015."),
    ],
    technology: [],
    culture: [],
  },
];
