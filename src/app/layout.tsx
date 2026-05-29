import type { Metadata } from "next";
import { Noto_Naskh_Arabic } from "next/font/google";
import { Inter } from "next/font/google";
import "./globals.css";
import "@/lib/gsap-setup";
import { ServiceWrapper } from "@/components/ServiceWrapper";
import Tag from "@/tag/Tag";
import { getVisualEditScript } from "@/utils/visual-edit-script";



export const metadata: Metadata = {
  title: 'متجر المروة - أزياء محتشمة أنيقة',
  description: 'اكتشف العبايات والحجابات الفاخرة والأزياء المحتشمة التي تمزج بين التقاليد والأسلوب العصري. تسوق الملابس الإسلامية الفاخرة.',
  keywords: ["عبايات", "حجابات", "أزياء محتشمة", "ملابس إسلامية", "أزياء نسائية", "متجر المروة", "أنيق", "تقليدي", "حديث"],
  openGraph: {
    "title": "متجر المروة - أزياء محتشمة أنيقة",    "description": "اكتشف العبايات والحجابات الفاخرة والأزياء المحتشمة التي تمزج بين التقاليد والأسلوب العصري. تسوق الملابس الإسلامية الفاخرة.",    "url": "https://www.matjaralmarwa.com",    "siteName": "Matjar Almarwa",    "images": [
      {
        "url": "http://img.b2bpic.net/free-photo/beautiful-woman-wearing-hijab_23-2149288973.jpg",        "alt": "Elegant woman in a stylish abaya"
      }
    ],
    "type": "website"
  },
  twitter: {
    "card": "summary_large_image",    "title": "متجر المروة - أزياء محتشمة أنيقة",    "description": "اكتشف العبايات والحجابات الفاخرة والأزياء المحتشمة التي تمزج بين التقاليد والأسلوب العصري. تسوق الملابس الإسلامية الفاخرة.",    "images": [
      "http://img.b2bpic.net/free-photo/beautiful-woman-wearing-hijab_23-2149288973.jpg"
    ]
  },
  robots: {
    "index": true,
    "follow": true
  },
};

const notoNaskhArabic = Noto_Naskh_Arabic({
  variable: "--font-noto-naskh-arabic",  subsets: ["arabic"],
  weight: ["400", "700"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl" suppressHydrationWarning>
      <ServiceWrapper>
        <body className={`${notoNaskhArabic.variable} antialiased`}>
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