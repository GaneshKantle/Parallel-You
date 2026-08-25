import type { ExactMomentData } from "@/lib/moment/astronomy";
import type { LifeNumbersData } from "@/lib/moment/life-numbers";
import type { BirthMoment } from "@/lib/moment/resolve-moment";
import type { WorldSnapshot } from "@/lib/worldSnapshot";

export type ShareHighlight = {
  title: string;
  citation: string;
};

export type SharePosterFacts = {
  displayDate: string;
  displayTime: string;
  locationLabel: string;
  moonPhase: string | null;
  daysAlive: number;
  highlight: ShareHighlight | null;
};

export function pickWorldHighlight(
  world: WorldSnapshot,
): ShareHighlight | null {
  const event =
    world.world[0] ??
    world.news[0] ??
    world.technology[0] ??
    world.culture[0] ??
    null;

  if (event) {
    return { title: event.title, citation: event.citation };
  }

  const movie = world.movies[0];
  if (movie) {
    return { title: movie.title, citation: movie.citation };
  }

  const music = world.music[0];
  if (music) {
    return {
      title: `${music.song} — ${music.artist}`,
      citation: music.citation,
    };
  }

  return null;
}

export function buildSharePosterFacts(args: {
  moment: BirthMoment;
  sky: ExactMomentData;
  numbers: LifeNumbersData;
  world: WorldSnapshot;
}): SharePosterFacts {
  return {
    displayDate: args.moment.displayDate,
    displayTime: args.moment.displayTime,
    locationLabel: args.moment.locationLabel,
    moonPhase: args.sky.moonPhase.value,
    daysAlive: args.numbers.days.value,
    highlight: pickWorldHighlight(args.world),
  };
}
