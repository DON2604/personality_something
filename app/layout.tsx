import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Deep Personality Assessment | Build Your Ideal Social Circle",
  description: "Discover your authentic self with our comprehensive personality test based on Big Five, MBTI, and attachment theory. Build meaningful connections through personality coherence.",
  keywords: "personality test, big five, MBTI, attachment theory, social matching, personality assessment, psychological test",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
