import type { Metadata } from "next";
import "./globals.css";
import { Layout } from "@/components/Layout";

export const metadata: Metadata = {
  title: "Creating Interfaces with Generative AI: A Research–Practice Exchange · CHI 2027 Workshop",
  description: "A CHI 2027 workshop (Pittsburgh, May 10–14, 2027) bringing HCI researchers, practitioners, accessibility advocates, and tool designers together to examine gaps between Generative UI practice and HCI research across agency and creativity, flow, and accessibility.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <Layout>{children}</Layout>
      </body>
    </html>
  );
}
