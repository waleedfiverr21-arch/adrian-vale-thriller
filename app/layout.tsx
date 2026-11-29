import type { Metadata } from "next";
import "@fontsource/oswald/latin-500.css";
import "@fontsource/oswald/latin-600.css";
import "@fontsource/manrope/latin-400.css";
import "@fontsource/manrope/latin-500.css";
import "@fontsource/manrope/latin-600.css";
import "@fontsource/ibm-plex-mono/latin-400.css";
import "./globals.css";
import SiteChrome from "@/components/chrome";
export const metadata: Metadata = {
  metadataBase: new URL(
    "https://adrian-vale-thriller.flashyrhea8.chatgpt.site",
  ),
  title: {
    default: "Adrian Vale — Nothing stays buried",
    template: "%s | Adrian Vale",
  },
  description:
    "Six original thriller concepts, an interactive mystery and a cinematic reading room. Adrian Vale is a fictional author created for the Chapterform portfolio.",
  openGraph: {
    title: "Adrian Vale — Nothing stays buried",
    description: "Six novels. No easy answers.",
    images: [{ url: "/images/night-road.webp" }],
    type: "website",
  },
  robots: { index: false, follow: false },
};
export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <SiteChrome>{children}</SiteChrome>
      </body>
    </html>
  );
}
