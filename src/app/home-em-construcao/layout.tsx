import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Aura Gaia Festival — Entretenimento que nutre",
  description:
    "19 e 20 de setembro. Um festival consciente onde a música é linguagem, a cultura pulsa nas expressões e o bem-estar se instala no corpo.",
  openGraph: {
    title: "Aura Gaia Festival",
    description: "Entretenimento que nutre. 19 e 20 de setembro.",
  },
  robots: { index: false, follow: false },
};

export default function HomeEmConstrucaoLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
