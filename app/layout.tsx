import type { Metadata } from "next";
import { Fredoka, Caveat, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const fredoka = Fredoka({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-playful",
  display: "swap",
});

const caveat = Caveat({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-hand",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Merry Christmas ✨",
  description: "A little Christmas surprise made to make you smile.",
  openGraph: {
    title: "Merry Christmas ✨",
    description: "Tap to unwrap a little holiday surprise.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${fredoka.variable} ${caveat.variable} ${jakarta.variable}`}
      suppressHydrationWarning
    >
      <body className="antialiased selection:bg-[#E63950] selection:text-white">
        {children}
      </body>
    </html>
  );
}
