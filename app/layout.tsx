import type { Metadata, Viewport } from "next";
import { Crimson_Pro, Montserrat, Nunito_Sans, Shadows_Into_Light } from "next/font/google";
import Footer from "@/components/Footer";
import Navigation from "@/components/Navigation";
import { nc } from "@/lib/northern-curiosity";
import "./globals.css";

// Display: the closest overlay match to the lettering in their wordmark. Headlines and the mark.
const montserrat = Montserrat({ variable: "--font-montserrat", subsets: ["latin"], weight: ["700", "800"] });
// Headings: a warm book serif beside the heavy display face.
const crimson = Crimson_Pro({ variable: "--font-crimson", subsets: ["latin"], weight: ["700"] });
// Hand accent: like a price tag written in marker. Once or twice a page.
const shadows = Shadows_Into_Light({ variable: "--font-shadows", subsets: ["latin"], weight: "400" });
// Body: the shared Kindling workhorse.
const nunitoSans = Nunito_Sans({ variable: "--font-nunito-sans", subsets: ["latin"], weight: ["400", "600", "700"] });

export const metadata: Metadata = {
  metadataBase: new URL(nc.siteUrl),
  title: { default: `${nc.shortName} | Lewiston & Fairview, Michigan`, template: `%s · ${nc.shortName}` },
  description: "Northern Curiosity Thrift Store and More: a thrift shop and estate sale service in Lewiston and Fairview, Michigan.",
  // Short name for home-screen shortcuts and new-tab tiles.
  applicationName: nc.shortName,
  appleWebApp: { title: nc.shortName },
  openGraph: { siteName: nc.shortName, type: "website", locale: "en_US" },
  // Phone numbers and addresses are already links where they should be.
  formatDetection: { email: false, address: false, telephone: false },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#5e3135", // dusk, the top of their sky
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${montserrat.variable} ${crimson.variable} ${shadows.variable} ${nunitoSans.variable}`}>
      <body className="flex min-h-screen flex-col">
        <Navigation />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
