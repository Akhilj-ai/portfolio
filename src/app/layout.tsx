import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Akhil Dondapati — God of Stories | AI/ML Engineer",
  description: "The timelines of Akhil Dondapati: grounded AI systems, predictive models, RAG applications, and business data products.",
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
