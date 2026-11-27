import { Bebas_Neue, Montserrat } from "next/font/google";
import "./globals.css";

const bebasNeue = Bebas_Neue({
  weight: "400",
  variable: "--font-bebas",
  subsets: ["latin"],
  display: "swap",
});

const montserrat = Montserrat({
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-montserrat",
  subsets: ["latin"],
  display: "swap",
});

const siteUrl = "https://kingleotattoozinstitute.com";
const siteName = "Kingleo Tattooz Institute";
const logo = "/icons/kingInstitute.jpg";
const description =
  "Certified tattoo training, custom tattoos, piercing courses, and advanced artistry at Kingleo Tattooz Institute in Indore.";

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: "Kingleo Tattooz Institute | Tattoo Training & Studio in Indore",
  description,
  applicationName: siteName,
  keywords: [
    "tattoo studio in Indore",
    "tattoo training institute",
    "tattoo course in Indore",
    "tattoo artist course",
    "piercing course",
    "Kingleo Tattooz Institute",
  ],
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  icons: {
    icon: logo,
    shortcut: logo,
    apple: logo,
  },
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName,
    locale: "en_IN",
    title: "Kingleo Tattooz Institute | Tattoo Training & Studio in Indore",
    description,
    images: [{ url: logo, alt: siteName }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Kingleo Tattooz Institute | Tattoo Training & Studio in Indore",
    description,
    images: [logo],
  },
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "EducationalOrganization",
  name: siteName,
  url: siteUrl,
  logo: `${siteUrl}${logo}`,
  description,
  areaServed: {
    "@type": "City",
    name: "Indore",
  },
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: siteName,
  url: siteUrl,
  publisher: {
    "@type": "EducationalOrganization",
    name: siteName,
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${bebasNeue.variable} ${montserrat.variable} h-full antialiased dark`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
        />
        {children}
      </body>
    </html>
  );
}
