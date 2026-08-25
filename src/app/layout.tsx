import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Akhil Dondapati — AI/ML Engineer & Data Analyst",
  description: "A calm, nature-inspired personal portfolio of Akhil Dondapati. AI applications, RAG systems, predictive models, and data products built for real-world use.",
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
      <body className="bg-[#fbfbf8] text-[#18261e] antialiased selection:bg-[#cbd5c0] selection:text-[#18261e]">
        {children}
      </body>
    </html>
  );
}
