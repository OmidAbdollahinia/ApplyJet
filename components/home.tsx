import type { Locale } from "@/lib/i18n";
import { CinematicHome } from "./cinematic-home";

export function Home({ locale }: { locale: Locale }) {
  return <CinematicHome locale={locale} />;
}
