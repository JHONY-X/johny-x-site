import "./globals.css";

const SITE_URL = "https://johny-x-site.vercel.app";

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "JHONY-X | Ermias Dereje — Software Engineering & Web Security",
    template: "%s | JHONY-X",
  },
  description:
    "Ermias Dereje (JHONY-X) is a Software Engineering student at Addis Ababa University building modern applications and exploring web security.",
  keywords: [
    "Ermias Dereje",
    "JHONY-X",
    "Software Engineering",
    "Web Security",
    "Flutter Developer",
    "Python Developer",
    "Next.js",
    "Addis Ababa University",
    "GTST v2",
    "Portfolio",
  ],
  authors: [{ name: "Ermias Dereje", url: SITE_URL }],
  creator: "Ermias Dereje",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: "JHONY-X",
    title: "JHONY-X | Ermias Dereje — Software Engineering & Web Security",
    description:
      "Engineering Digital Experiences. Exploring Web Security. Portfolio of Ermias Dereje, Software Engineering student at Addis Ababa University.",
    images: [
      {
        url: "/avatar.jpg",
        width: 1200,
        height: 1200,
        alt: "Ermias Dereje — Founder of JHONY-X",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "JHONY-X | Ermias Dereje — Software Engineering & Web Security",
    description:
      "Engineering Digital Experiences. Exploring Web Security. Software Engineering student & aspiring web penetration tester.",
    images: ["/avatar.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
    },
  },
  icons: {
    icon: "/favicon.svg",
  },
};

export const viewport = {
  themeColor: "#080b0a",
  width: "device-width",
  initialScale: 1,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: "JHONY-X",
      description: "Engineering Digital Experiences. Exploring Web Security.",
      inLanguage: "en",
    },
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: "Ermias Dereje",
      alternateName: "JHONY-X",
      url: SITE_URL,
      image: `${SITE_URL}/avatar.jpg`,
      email: "mailto:ermiasdereje24@gmail.com",
      affiliation: {
        "@type": "CollegeOrUniversity",
        name: "Addis Ababa University",
      },
      address: {
        "@type": "PostalAddress",
        addressLocality: "Addis Ababa",
        addressCountry: "ET",
      },
      sameAs: [
        "https://github.com/JHONY-X",
        "https://www.linkedin.com/in/ermias-dereje-258266356/",
      ],
    },
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600;700&family=Space+Grotesk:wght@400;500;600;700&display=swap"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-screen bg-[#080b0a] text-[#f1f5f2] antialiased selection:bg-[#00e676]/25 selection:text-[#f1f5f2]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-md focus:bg-[#00e676] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#080b0a]"
        >
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}
