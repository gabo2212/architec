import type { Metadata } from "next";
import { Anton, Share_Tech_Mono, Source_Sans_3 } from "next/font/google";
import "./globals.css";
import { Providers } from "./providers";

const body = Source_Sans_3({
  variable: "--font-body",
  subsets: ["latin"],
});

const crt = Share_Tech_Mono({
  variable: "--font-crt",
  weight: "400",
  subsets: ["latin"],
});

const display = Anton({
  variable: "--font-display",
  weight: "400",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "The 2011 Jupiter Incident",
  description:
    "Odyssey 9 recovery desk. Jupiter Incident, 2011. Recorder opened April 2016.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${body.variable} ${crt.variable} ${display.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
