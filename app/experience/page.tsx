import { redirect } from "next/navigation";
import { fromSearchParams, encodeMomentParam } from "@/lib/birth-moment";

type ExperiencePageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export default async function ExperiencePage({
  searchParams,
}: ExperiencePageProps) {
  const raw = await searchParams;
  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(raw)) {
    if (typeof value === "string") {
      params.set(key, value);
    }
  }

  const encoded = params.get("m");
  if (encoded) {
    redirect(`/explore?m=${encodeURIComponent(encoded)}`);
  }

  const input = fromSearchParams(params);
  if (input) {
    redirect(`/explore?m=${encodeURIComponent(encodeMomentParam(input))}`);
  }

  redirect("/");
}
