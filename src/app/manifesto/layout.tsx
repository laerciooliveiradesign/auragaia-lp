import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Manifesto — Aura Gaia Festival",
  description:
    "O Festival Aura Gaia nasce do que sustenta, aproxima e permanece. Um manifesto sobre música, cultura, bem-estar e presença no Cerrado mineiro.",
  openGraph: {
    title: "Manifesto — Aura Gaia Festival",
    description:
      "O Festival Aura Gaia nasce do que sustenta, aproxima e permanece.",
    url: "https://auragaia.com.br/manifesto",
    type: "article",
  },
};

export default function ManifestoLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
