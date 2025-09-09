import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { PageTransition } from "@/components/page-transition";
import { ThemeProvider } from "@/components/theme-provider";
import { Plus_Jakarta_Sans, Space_Grotesk } from "next/font/google";
import { BackgroundFX } from "@/components/background-fx";
import { FollowOrb } from "@/components/follow-orb";

const bodyFont = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-body" });
const displayFont = Space_Grotesk({ subsets: ["latin"], variable: "--font-display" });

export const metadata: Metadata = {
  title: "Innovative SaaS Solutions & Web Services",
  description:
    "Empowering businesses with next-gen automation, cloud, and AI-driven tools.",
  metadataBase: new URL("https://exzlr.com"),
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${bodyFont.variable} ${displayFont.variable} min-h-screen flex flex-col`}> 
        <ThemeProvider>
          <BackgroundFX />
          <FollowOrb />
          <Navbar />
          <PageTransition>
            <main className="flex-1">{children}</main>
          </PageTransition>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
