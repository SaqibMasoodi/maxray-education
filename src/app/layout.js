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
  metadataBase: new URL("https://maxray-production.vercel.app"),
  title: {
    default: "MaxRay Education — Find Your Career Path After 12th",
    template: "%s | MaxRay Education",
  },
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
    "MBBS abroad",
    "career guidance after 12th",
    "MaxRay Education",
    "free career assessment",
    "NEET counselling",
    "JEE counselling",
    "study abroad consultants India",
  ],
  authors: [{ name: "MaxRay Education", url: "https://maxray-production.vercel.app" }],
  creator: "MaxRay Education",
  publisher: "MaxRay Education",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  alternates: {
    canonical: "https://maxray-production.vercel.app",
  },
  openGraph: {
    title: "MaxRay Education — Find Your Career Path After 12th",
    description:
      "Confused after 12th? Get expert guidance for NEET, JEE, and Study Abroad options. Free career assessment.",
    url: "https://maxray-production.vercel.app",
    siteName: "MaxRay Education",
    locale: "en_IN",
    images: [
      {
        url: "/opengraph-image.png",
        width: 1200,
        height: 630,
        alt: "MaxRay Education — Expert Career Guidance",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "MaxRay Education — Career Guidance After 12th",
    description:
      "Expert career counselling for NEET, JEE & Study Abroad aspirants. Free assessment.",
    images: ["/twitter-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    // Add your Google Search Console verification code here when ready:
    // google: "your-verification-code",
  },
};

// JSON-LD Structured Data for Google Rich Results
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "EducationalOrganization",
  name: "MaxRay Education",
  url: "https://maxray-production.vercel.app",
  logo: "https://maxray-production.vercel.app/logo/maxraylogo.png",
  description:
    "MaxRay Education provides expert career counselling and admission guidance for students after 12th, covering NEET, JEE, and Study Abroad pathways.",
  foundingDate: "2023",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Lane 3, Lal Nagar, Chanapora",
    addressLocality: "Srinagar",
    addressRegion: "Jammu & Kashmir",
    postalCode: "190015",
    addressCountry: "IN",
  },
  contactPoint: {
    "@type": "ContactPoint",
    telephone: "+91-9810906692",
    contactType: "customer service",
    email: "career.maxray@gmail.com",
    availableLanguage: ["English", "Hindi", "Urdu"],
  },
  sameAs: [],
  founder: {
    "@type": "Person",
    name: "Rouf Ahmad Shah",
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
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-screen flex flex-col antialiased">
        {children}
      </body>
    </html>
  );
}
