import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/src/components/layout/site-header";
import { SiteFooter } from "@/src/components/layout/site-footer";

const sans = Inter({ subsets: ["latin"], variable: "--font-sans" });
const serif = Playfair_Display({ subsets: ["latin"], variable: "--font-serif" });

export const metadata: Metadata = {
  metadataBase: new URL("https://storykeeper-whitelabel.example"),
  title: {
    default: "StoryKeeper White Label | Premium Storytelling Under Your Brand",
    template: "%s | StoryKeeper White Label"
  },
  description: "White-label storytelling services where partners own the brand experience and StoryKeeper handles service delivery.",
  openGraph: {
    title: "StoryKeeper White Label",
    description: "Own the brand experience while StoryKeeper handles support, production, printing, and fulfillment.",
    images: ["/assets/storykeeper/heroBookInHand.webp"],
    type: "website"
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${sans.variable} ${serif.variable} bg-ivory font-sans text-charcoal antialiased`}>
        <SiteHeader />
        <main>{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
