import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Sidebar from "@/components/Sidebar";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "T.T.Y.T Liên Chiểu - Hệ Thống Quản Lý Tài Sản",
  description: "Hệ thống quản lý thiết bị y tế và vật tư tiêu hao chuyên nghiệp cho Trung tâm Y tế Khu vực Liên Chiểu.",
  icons: {
    icon: '/logo.png',
    apple: '/logo.png',
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <div className="layout-wrapper">
          <Sidebar />
          <main className="content-area">
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}
