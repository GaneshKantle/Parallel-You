export type SnapshotItem = {
  title: string;
  body?: string;
  citation: string;
  imageSrc?: string;
  imageAlt?: string;
};

export type AgeSnapshot = {
  year: number;
  atmosphere?: string;
  lead?: SnapshotItem;
  technology?: SnapshotItem[];
  internet?: SnapshotItem[];
  music?: SnapshotItem[];
  movies?: SnapshotItem[];
  games?: SnapshotItem[];
  culture?: SnapshotItem[];
  world?: SnapshotItem[];
};

function item(title: string, citation: string, body?: string): SnapshotItem {
  return body ? { title, body, citation } : { title, citation };
}

/**
 * Year-keyed time capsules. Curated public history only.
 * Missing years return an empty snapshot — never invented filler.
 */
export const AGE_SNAPSHOTS: AgeSnapshot[] = [
  {
    year: 1989,
    atmosphere: "A wall came down, and a decade ended in public.",
    world: [item("The Berlin Wall", "Fall of the Berlin Wall, 9 November 1989.")],
    culture: [item("A handheld game decade", "Nintendo Game Boy launch, 1989.")],
  },
  {
    year: 1991,
    atmosphere: "The map of Europe was being redrawn.",
    world: [item("The Soviet Union dissolved", "Dissolution of the Soviet Union, December 1991.")],
    internet: [item("The public web", "CERN World Wide Web project becoming public, 1991.")],
  },
  {
    year: 1994,
    atmosphere: "A browser made the network feel like a place.",
    internet: [item("Netscape", "Netscape Navigator era, 1994.")],
    culture: [item("A disc in every tray", "Consumer CD-ROM and home multimedia, mid-1990s.")],
  },
  {
    year: 1996,
    atmosphere: "The home computer was becoming furniture.",
    technology: [
      item("Windows 95", "Windows 95 era still defined home PCs in 1996.", "A Start menu and a mouse were how many people first met the internet."),
    ],
    internet: [
      item("The early web", "Public web adoption mid-1990s.", "Pages were slow, search was young, and email felt like a secret."),
    ],
    movies: [item("Independence Day", "Independence Day theatrical release, 1996.")],
    world: [item("The web was still new", "Public internet expansion, mid-1990s.")],
  },
  {
    year: 1998,
    atmosphere: "Search was about to become a verb.",
    internet: [item("Google is founded", "Google incorporation, 1998.")],
    movies: [item("Saving Private Ryan", "Saving Private Ryan theatrical release, 1998.")],
    technology: [item("The dial-up hour", "Consumer dial-up internet, late 1990s.", "A busy phone line meant the household was online.")],
  },
  {
    year: 1999,
    atmosphere: "The century was ending on a question mark.",
    movies: [item("The Matrix", "The Matrix theatrical release, 1999.")],
    music: [item("…Baby One More Time", "Britney Spears debut album, 1999.", "Released around this year — not ranked here.")],
    culture: [item("Y2K", "Year 2000 computer-date concern, 1999.", "A calendar bug became a public countdown.")],
  },
  {
    year: 2000,
    atmosphere: "The clocks rolled over.",
    culture: [item("Y2K midnight", "Year 2000 calendar rollover.")],
    movies: [item("Gladiator", "Gladiator theatrical release, 2000.")],
  },
  {
    year: 2001,
    atmosphere: "The pocket still held a Discman more often than a slab of glass.",
    technology: [item("The iPod", "Apple iPod introduction, 2001.")],
    internet: [item("Wikipedia", "Wikipedia launch, 15 January 2001.")],
    movies: [item("The Fellowship of the Ring", "The Lord of the Rings: The Fellowship of the Ring, 2001.")],
    world: [item("September 11", "11 September 2001.")],
  },
  {
    year: 2004,
    atmosphere: "Profiles were starting to replace homepages.",
    internet: [item("Facebook", "Facebook launch, 2004.")],
    world: [item("Indian Ocean tsunami", "Indian Ocean earthquake and tsunami, 26 December 2004.")],
  },
  {
    year: 2005,
    atmosphere: "Video no longer needed a channel.",
    internet: [item("YouTube", "YouTube founding, 2005.")],
    movies: [item("Batman Begins", "Batman Begins theatrical release, 2005.")],
    music: [item("Fix You", "Coldplay, Fix You — released 2005 (X&Y).")],
    world: [item("Hurricane Katrina", "Hurricane Katrina, August 2005.")],
  },
  {
    year: 2006,
    atmosphere: "A thought could be 140 characters.",
    internet: [item("Twitter", "Twitter launch, 2006.")],
    games: [item("Wii", "Nintendo Wii launch, 2006.", "Motion controls brought living-room play back into the room.")],
  },
  {
    year: 2007,
    atmosphere: "A phone stopped being only a phone.",
    technology: [item("The iPhone", "iPhone introduction, 9 January 2007.")],
  },
  {
    year: 2008,
    atmosphere: "Kitchen-table words: recession, election, reboot.",
    world: [
      item("A financial crisis", "Global financial crisis, 2008."),
      item("Barack Obama elected", "U.S. presidential election, November 2008."),
    ],
    movies: [item("The Dark Knight", "The Dark Knight theatrical release, 2008.")],
  },
  {
    year: 2009,
    movies: [item("Avatar", "Avatar theatrical release, 2009.")],
    games: [item("Minecraft", "Minecraft public alpha, 2009.", "A sandbox that would outlast the decade.")],
  },
  {
    year: 2010,
    atmosphere: "Life began to arrive in squares.",
    internet: [item("Instagram", "Instagram launch, 2010.")],
    movies: [item("Inception", "Inception theatrical release, 2010.")],
    technology: [item("The smartphone as default", "Smartphone adoption accelerating by 2010.", "A pocket computer was no longer a novelty in many cities.")],
    world: [item("The Arab Spring begins", "Arab Spring uprisings, beginning 2010.")],
  },
  {
    year: 2011,
    world: [item("Fukushima", "Tōhoku earthquake and Fukushima Daiichi accident, March 2011.")],
    games: [item("The year of the tablet game", "Tablet gaming growth after iPad (2010) into 2011.")],
  },
  {
    year: 2012,
    atmosphere: "Another planet sent back a song.",
    world: [item("A Higgs-like particle", "ATLAS and CMS announcements, 4 July 2012.")],
    culture: [item("Curiosity on Mars", "Mars Science Laboratory landing, 6 August 2012.")],
    music: [item("Call Me Maybe", "Carly Rae Jepsen, Call Me Maybe — released 2011–2012 chart run.", "From this period — not ranked here.")],
  },
  {
    year: 2013,
    world: [item("Snowden disclosures", "Edward Snowden disclosures, 2013.")],
    internet: [item("The feed as public square", "Social feeds as primary news surface by early 2010s.")],
  },
  {
    year: 2014,
    culture: [item("Ice Bucket Challenge", "ALS Ice Bucket Challenge, 2014.")],
    games: [item("The year of shared spectacle", "Twitch and Let’s Play culture mainstream by mid-2010s.")],
  },
  {
    year: 2015,
    atmosphere: "The internet looked like a vertical scroll.",
    lead: {
      title: "The internet looked like this.",
      body: "Feeds, stories, and a phone held a little closer to the face.",
      citation: "Smartphone social media as a primary surface by mid-2010s.",
      imageSrc: "/age/era-2010s.svg",
      imageAlt: "Abstract time-capsule plate of a mid-2010s phone screen era",
    },
    world: [item("The Paris Agreement", "Paris Agreement, December 2015.")],
    movies: [item("Mad Max: Fury Road", "Mad Max: Fury Road theatrical release, 2015.")],
    technology: [item("The always-on pocket", "Smartphone as primary camera and map by 2015.")],
    internet: [item("Stories and streams", "Live video and ephemeral posts spreading on major platforms, 2015.")],
  },
  {
    year: 2016,
    games: [item("Pokémon Go", "Pokémon Go release, July 2016.")],
    world: [item("Brexit vote", "UK EU membership referendum, 23 June 2016.")],
  },
  {
    year: 2017,
    culture: [item("#MeToo", "#MeToo spread, 2017.")],
    movies: [item("Get Out", "Get Out theatrical release, 2017.")],
  },
  {
    year: 2018,
    world: [item("March for Our Lives", "March for Our Lives, 24 March 2018.")],
    games: [item("Fortnite", "Fortnite Battle Royale cultural peak, 2018.", "A free game became a meeting place.")],
  },
  {
    year: 2019,
    culture: [item("A final Game of Thrones", "Game of Thrones series finale, 2019.")],
    movies: [item("Parasite", "Parasite theatrical release, 2019.")],
  },
  {
    year: 2020,
    atmosphere: "The world moved onto screens.",
    world: [
      item("A pandemic year", "WHO pandemic characterization, 11 March 2020."),
      item("George Floyd", "Murder of George Floyd, 25 May 2020."),
    ],
    internet: [item("The video call as a room", "Mass remote work and school on video platforms, 2020.")],
  },
  {
    year: 2021,
    culture: [item("James Webb Space Telescope", "JWST launch, 25 December 2021.")],
    internet: [item("Creator platforms as jobs", "Short-form video as a primary entertainment surface by 2021.")],
  },
  {
    year: 2022,
    world: [item("War in Ukraine", "Full-scale invasion of Ukraine, 24 February 2022.")],
    technology: [item("ChatGPT", "ChatGPT public release, November 2022.")],
  },
  {
    year: 2023,
    movies: [item("Barbenheimer", "Barbie and Oppenheimer theatrical releases, July 2023.")],
    culture: [item("The cinema as costume", "Barbenheimer as a shared theatrical event, 2023.")],
  },
  {
    year: 2024,
    world: [item("A year of elections", "Widely reported super election year, 2024.")],
    technology: [item("Everyday generative tools", "Consumer generative-AI tools in common software, 2024.")],
  },
];
