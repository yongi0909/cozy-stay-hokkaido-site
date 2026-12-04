import type { Metadata } from "next";
import OwnersPage from "@/components/owners/OwnersPage";
import { OWNER_STATS } from "@/data/owners";

const title = "Airbnb Management & Cleaning in Sapporo, Asahikawa, Miyakojima | COZY STAY HOKKAIDO";
const description = `Vacation rental (minpaku) management in Sapporo, Asahikawa and Miyakojima. All ${OWNER_STATS.facilities} properties we operate are Airbnb Guest Favorites, with ${OWNER_STATS.reviews}+ reviews averaging ${OWNER_STATS.rating}. Local in-house teams handle everything from guest messaging to cleaning. Cleaning-only service is available in Sapporo. English support by email and chat.`;

export const metadata: Metadata = {
  title,
  description,
  keywords:
    "Sapporo Airbnb management, Asahikawa Airbnb management, Miyakojima Airbnb management, Sapporo minpaku cleaning, vacation rental management Hokkaido, minpaku management Japan",
  alternates: {
    canonical: "https://www.cozystayhokkaido.jp/en/owners",
    languages: {
      ja: "https://www.cozystayhokkaido.jp/unei-daikou",
      en: "https://www.cozystayhokkaido.jp/en/owners",
    },
  },
  openGraph: {
    title,
    description,
    url: "https://www.cozystayhokkaido.jp/en/owners",
    locale: "en_US",
    type: "website",
  },
};

export default function EnOwnersPage() {
  return <OwnersPage lang="en" />;
}
