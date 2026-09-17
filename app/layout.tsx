import { Geist, Geist_Mono } from "next/font/google";
import type { Metadata } from "next";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const founderStructuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": "https://ss-digital-designs.vercel.app/#lakshya-acharya",
      name: "Lakshya Acharya",
      jobTitle: "Founder",
      url: "https://ss-digital-designs.vercel.app/",
      worksFor: {
        "@id": "https://ss-digital-designs.vercel.app/#ss-digital-designs",
      },
    },
    {
      "@type": "Organization",
      "@id": "https://ss-digital-designs.vercel.app/#ss-digital-designs",
      name: "SS Digital & Designs",
      url: "https://ss-digital-designs.vercel.app/",
      founder: {
        "@id": "https://ss-digital-designs.vercel.app/#lakshya-acharya",
      },
    },
  ],
};

export const metadata: Metadata = {
  title: "Lakshya Acharya | Founder of SS Digital & Designs",

  description:
    "Lakshya Acharya is the Founder of SS Digital & Designs, a premium digital agency specializing in web development, AI solutions, data analytics, digital marketing, branding and design.",

  keywords: [
    "Lakshya Acharya",
    "Lakshya Acharya Founder",
    "SS Digital & Designs",
    "SS Digital and Designs",
    "Lakshya Acharya SS Digital",
    "Digital Agency",
    "Web Development",
    "AI Solutions",
    "Data Analytics",
    "Digital Marketing",
    "Branding",
  ],

  authors: [
    {
      name: "Lakshya Acharya",
    },
  ],

  creator: "Lakshya Acharya",
  publisher: "SS Digital & Designs",

  alternates: {
    canonical: "https://ss-digital-designs.vercel.app/",
  },

  verification: {
    google: "UdDf-DPHUonKrBBbI4094OCrj5y5dFHCj5ETVNMbs44",
  },

  openGraph: {
    title: "Lakshya Acharya | Founder of SS Digital & Designs",
    description:
      "Official website of Lakshya Acharya, Founder of SS Digital & Designs.",
    url: "https://ss-digital-designs.vercel.app/",
    siteName: "SS Digital & Designs",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(founderStructuredData),
          }}
        />

        {children}
      </body>
    </html>
  );
}