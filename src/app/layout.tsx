import type { Metadata } from "next";
import { Inter, Cinzel, Lato, Playfair_Display, Libre_Baskerville } from "next/font/google";
import Navbar from "@/components/Navbar";
import { UserProvider } from "@/lib/UserProvider";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const cinzel = Cinzel({
  weight: ["400", "600", "700"],
  variable: "--font-cinzel",
  subsets: ["latin"],
});

const lato = Lato({
  weight: ["300", "400", "700"],
  variable: "--font-lato",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  weight: ["400", "600"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
  subsets: ["latin"],
});

const libreBaskerville = Libre_Baskerville({
  weight: ["400", "700"],
  style: ["normal", "italic"],
  variable: "--font-baskerville",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Catholingo — Aprenda a Fé Católica",
  description:
    "Plataforma gamificada de formação católica. Estude o Catecismo, a Bíblia e a vida dos Santos em pílulas diárias, com trilhas interativas e leitura aprofundada.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
          rel="stylesheet"
        />
      </head>
      <body
        className={`${inter.variable} ${cinzel.variable} ${lato.variable} ${playfair.variable} ${libreBaskerville.variable}`}
      >
        <UserProvider>
          {children}
          <Navbar />
        </UserProvider>
      </body>
    </html>
  );
}
