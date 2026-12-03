import type { Metadata } from "next";
import { Noto_Sans_Sinhala } from "next/font/google";
import "./globals.css";

const notoSansSinhala = Noto_Sans_Sinhala({
  subsets: ["sinhala", "latin"],
  display: "swap",
  variable: "--font-sinhala",
});

export const metadata: Metadata = {
  title: "Baby World | ඔබේ පැටියාට අවශ්‍ය හැමදේම එකම තැනකින්",
  description:
    "අලුත ඉපදෙන ඔබේ බබාටත්, අම්මාටත් අවශ්‍ය සෞඛ්‍යාරක්ෂිත සියලුම දේවල් ආදරයෙන් තෝරාගන්න. දිවයින පුරා ඩිලිවරි නොමිලේ!",
  icons: {
    icon: "/images/baby-world-logo.jpg",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="si" className={`${notoSansSinhala.variable} h-full antialiased`}>
      <body
        className={`${notoSansSinhala.className} min-h-full flex flex-col bg-white text-[#1E293B]`}
      >
        {children}
      </body>
    </html>
  );
}
