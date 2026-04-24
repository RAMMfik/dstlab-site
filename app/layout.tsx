import "./globals.css";
import { Exo_2, Onest } from "next/font/google";

const exo = Exo_2({
  subsets: ["latin", "cyrillic"],
  variable: "--font-exo",
  weight: ["400", "600", "700", "800"],
});

const onest = Onest({
  subsets: ["latin", "cyrillic"],
  variable: "--font-onest",
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata = {
  title: "DSTLab — Digital Systems & Marketing",
  description: "Разработка сайтов и digital-платформ",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ru">
      <body className={`${exo.variable} ${onest.variable}`}>
        {children}
      </body>
    </html>
  );
}