import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ATISHOR — দক্ষতা শিখুন, ভবিষ্যৎ গড়ুন",
  description: "বাংলাদেশের শিক্ষার্থীদের জন্য প্রজেক্টভিত্তিক প্রিমিয়াম অনলাইন লার্নিং প্ল্যাটফর্ম।",
  icons: { icon: "/favicon.svg" },
};

export default function RootLayout({children}:{children:React.ReactNode}){
  return <html lang="bn"><body>{children}</body></html>
}
