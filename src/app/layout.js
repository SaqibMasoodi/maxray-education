import { Plus_Jakarta_Sans, Inter } from "next/font/google";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata = {
  title: "MaxRay Education — Find Your Career Path After 12th",
  description:
    "Confused after 12th? MaxRay Education helps NEET, JEE, and Study Abroad aspirants find clarity through structured assessment and expert counselling. India & Abroad options — start free.",
  keywords: [
    "career counselling",
    "after 12th",
    "NEET guidance",
    "JEE counselling",
    "study abroad",
    "career assessment",
    "education counselling India",
  ],
  openGraph: {
    title: "MaxRay Education — Find Your Career Path After 12th",
    description:
      "Confused after 12th? Get expert guidance for NEET, JEE, and Study Abroad options.",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${plusJakartaSans.variable} ${inter.variable}`}
    >
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen flex flex-col antialiased">
        {children}
      </body>
    </html>
  );
}
