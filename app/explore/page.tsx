import { redirect } from "next/navigation";
import { ExploreExperience } from "@/components/explore/ExploreExperience";
import { decodeMomentParam } from "@/lib/birth-moment";
import { calculateExactMoment } from "@/lib/moment/astronomy";
import { birthInstantFromMoment, calculateLifeNumbers } from "@/lib/moment/life-numbers";
import { resolveBirthMoment } from "@/lib/moment/resolve-moment";
import { getHistoricalWeather } from "@/lib/moment/weather";
import { validateBirthMoment } from "@/lib/validation";
import { getWorldSnapshot } from "@/lib/worldSnapshot";
import { buildLifeTimeline } from "@/lib/lifeTimeline";
import { buildSharePosterFacts } from "@/lib/shareMoment";

type ExplorePageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export default async function ExplorePage({ searchParams }: ExplorePageProps) {
  const raw = await searchParams;
  const encoded = typeof raw.m === "string" ? raw.m : null;
  if (!encoded) {
    redirect("/");
  }

  const input = decodeMomentParam(encoded);
  if (!input) {
    redirect("/");
  }

  const valid = validateBirthMoment(input);
  if (!valid.success) {
    redirect("/");
  }

  const moment = await resolveBirthMoment(valid.data);
  const { instant } = birthInstantFromMoment(moment);
  const zone = moment.timezone ?? "utc";
  const sky = calculateExactMoment({
    instant,
    latitude: moment.latitude,
    longitude: moment.longitude,
    zone,
  });
  const weather = await getHistoricalWeather({
    lat: moment.latitude,
    lng: moment.longitude,
    utcDateTime: moment.utcDateTime,
  });
  const numbers = calculateLifeNumbers(instant);
  const world = getWorldSnapshot(moment.date, moment.displayDate);
  const lifeHistory = buildLifeTimeline(instant);
  const birthUtcIso =
    moment.utcDateTime ?? `${moment.date}T${moment.time}:00.000Z`;
  const share = buildSharePosterFacts({ moment, sky, numbers, world });

  return (
    <ExploreExperience
      moment={moment}
      encoded={encoded}
      sky={sky}
      weather={weather}
      numbers={numbers}
      world={world}
      lifeHistory={lifeHistory}
      birthUtcIso={birthUtcIso}
      share={share}
    />
  );
}
