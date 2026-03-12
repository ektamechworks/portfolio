// src/app/layout.js
import "./globals.css";
import Navbar from "@/app/components/Navbar";
import Footer from "@/app/components/Footer";

export const metadata = {
  metadataBase: new URL("https://ektamechworks.vercel.app"),
  title: "Ekta Kumari | Mechanical Engineer Portfolio",
  description: "Portfolio of Ekta Kumari — Mechanical Engineer specializing in CAD, FEA, Product Design, and structural simulations.",
  keywords: ["Ekta Kumari", "Mechanical Engineer", "CAD", "FEA", "Product Design", "SolidWorks", "ANSYS", "DRDO Trainee", "Portfolio", "India"],
  authors: [{ name: "Ekta Kumari", url: "https://ektamechworks.vercel.app" }],
  creator: "Ekta Kumari",
  publisher: "Ekta Kumari",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  alternates: {
    canonical: "/",
    languages: {
      "en-US": "/en-US",
    },
  },
  openGraph: {
    title: "Ekta Kumari | Mechanical Engineer Portfolio",
    description: "Portfolio of Ekta Kumari — Mechanical Engineer | CAD | FEA | Product Design",
    url: "https://ektamechworks.vercel.app",
    siteName: "Ekta Kumari Portfolio",
    images: [
      {
        url: "/profile.png",
        width: 800,
        height: 600,
        alt: "Ekta Kumari - Mechanical Engineer",
      },
    ],
    locale: "en_US",
    type: "profile",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ekta Kumari | Mechanical Engineer Portfolio",
    description: "Portfolio of Ekta Kumari — Mechanical Engineer | CAD | FEA | Product Design",
    images: ["/profile.png"],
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
    google: "2VHInjx4KZBSYafaT2too0S5LwDVwXB6iZT06t7zh5M",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  "name": "Ekta Kumari",
  "jobTitle": "Mechanical Engineer",
  "description": "Mechanical Engineer specializing in CAD, FEA, Product Design, and structural simulations.",
  "url": "https://ektamechworks.vercel.app",
  "image": "https://ektamechworks.vercel.app/profile.png",
  "worksFor": {
    "@type": "Organization",
    "name": "ADE, DRDO"
  }
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              try {
                if (localStorage.theme === 'dark' || (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
                  document.documentElement.classList.add('dark');
                } else {
                  document.documentElement.classList.remove('dark');
                }
              } catch (_) {}
            `,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100 transition-colors duration-300">
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
