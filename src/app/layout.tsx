import type { Metadata, Viewport } from "next";
import { Fraunces, Inter } from "next/font/google";
import { hero } from "@/data/siteContent";
import { getPublishedTheme } from "@/lib/studio/published";
import { themeVariables } from "@/lib/studio/theme";
import "./globals.css";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["opsz"],
});
const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });

const title = "iPolygon | AI-Powered Go-To-Market Agency";

export const metadata: Metadata = {
  metadataBase: new URL("https://ipolygon.co"),
  title: { default: title, template: "%s | iPolygon" },
  description: hero.tagline,
  openGraph: { siteName: "iPolygon", locale: "en_IN", title, description: hero.tagline },
};

export const viewport: Viewport = { themeColor: "#F4F5F7" };

export default async function RootLayout({ children }: LayoutProps<"/">) {
  // Sent with the page itself, so the right colours are there from the first moment.
  const theme = themeVariables(await getPublishedTheme());
  return (
    <html lang="en" style={theme} className={`${fraunces.variable} ${inter.variable} antialiased`}>
      <body>
        <noscript>
          <style>{"[data-reveal]{opacity:1!important;transform:none!important}"}</style>
        </noscript>
        {children}
      </body>
    </html>
  );
}
