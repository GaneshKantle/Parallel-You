export type TimelineCategory =
  | "WORLD"
  | "TECHNOLOGY"
  | "SCIENCE"
  | "SPACE"
  | "INTERNET"
  | "MUSIC"
  | "MOVIES"
  | "GAMES"
  | "CULTURE";

export type TimelineEvent = {
  id: string;
  year: number;
  date?: string;
  title: string;
  description: string;
  category: TimelineCategory;
  source: string;
  importance: "high" | "medium";
  imageSrc?: string;
};

function ev(
  id: string,
  year: number,
  title: string,
  description: string,
  category: TimelineCategory,
  source: string,
  importance: "high" | "medium" = "high",
  date?: string,
): TimelineEvent {
  return { id, year, date, title, description, category, source, importance };
}

/**
 * Curated public-history catalog for lifetime timelines.
 * Documented events only. Replace or extend without touching JSX.
 */
export const TIMELINE_EVENTS: TimelineEvent[] = [
  ev("1989-berlin-wall", 1989, "The Wall opens", "East Berliners crossed freely. Europe’s map of belonging began to change.", "WORLD", "Fall of the Berlin Wall, 9 November 1989.", "high", "9 November 1989"),
  ev("1990-www", 1990, "The World Wide Web", "Tim Berners-Lee proposed linked documents. The internet gained a public face.", "INTERNET", "World Wide Web proposal, CERN, 1990."),
  ev("1991-ussr", 1991, "The Soviet Union ends", "A superpower dissolved. Maps and daily life across Eurasia were rewritten.", "WORLD", "Dissolution of the USSR, December 1991.", "high", "December 1991"),
  ev("1994-south-africa", 1994, "South Africa votes", "Apartheid’s legal order ended at the ballot box. Nelson Mandela became president.", "WORLD", "South African general election, 1994."),
  ev("1995-windows-95", 1995, "Windows 95", "A consumer operating system made the personal computer feel like furniture.", "TECHNOLOGY", "Windows 95 release, August 1995."),
  ev("1997-titanic", 1997, "Titanic", "A shipwreck romance became a worldwide cinema event.", "MOVIES", "Titanic theatrical release, 1997."),
  ev("1998-google", 1998, "Google is founded", "A search engine from a garage became a default way of asking questions.", "INTERNET", "Google incorporation, 1998."),
  ev("1999-matrix", 1999, "The Matrix", "A film about simulated reality entered the language of the coming century.", "MOVIES", "The Matrix theatrical release, 1999."),
  ev("2001-september-11", 2001, "September 11", "Attacks in the United States reshaped security, travel, and a generation’s sense of safety.", "WORLD", "11 September 2001.", "high", "11 September 2001"),
  ev("2001-ipod", 2001, "The iPod", "A thousand songs in a pocket changed how recorded music was carried.", "TECHNOLOGY", "Apple iPod introduction, 2001."),
  ev("2001-wikipedia", 2001, "Wikipedia", "A free encyclopedia anyone could edit became a first stop for facts.", "INTERNET", "Wikipedia launch, 15 January 2001.", "medium", "15 January 2001"),
  ev("2003-iraq", 2003, "War in Iraq", "A U.S.-led invasion began a long conflict whose images filled 24-hour news.", "WORLD", "Invasion of Iraq, March 2003.", "high", "March 2003"),
  ev("2004-facebook", 2004, "Facebook", "A campus directory became a new public square, then an infrastructure of attention.", "INTERNET", "Facebook launch, 2004."),
  ev("2004-tsunami", 2004, "Indian Ocean tsunami", "An earthquake and tsunami killed hundreds of thousands and made a distant disaster feel simultaneous.", "WORLD", "Indian Ocean earthquake and tsunami, 26 December 2004.", "high", "26 December 2004"),
  ev("2005-youtube", 2005, "YouTube", "Uploading video became ordinary. The living room no longer decided what could be seen.", "INTERNET", "YouTube founding, 2005."),
  ev("2005-katrina", 2005, "Hurricane Katrina", "A storm and a failed response made inequality and infrastructure a televised crisis.", "WORLD", "Hurricane Katrina, August 2005.", "high", "August 2005"),
  ev("2006-twitter", 2006, "Twitter", "Short public messages turned news, jokes, and outrage into a continuous feed.", "INTERNET", "Twitter launch, 2006.", "medium"),
  ev("2007-iphone", 2007, "The iPhone", "A phone, a browser, and a music player in one slab. The pocket computer arrived.", "TECHNOLOGY", "iPhone introduction, 9 January 2007.", "high", "9 January 2007"),
  ev("2008-crisis", 2008, "A financial crisis", "Banks failed, housing collapsed, and recession returned to kitchen tables.", "WORLD", "Global financial crisis, 2008."),
  ev("2008-obama", 2008, "Barack Obama elected", "The United States chose its first Black president. The night was watched as history in real time.", "WORLD", "U.S. presidential election, November 2008.", "high", "November 2008"),
  ev("2009-avatar", 2009, "Avatar", "A 3D spectacle became a cinema event and a bet on the blockbuster as pilgrimage.", "MOVIES", "Avatar theatrical release, 2009.", "medium"),
  ev("2010-instagram", 2010, "Instagram", "Square photographs and filters made daily life a publishable object.", "INTERNET", "Instagram launch, 2010."),
  ev("2010-arab-spring", 2010, "The Arab Spring begins", "Protests spread across several countries. Social media was credited, blamed, and studied.", "WORLD", "Arab Spring uprisings, beginning 2010."),
  ev("2011-fukushima", 2011, "Fukushima", "An earthquake, a tsunami, and a nuclear accident tested trust in reactors.", "WORLD", "Tōhoku earthquake and Fukushima Daiichi accident, March 2011.", "high", "March 2011"),
  ev("2012-higgs", 2012, "A Higgs-like particle", "CERN announced a particle consistent with the Higgs boson.", "SCIENCE", "ATLAS and CMS announcements, 4 July 2012.", "high", "4 July 2012"),
  ev("2012-curiosity", 2012, "Curiosity on Mars", "A rover landed on another world. Deep space felt briefly close.", "SPACE", "Mars Science Laboratory landing, 6 August 2012.", "medium", "6 August 2012"),
  ev("2013-snowden", 2013, "Snowden disclosures", "Classified documents made mass digital surveillance a public argument.", "WORLD", "Edward Snowden disclosures, 2013."),
  ev("2014-ice-bucket", 2014, "Ice Bucket Challenge", "A charity meme moved through phones, mixing spectacle with a real disease.", "CULTURE", "ALS Ice Bucket Challenge, 2014.", "medium"),
  ev("2015-paris", 2015, "The Paris Agreement", "Nearly every country signed a climate accord. The atmosphere became a diplomatic object.", "WORLD", "Paris Agreement, December 2015.", "high", "December 2015"),
  ev("2016-pokemon-go", 2016, "Pokémon Go", "Augmented reality sent people into parks hunting creatures that were not there.", "GAMES", "Pokémon Go release, July 2016.", "medium", "July 2016"),
  ev("2016-brexit", 2016, "Brexit vote", "The United Kingdom voted to leave the European Union.", "WORLD", "UK EU membership referendum, 23 June 2016.", "high", "23 June 2016"),
  ev("2017-metoo", 2017, "#MeToo", "A hashtag became a reckoning about power, work, and whose stories were believed.", "CULTURE", "#MeToo spread, 2017."),
  ev("2018-march", 2018, "March for Our Lives", "Students turned a shooting in Parkland into a national demonstration.", "WORLD", "March for Our Lives, 24 March 2018.", "medium", "24 March 2018"),
  ev("2019-got", 2019, "A final Game of Thrones", "A global television event ended. Shared appointment viewing still existed, briefly.", "CULTURE", "Game of Thrones series finale, 2019.", "medium"),
  ev("2020-covid", 2020, "A pandemic year", "COVID-19 stopped cities, filled hospitals, and moved work and school onto screens.", "WORLD", "WHO pandemic characterization, 11 March 2020.", "high", "11 March 2020"),
  ev("2020-floyd", 2020, "George Floyd", "A murder in Minneapolis set off a worldwide argument about race and policing.", "WORLD", "Murder of George Floyd, 25 May 2020.", "high", "25 May 2020"),
  ev("2021-jwst", 2021, "James Webb Space Telescope", "A gold mirror folded into a rocket. Deep time was about to look sharper.", "SPACE", "JWST launch, 25 December 2021.", "medium", "25 December 2021"),
  ev("2022-ukraine", 2022, "War in Ukraine", "Russia’s full-scale invasion returned industrial war to Europe.", "WORLD", "Full-scale invasion of Ukraine, 24 February 2022.", "high", "24 February 2022"),
  ev("2022-chatgpt", 2022, "ChatGPT", "A chatbot made large language models a consumer object almost overnight.", "TECHNOLOGY", "ChatGPT public release, November 2022.", "high", "November 2022"),
  ev("2023-barbenheimer", 2023, "Barbenheimer", "Two films on the same weekend turned cinema-going into a costume and a conversation.", "MOVIES", "Barbie and Oppenheimer theatrical releases, July 2023.", "medium", "July 2023"),
  ev("2024-elections", 2024, "A year of elections", "More people voted in national elections than in any previous year on record.", "WORLD", "Widely reported super election year, 2024."),
];
