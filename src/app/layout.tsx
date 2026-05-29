import type { Metadata } from "next";
import { Halant } from "next/font/google";
import { Inter } from "next/font/google";
import "./globals.css";
import "@/lib/gsap-setup";
import { ServiceWrapper } from "@/components/ServiceWrapper";
import Tag from "@/tag/Tag";
import { getVisualEditScript } from "@/utils/visual-edit-script";
import { Raleway } from "next/font/google";



export const metadata: Metadata = {
  title: 'Matjar Almarwa - Elegant Modest Fashion',
  description: 'Discover exquisite Abayas, Hijabs, and modest fashion that blends tradition with modern style. Shop premium quality Islamic attire.',
  keywords: ["Abayas, Hijabs, modest fashion, Islamic clothing, women's fashion, Matjar Almarwa, elegant, traditional, modern"],
  openGraph: {
    "title": "Matjar Almarwa - Elegant Modest Fashion",
    "description": "Discover exquisite Abayas, Hijabs, and modest fashion that blends tradition with modern style. Shop premium quality Islamic attire.",
    "url": "https://www.matjaralmarwa.com",
    "siteName": "Matjar Almarwa",
    "images": [
      {
        "url": "http://img.b2bpic.net/free-photo/beautiful-woman-wearing-hijab_23-2149288973.jpg",
        "alt": "Elegant woman in a stylish abaya"
      }
    ],
    "type": "website"
  },
  twitter: {
    "card": "summary_large_image",
    "title": "Matjar Almarwa - Elegant Modest Fashion",
    "description": "Discover exquisite Abayas, Hijabs, and modest fashion that blends tradition with modern style. Shop premium quality Islamic attire.",
    "images": [
      "http://img.b2bpic.net/free-photo/beautiful-woman-wearing-hijab_23-2149288973.jpg"
    ]
  },
  robots: {
    "index": true,
    "follow": true
  },
};

const raleway = Raleway({
  variable: "--font-raleway",
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <ServiceWrapper>
        <body className={`${raleway.variable} antialiased`}>
          <Tag />
          {children}
          <script
              dangerouslySetInnerHTML={{
                  __html: `${getVisualEditScript()}`
              }}
          />
        </body>
      </ServiceWrapper>
    </html>
  );
}
