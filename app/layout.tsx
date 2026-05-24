import type { Metadata } from "next";
import {Roboto} from "next/font/google";
import "./globals.css";

import { config } from "@fortawesome/fontawesome-svg-core";
import "@fortawesome/fontawesome-svg-core/styles.css";

import Navbar from "@/client/nav/Navbar";
import StartScroll from "@/client/utils/StartScroll";

const geistRoboto = Roboto({
    subsets: ["latin"],
    weight: ["300", "400", "500", "700"],
    style: "normal",
});

config.autoAddCss = false;

// main component

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistRoboto.className} h-full antialiased`}
    >
      <body className="bg-zinc-900">
        <main className="flex justify-start max-h-screen overflow-y">
            <Navbar></Navbar>
            <section className="w-112.5 h-screen bg-zinc-900 hidden lg:block">
            </section>
            <section id="scroll-container" className="w-full min-h-screen bg-zinc-900 py-25 lg:py-10 px-3 lg:px-10 overflow-y-scroll">
                <StartScroll/>
                {children}
            </section>
        </main>
      </body>
    </html>
  );
}

// metadata

export const metadata: Metadata = {
  icons:{
    icon:"/favicon.svg"
  },
  category:"website",
  creator:"Kkamildev"
};
