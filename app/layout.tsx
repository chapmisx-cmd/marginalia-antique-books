import type { Metadata } from "next";
import { Cormorant_Garamond, Cinzel, Inter } from "next/font/google";
import { ThemeProvider } from "next-themes";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin", "cyrillic"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const cinzel = Cinzel({
  subsets: ["latin"],
  weight: ["400", "600", "700", "900"],
  variable: "--font-cinzel",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin", "cyrillic"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Маргиналия — Антикварный книжный дом | Книги, которые переживут нас обоих",
  description:
    "Собрание европейских и русских инкунабул, палеотипов, прижизненных изданий классиков и фолиантов в аутентичных сафьяновых переплетах XV–XX веков. Провенанс, экспертная оценка, страховая доставка.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ru"
      className={`${cormorant.variable} ${cinzel.variable} ${inter.variable}`}
      suppressHydrationWarning
    >
      <body className="bg-background text-foreground font-serif antialiased min-h-screen flex flex-col selection:bg-ochre-500/30 selection:text-burgundy-900 dark:selection:text-ochre-200">
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem={false}
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
