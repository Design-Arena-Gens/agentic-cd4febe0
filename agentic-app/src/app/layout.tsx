import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "دور البعثات الدبلوماسية والقنصلية",
  description: "بحث علمي حول دور البعثات الدبلوماسية والقنصلية في أعمال الحماية الدبلوماسية.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ar" dir="rtl">
      <body className="min-h-screen bg-slate-50 text-slate-900">
        {children}
      </body>
    </html>
  );
}
