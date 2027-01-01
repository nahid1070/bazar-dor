import type { Metadata } from "next";
import { Noto_Sans_Bengali } from "next/font/google";
import "./globals.css";
import Header from "@/components/header/Header";
import Footer from "@/components/footer/footer";
import { Toaster } from "react-hot-toast";
import MarqueeContent from "@/components/Global/MarqueeContent";

const notoSans = Noto_Sans_Bengali({
  subsets: ['latin', 'bengali']
});


export const metadata: Metadata = {
  title: "বাজার দর — আজকের দাঁড়ির দাম",
  description: "",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      data-theme="light"
      lang="en"
      data-scroll-behavior="smooth"
      className={`${notoSans.className} h-full antialiased scroll-smooth`}
    >
      <body className="bg-[#F0F5F0] text-base-content">
        <div className="flex min-h-screen flex-col gap-10">
          <Header />
          <MarqueeContent />
          <main className="w-full max-w-6xl mx-auto flex flex-col flex-1 gap-10 px-3">
            {children}
          </main>

          <Footer />
          <Toaster />
        </div>
      </body>
    </html>
  );
}
