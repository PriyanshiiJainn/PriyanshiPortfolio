import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import { SmoothScroll } from "@/components/ui/SmoothScroll";
import { Nav } from "@/components/ui/Nav";
import { Footer } from "@/components/ui/Footer";
import { Grain } from "@/components/ui/Grain";
import { site } from "@/content/site";
import "./globals.css";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  title: site.seo.title,
  description: site.seo.description,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={poppins.variable}>
      <body>
        <SmoothScroll>
          <Nav />
          {/* Page content sits above the sticky footer and scrolls away to reveal it. */}
          <div className="relative z-10 bg-bg">{children}</div>
          <Footer />
          <Grain />
        </SmoothScroll>
      </body>
    </html>
  );
}
